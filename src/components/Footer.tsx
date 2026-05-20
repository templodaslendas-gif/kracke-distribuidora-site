import { navItems } from '../data/siteData'

export function Footer() {
  return (
    <footer className="border-t border-[#d8d0b8] bg-[#173c2d] px-5 py-12 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1fr_auto]">
        <div>
          <p className="text-lg font-black tracking-[0.18em] text-white">KRACKE Distribuidora</p>
          <p className="mt-3 max-w-xl text-sm leading-6 text-[#dfe8d8]">
            Soluções biotecnológicas para campo, indústria e ambientes técnicos.
          </p>
          <p className="mt-6 text-xs text-[#a8b6a7]">
            © {new Date().getFullYear()} KRACKE Distribuidora. Todos os direitos reservados.
          </p>
        </div>
        <nav className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm" aria-label="Links rápidos do rodapé">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-[#dfe8d8] transition hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}

