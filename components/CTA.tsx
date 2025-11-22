"use client"

import { useState } from 'react'

export function CTA() {
  const [status, setStatus] = useState<'idle'|'loading'|'ok'|'error'>('idle')

  async function onSubmit(formData: FormData) {
    setStatus('loading')
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          phone: formData.get('phone'),
          message: formData.get('message'),
        })
      })
      if (!res.ok) throw new Error('failed')
      setStatus('ok')
    } catch (e) {
      setStatus('error')
    }
  }

  return (
    <div id="cta" className="card p-6 md:p-10 grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h3 className="section-title">Agenda tu demo gratuita</h3>
        <p className="section-subtitle mt-2">Un experto te mostrar? c?mo llevar tu academia al siguiente nivel.</p>
        <ul className="mt-6 grid gap-2 text-white/80 text-sm">
          <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-teal-400"/> 20 minutos ? sin compromiso</li>
          <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-teal-400"/> Migramos tus datos gratis</li>
          <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-teal-400"/> Soporte dedicado por WhatsApp</li>
        </ul>
      </div>
      <form action={onSubmit} className="grid gap-3">
        <input required name="name" placeholder="Nombre" className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-brand-500" />
        <input required type="email" name="email" placeholder="Correo" className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-brand-500" />
        <input name="phone" placeholder="WhatsApp (opcional)" className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-brand-500" />
        <textarea name="message" placeholder="Cu?ntanos sobre tu d?j?" className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-brand-500 min-h-[100px]" />
        <button type="submit" className="btn-primary disabled:opacity-50" disabled={status==='loading'}>
          {status==='loading' ? 'Enviando?' : 'Quiero mi demo'}
        </button>
        {status==='ok' && <div className="text-teal-400 text-sm">?Listo! Te contactaremos pronto.</div>}
        {status==='error' && <div className="text-rose-400 text-sm">Ocurri? un error. Intenta de nuevo.</div>}
      </form>
    </div>
  )
}
