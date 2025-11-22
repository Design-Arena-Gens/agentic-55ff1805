export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="container-max flex flex-col md:flex-row items-center justify-between gap-4 text-white/60 text-sm">
        <div>? {new Date().getFullYear()} D?j? CRM ? Hecho con disciplina</div>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white">Privacidad</a>
          <a href="#" className="hover:text-white">T?rminos</a>
          <a href="#" className="hover:text-white">Soporte</a>
        </div>
      </div>
    </footer>
  )
}
