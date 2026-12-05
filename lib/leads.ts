import 'server-only'
import { appendFile, mkdir, readFile } from 'node:fs/promises'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'

export type LeadInput = { name: string; phone: string; email: string; service: string; message: string; source: string }
export type Lead = LeadInput & { id: string; createdAt: string }

const DIR = process.env.LEADS_DIR || join(/*turbopackIgnore: true*/ process.cwd(), 'data')
const file = (n: string) => join(/*turbopackIgnore: true*/ DIR, n)

async function append(name: string, row: unknown) {
  await mkdir(DIR, { recursive: true })
  await appendFile(file(name), JSON.stringify(row) + '\n')
}

export async function readLog<T = Record<string, unknown>>(name: string): Promise<T[]> {
  if (!existsSync(file(name))) return []
  const txt = await readFile(file(name), 'utf8')
  return txt.split('\n').filter(Boolean).map((l) => JSON.parse(l) as T)
}

// ---- rate limit: in-memory sliding window per IP. Swap for Upstash/Redis on serverless. ----
const hits = new Map<string, number[]>()
export function rateLimited(ip: string, limit = Number(process.env.LEAD_RATE_LIMIT || 5), windowMs = 10 * 60_000) {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < windowMs)
  if (recent.length >= limit) { hits.set(ip, recent); return true }
  recent.push(now); hits.set(ip, recent)
  return false
}

// ---- storage ----
export async function saveLead(input: LeadInput): Promise<Lead> {
  const lead: Lead = { id: randomUUID().slice(0, 8), createdAt: new Date().toISOString(), ...input }
  await append('leads.jsonl', lead)
  return lead
}

// ---- email: mock transport by default, Resend when RESEND_API_KEY is set ----
export async function notifyOwner(lead: Lead, businessName: string) {
  const to = process.env.LEAD_NOTIFY_TO || 'owner@example.com'
  const from = process.env.LEAD_FROM || `${businessName} Website <leads@example.com>`
  const subject = `New lead: ${lead.name} (${lead.service})`
  const text = [`New website lead for ${businessName}`, '', `Name: ${lead.name}`, `Phone: ${lead.phone}`, `Email: ${lead.email}`, `Service: ${lead.service}`, `Page: ${lead.source}`, '', lead.message || '(no message)'].join('\n')
  const key = process.env.RESEND_API_KEY
  if (!key) {
    await append('outbox.jsonl', { leadId: lead.id, transport: 'mock', to, from, subject, text, at: new Date().toISOString() })
    console.log(`[lead email, mock transport] to=${to} subject="${subject}"`)
    return { transport: 'mock' as const }
  }
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to, subject, text, reply_to: lead.email }), signal: AbortSignal.timeout(8000),
  })
  await append('outbox.jsonl', { leadId: lead.id, transport: 'resend', to, from, subject, text, status: r.status, at: new Date().toISOString() })
  return { transport: 'resend' as const, status: r.status }
}

// ---- optional CRM push: HubSpot contact (create, or update when the email already exists) ----
function hubspotToken() {
  if (process.env.HUBSPOT_TOKEN) return process.env.HUBSPOT_TOKEN.trim()
  const f = process.env.HUBSPOT_TOKEN_FILE
  return f && existsSync(f) ? readFileSync(f, 'utf8').trim() : ''
}
export const crmEnabled = () => !!hubspotToken()

export async function pushToHubspot(lead: Lead) {
  const token = hubspotToken()
  if (!token) return null
  const [first, ...rest] = lead.name.trim().split(/\s+/)
  const properties = { email: lead.email, firstname: first, lastname: rest.join(' '), phone: lead.phone, lifecyclestage: 'lead' }
  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }
  const base = 'https://api.hubapi.com/crm/v3/objects/contacts'
  try {
    let r = await fetch(base, { method: 'POST', headers, body: JSON.stringify({ properties }), signal: AbortSignal.timeout(8000) })
    let body = await r.json().catch(() => ({}))
    let mode = 'created'
    if (r.status === 409) {
      const id = /Existing ID:\s*(\d+)/.exec(body?.message || '')?.[1]
      if (id) { r = await fetch(`${base}/${id}`, { method: 'PATCH', headers, body: JSON.stringify({ properties }), signal: AbortSignal.timeout(8000) }); body = await r.json().catch(() => ({})); mode = 'updated' }
    }
    const row = { leadId: lead.id, crm: 'hubspot', ok: r.ok, mode, status: r.status, contactId: body?.id ?? null, error: r.ok ? undefined : body?.message, at: new Date().toISOString() }
    await append('crm.jsonl', row)
    return row
  } catch (e) {
    const row = { leadId: lead.id, crm: 'hubspot', ok: false, error: String(e), at: new Date().toISOString() }
    await append('crm.jsonl', row)
    return row
  }
}
