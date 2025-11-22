"use client"

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 backdrop-blur bg-black/40">
      <div className="container-max flex items-center justify-between py-4">
        <Link href="#" className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-brand-500 to-teal-400 grid place-content-center shadow-glow">
            <span className="font-extrabold">?</span>
          </div>
          <span className="text-lg font-extrabold tracking-tight">D?j? CRM</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-white/80">
          <Link href="#features" className="hover:text-white transition">Funciones</Link>
          <Link href="#pricing" className="hover:text-white transition">Precios</Link>
          <Link href="#faq" className="hover:text-white transition">FAQ</Link>
        </nav>
        <div className="hidden md:flex gap-3">
          <Link href="#demo" className="btn-secondary">Ver demo</Link>
          <Link href="#cta" className="btn-primary">Comenzar</Link>
        </div>
        <button className="md:hidden p-2" onClick={() => setOpen(v=>!v)} aria-label="Abrir men?">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-white/10">
          <div className="container-max py-4 flex flex-col gap-4">
            <Link href="#features" onClick={()=>setOpen(false)}>Funciones</Link>
            <Link href="#pricing" onClick={()=>setOpen(false)}>Precios</Link>
            <Link href="#faq" onClick={()=>setOpen(false)}>FAQ</Link>
            <div className="flex gap-3 pt-2">
              <Link href="#demo" className="btn-secondary" onClick={()=>setOpen(false)}>Ver demo</Link>
              <Link href="#cta" className="btn-primary" onClick={()=>setOpen(false)}>Comenzar</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
