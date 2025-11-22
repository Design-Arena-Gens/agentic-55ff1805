"use client"

import { motion } from 'framer-motion'
import { CalendarCheck, Wallet, Users, ShieldCheck, Medal, GraduationCap } from 'lucide-react'

const features = [
  {
    icon: <Wallet className="text-teal-400" size={24} />, 
    title: 'Cobranza autom?tica',
    desc: 'Mensualidades con recordatorios por WhatsApp y correo. Integraci?n con pagos en l?nea.'
  },
  {
    icon: <CalendarCheck className="text-brand-400" size={24} />, 
    title: 'Agenda inteligente',
    desc: 'Ex?menes, clases y torneos en un calendario unificado con asistencia.'
  },
  {
    icon: <Users className="text-fuchsia-400" size={24} />, 
    title: 'Ficha de alumno',
    desc: 'Historial, asistencias, pagos, grados y notas por disciplina.'
  },
  {
    icon: <GraduationCap className="text-amber-400" size={24} />, 
    title: 'Ex?menes y grados',
    desc: 'R?bricas, resultados y emisi?n de certificados con folio.'
  },
  {
    icon: <Medal className="text-rose-400" size={24} />, 
    title: 'Torneos y ranking',
    desc: 'Inscripci?n, llaves autom?ticas, pesajes y marcador en vivo.'
  },
  {
    icon: <ShieldCheck className="text-emerald-400" size={24} />, 
    title: 'Multi-sucursal',
    desc: 'Permisos por rol, sucursales y reportes consolidados.'
  },
]

export function FeatureGrid() {
  return (
    <div id="features" className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {features.map((f, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05 }}
          className="card p-6 hover:translate-y-[-2px] transition"
        >
          <div className="h-10 w-10 grid place-content-center rounded-lg bg-white/10 mb-4 animate-float">
            {f.icon}
          </div>
          <h3 className="text-xl font-bold">{f.title}</h3>
          <p className="text-white/70 mt-2">{f.desc}</p>
        </motion.div>
      ))}
    </div>
  )
}
