"use client"

import { motion } from 'framer-motion'

export function Pricing() {
  return (
    <div id="pricing" className="grid md:grid-cols-2 gap-6">
      <Plan
        name="D?j?"
        price="$19"
        period="/mes"
        features={[
          'Hasta 200 alumnos',
          'Cobranza y recordatorios',
          'Ex?menes y grados',
          'Torneos b?sicos',
          '1 sucursal'
        ]}
        highlight={false}
      />
      <Plan
        name="Sensei"
        price="$39"
        period="/mes"
        features={[
          'Alumnos ilimitados',
          'Pagos en l?nea',
          'Torneos avanzados',
          'Multi-sucursal',
          'Reportes y exportaciones'
        ]}
        highlight
      />
    </div>
  )
}

function Plan({ name, price, period, features, highlight }: { name: string; price: string; period: string; features: string[]; highlight?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`card p-6 relative overflow-hidden ${highlight ? 'ring-2 ring-brand-500' : ''}`}
    >
      {highlight && (
        <div className="absolute right-4 top-4 rounded-full bg-gradient-to-r from-brand-500 to-teal-400 px-3 py-1 text-xs font-semibold shadow-glow">
          M?s popular
        </div>
      )}
      <h3 className="text-xl font-bold">{name}</h3>
      <div className="mt-4 flex items-baseline gap-1">
        <div className="text-5xl font-extrabold">{price}</div>
        <div className="text-white/60">{period}</div>
      </div>
      <ul className="mt-6 grid gap-2 text-white/80">
        {features.map((f, i) => (
          <li key={i} className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-400" /> {f}
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <a href="#cta" className={`w-full block text-center ${highlight ? 'btn-primary' : 'btn-secondary'}`}>Comenzar</a>
      </div>
    </motion.div>
  )
}
