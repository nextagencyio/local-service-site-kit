import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { readLog } from '@/lib/leads'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Dev inbox', robots: { index: false, follow: false } }
type Row = Record<string, string | number | boolean | null | undefined>

// Demo aid only: shows what a form submission produced locally. Off unless DEMO_INBOX=1.
export default async function Inbox() {
  if (process.env.DEMO_INBOX !== '1') notFound()
  const [leads, mails, crm] = await Promise.all([readLog<Row>('leads.jsonl'), readLog<Row>('outbox.jsonl'), readLog<Row>('crm.jsonl')])
  const last = <T,>(a: T[], n = 4) => a.slice(-n).reverse()
  return (
    <div className="container-x max-w-5xl py-10 text-ink">
      <h1 className="text-3xl font-extrabold">Lead inbox (demo)</h1>
      <p className="mt-1 text-slate-700">Everything a submission produces: stored lead, notification email (mock transport) and CRM result.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <section aria-labelledby="l-h"><h2 id="l-h" className="text-lg font-bold">Saved leads ({leads.length})</h2>{last(leads).map((l) => <article key={String(l.id)} className="card mt-3 p-4 text-sm"><p className="font-bold">{l.name} <span className="font-normal text-slate-700">#{l.id}</span></p><p>{l.phone} | {l.email}</p><p className="font-semibold text-brand">{l.service}</p><p className="mt-1 text-slate-700">{l.message}</p></article>)}</section>
        <section aria-labelledby="e-h"><h2 id="e-h" className="text-lg font-bold">Notification emails ({mails.length})</h2>{last(mails).map((m, i) => <article key={i} className="card mt-3 p-4 text-sm"><p className="text-xs font-bold uppercase tracking-wider text-slate-700">{m.transport} transport</p><p className="mt-1"><b>To:</b> {m.to}</p><p><b>Subject:</b> {m.subject}</p><pre className="mt-2 whitespace-pre-wrap font-sans text-slate-700">{m.text}</pre></article>)}</section>
        <section aria-labelledby="c-h"><h2 id="c-h" className="text-lg font-bold">CRM pushes ({crm.length})</h2>{last(crm).map((c, i) => <article key={i} className="card mt-3 p-4 text-sm"><p className="font-bold">HubSpot contact {c.ok ? c.mode : 'failed'}</p><p>Status {c.status}</p>{c.contactId && <p>Contact ID <b>{c.contactId}</b></p>}{c.error && <p className="text-red-800">{c.error}</p>}</article>)}{!crm.length && <p className="mt-3 text-sm text-slate-700">No CRM configured. Set HUBSPOT_TOKEN to enable.</p>}</section>
      </div>
    </div>
  )
}
