'use server'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { biz } from '@/lib/content'
import { rateLimited, saveLead, notifyOwner, pushToHubspot } from '@/lib/leads'

export type FormState = { ok: boolean; errors?: Record<string, string>; message?: string; values?: Record<string, string> }

const clean = (v: FormDataEntryValue | null, max = 2000) => String(v ?? '').replace(/[\u0000-\u001f]+/g, ' ').trim().slice(0, max)

export async function submitLead(_prev: FormState, fd: FormData): Promise<FormState> {
  const values = { name: clean(fd.get('name'), 120), phone: clean(fd.get('phone'), 40), email: clean(fd.get('email'), 200), service: clean(fd.get('service'), 120), message: clean(fd.get('message')), source: clean(fd.get('source'), 200) || '/' }

  // Spam protection 1: honeypot. Bots fill the hidden field; we pretend it worked and store nothing.
  if (clean(fd.get('website'))) redirect('/thank-you')
  // Spam protection 2: a human needs a few seconds to fill the form.
  const opened = Number(clean(fd.get('opened'), 20))
  if (opened && Date.now() - opened < 2500) return { ok: false, message: 'That was very fast. Please check your details and send again.', values }
  // Spam protection 3: per-IP rate limit.
  const h = await headers()
  const ip = (h.get('x-forwarded-for') || h.get('x-real-ip') || 'local').split(',')[0].trim()
  if (rateLimited(ip)) return { ok: false, message: 'Too many requests from this connection. Please call us instead.', values }

  const errors: Record<string, string> = {}
  if (values.name.length < 2) errors.name = 'Enter your name.'
  if (values.phone.replace(/\D/g, '').length < 10) errors.phone = 'Enter a phone number with area code.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) errors.email = 'Enter a valid email address.'
  if (!biz.services.some((s) => s.title === values.service)) errors.service = 'Choose a service.'
  if (fd.get('consent') !== 'on') errors.consent = 'Please confirm that we may contact you.'
  if (Object.keys(errors).length) return { ok: false, errors, values, message: 'Please fix the highlighted fields.' }

  const lead = await saveLead(values)
  // Delivery steps must never lose a lead: each is isolated and logged.
  await Promise.allSettled([notifyOwner(lead, biz.name), pushToHubspot(lead)])
  redirect('/thank-you')
}
