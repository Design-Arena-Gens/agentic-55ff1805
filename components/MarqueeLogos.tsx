"use client"

export function MarqueeLogos() {
  const logos = ['??', '??', '???', '??', '??', '???', '??', '??']
  return (
    <div className="py-6 border-y border-white/10 bg-white/5">
      <div className="container-max overflow-hidden">
        <div className="flex gap-12 whitespace-nowrap animate-marquee">
          {[...logos, ...logos].map((icon, i) => (
            <span key={i} className="text-3xl opacity-70 hover:opacity-100 transition hover:scale-110 inline-block">
              {icon}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
