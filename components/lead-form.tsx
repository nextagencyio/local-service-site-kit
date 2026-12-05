'use client'
import { useActionState, useEffect, useId, useState } from 'react'
import { submitLead, type FormState } from '@/app/actions'

type Props = { services: string[]; defaultService?: string; source: string; labels: { serviceLabel: string; messagePlaceholder: string; consent: string; submit: string }; tone?: 'light' | 'card' }
const initial: FormState = { ok: false }

export function LeadForm({ services, defaultService, source, labels, tone = 'card' }: Props) {
  const [state, action, pending] = useActionState(submitLead, initial)
  const [opened, setOpened] = useState('')
  const uid = useId()
  useEffect(() => setOpened(String(Date.now())), [])
  const e = state.errors || {}
  const v = state.values || {}
  const id = (n: string) => `${uid}-${n}`
  const field = 'mt-1.5 block w-full rounded-lg border border-slate-400 bg-white px-3.5 py-3 text-base text-ink placeholder:text-slate-500 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand aria-[invalid=true]:border-red-700'
  const label = 'block text-sm font-semibold text-ink'
  const err = (n: string) => e[n] && <p id={id(n + '-err')} className="mt-1 text-sm font-medium text-red-800">{e[n]}</p>
  const a = (n: string) => ({ id: id(n), name: n, 'aria-invalid': e[n] ? (true as const) : undefined, 'aria-describedby': e[n] ? id(n + '-err') : undefined })
  return (
    <form action={action} noValidate className={'relative ' + (tone === 'card' ? 'rounded-2xl bg-white p-5 shadow-xl ring-1 ring-slate-900/10 sm:p-7' : '')} data-lead-form>
      {state.message && <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-sm font-medium text-red-900 ring-1 ring-red-300">{state.message}</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label htmlFor={id('name')} className={label}>Full name</label><input {...a('name')} defaultValue={v.name} autoComplete="name" required className={field} />{err('name')}</div>
        <div><label htmlFor={id('phone')} className={label}>Phone</label><input {...a('phone')} defaultValue={v.phone} type="tel" inputMode="tel" autoComplete="tel" required className={field} />{err('phone')}</div>
      </div>
      <div className="mt-4"><label htmlFor={id('email')} className={label}>Email</label><input {...a('email')} defaultValue={v.email} type="email" autoComplete="email" required className={field} />{err('email')}</div>
      <div className="mt-4">
        <label htmlFor={id('service')} className={label}>{labels.serviceLabel}</label>
        <select {...a('service')} defaultValue={v.service || defaultService || ''} required className={field + ' appearance-none bg-[length:1.1rem] bg-[right_0.9rem_center] bg-no-repeat pr-10'} style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23334155' stroke-width='2.5'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" }}>
          <option value="" disabled>Select one</option>
          {services.map((s) => <option key={s}>{s}</option>)}
        </select>{err('service')}
      </div>
      <div className="mt-4"><label htmlFor={id('message')} className={label}>Message <span className="font-normal text-slate-700">(optional)</span></label><textarea {...a('message')} defaultValue={v.message} rows={3} placeholder={labels.messagePlaceholder} className={field} /></div>
      {/* honeypot: hidden from people and assistive tech; bots fill it */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <input type="hidden" name="opened" value={opened} /><input type="hidden" name="source" value={source} />
      <div className="mt-4 flex items-start gap-3">
        <input id={id('consent')} name="consent" type="checkbox" defaultChecked={false} aria-invalid={e.consent ? true : undefined} aria-describedby={e.consent ? id('consent-err') : undefined} className="mt-1 h-6 w-6 shrink-0 rounded border-slate-500 accent-brand focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand" />
        <label htmlFor={id('consent')} className="text-sm leading-snug text-slate-800">{labels.consent}</label>
      </div>
      {err('consent')}
      <button type="submit" disabled={pending} className="btn-accent mt-5 w-full justify-center text-base disabled:opacity-70">{pending ? 'Sending...' : labels.submit}</button>
      <p className="mt-3 text-center text-xs text-slate-700">We never sell your details.</p>
    </form>
  )
}
