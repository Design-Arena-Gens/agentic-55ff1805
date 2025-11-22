"use client"

import { motion } from 'framer-motion'

const testimonials = [
  {
    name: 'Sensei Ram?rez',
    role: 'Karate Kyokushin',
    text: 'Pas? de perseguir pagos a enfocarme en mis alumnos. El CRM me ahorra horas cada semana.',
  },
  {
    name: 'Prof. Andrade',
    role: 'Jiu-Jitsu Brasile?o',
    text: 'Los torneos con llaves autom?ticas y pesajes me cambiaron la vida. Todo qued? profesional.',
  },
  {
    name: 'Maestra Le?n',
    role: 'Taekwondo WT',
    text: 'El control de ex?menes y certificados me dio orden y prestigio en la academia.',
  },
]

export function Testimonials() {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {testimonials.map((t, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05 }}
          className="card p-6"
        >
          <p className="text-white/90">?{t.text}?</p>
          <div className="mt-4 text-sm text-white/70">{t.name} ? {t.role}</div>
        </motion.div>
      ))}
    </div>
  )
}
