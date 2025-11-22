"use client"

import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useRef } from 'react'

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })
  const mv = useMotionValue(0)
  const spring = useSpring(mv, { stiffness: 120, damping: 20 })

  useEffect(() => {
    if (isInView) {
      mv.set(to)
    }
  }, [isInView, mv, to])

  return (
    <motion.span ref={ref}>
      {Math.round(spring.get())}
    </motion.span>
  )
}

export function Metrics() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      <div className="card p-6 text-center">
        <div className="text-4xl font-extrabold"><Counter to={98} />%</div>
        <div className="text-white/70">Cobranza a tiempo</div>
      </div>
      <div className="card p-6 text-center">
        <div className="text-4xl font-extrabold">$<Counter to={42} />k</div>
        <div className="text-white/70">Ingresos mensuales</div>
      </div>
      <div className="card p-6 text-center">
        <div className="text-4xl font-extrabold"><Counter to={12} />h</div>
        <div className="text-white/70">Ahorradas por semana</div>
      </div>
      <div className="card p-6 text-center">
        <div className="text-4xl font-extrabold"><Counter to={5} />x</div>
        <div className="text-white/70">Crecimiento en alumnos</div>
      </div>
    </div>
  )
}
