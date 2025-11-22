"use client"

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import Link from 'next/link'

export function Hero() {
  return (
    <section className="container-max py-16 md:py-24">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-white/80">
            <span className="h-2 w-2 rounded-full bg-teal-400 animate-pulse" />
            Hecho para academias de artes marciales
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05, duration: 0.6 }} className="mt-4 section-title">
            Controla tu d?j? como un verdadero maestro
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }} className="mt-4 section-subtitle max-w-xl">
            Administra mensualidades, ex?menes, torneos y pagos extra. Lleva la cuenta de tus alumnos y automatiza recordatorios. Todo en una sola plataforma.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.6 }} className="mt-6 flex flex-wrap items-center gap-3">
            <Link href="#cta" className="btn-primary">Probar gratis</Link>
            <Link href="#demo" className="btn-secondary">Ver demo en vivo</Link>
          </motion.div>
          <ul className="mt-6 grid gap-2 text-white/80">
            {[
              'Cobranza autom?tica y recordatorios por WhatsApp y email',
              'Control de ex?menes y grados por disciplina',
              'Inscripci?n y ranking de torneos',
            ].map((item, i) => (
              <motion.li key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.05 * i }} className="flex items-center gap-2">
                <Check className="text-teal-400" size={18} /> {item}
              </motion.li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-brand-500/30 blur-3xl" />
          <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-teal-400/30 blur-3xl" />
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="card p-3">
            <div className="grid grid-cols-2 gap-3">
              <Panel title="Mensualidades" value="$58,200" hint="este mes" color="from-brand-500 to-teal-400" />
              <Panel title="Alumnos activos" value="182" hint="+14 este mes" color="from-teal-400 to-brand-500" />
              <Panel title="Ex?menes" value="23" hint="agendados" color="from-fuchsia-500 to-brand-500" />
              <Panel title="Torneos" value="4" hint="en curso" color="from-amber-400 to-rose-500" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Panel({ title, value, hint, color }: { title: string; value: string; hint: string; color: string }) {
  return (
    <motion.div whileHover={{ scale: 1.02 }} className="rounded-xl border border-white/10 bg-white/5 p-4">
      <div className="text-sm text-white/60">{title}</div>
      <div className="mt-1 text-2xl font-extrabold">{value}</div>
      <div className="text-xs text-white/50">{hint}</div>
      <div className={`mt-3 h-2 rounded-full bg-gradient-to-r ${color} animate-shine bg-[length:200%_100%]`} />
    </motion.div>
  )
}
