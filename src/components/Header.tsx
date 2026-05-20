import { Menu, MessageCircle, X } from 'lucide-react'
import { useState } from 'react'
import { navItems } from '../data/siteData'
import { getWhatsAppUrl } from '../lib/whatsapp'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#d8d0b8] bg-[#fbfaf4]/88 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#inicio" className="group flex items-center gap-3" aria-label="KRACKE Distribuidora">
          <span className="grid h-11 w-11 place-items-center rounded-xl border border-[#c9bd95] bg-[#1f6b45] text-sm font-black text-white shadow-[0_14px_32px_rgba(31,107,69,0.18)]">
            K
          </span>
          <span className="leading-tight">
            <span className="block text-base font-bold tracking-[0.18em] text-[#173c2d]">KRACKE</span>
            <span className="block text-xs uppercase tracking-[0.28em] text-[#6d765f]">Distribuidora</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegação principal">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-[#4f6659] transition hover:bg-[#ecf2e5] hover:text-[#173c2d]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#1f6b45] px-5 py-3 text-sm font-bold text-white shadow-[0_14px_32px_rgba(31,107,69,0.22)] transition hover:bg-[#174f35]"
          >
            <MessageCircle className="h-4 w-4" />
            Falar com especialista
          </a>
        </div>

        <button
          type="button"
          className="inline-grid h-11 w-11 place-items-center rounded-xl border border-[#d8d0b8] bg-white text-[#173c2d] lg:hidden"
          onClick={() => setIsOpen((value) => !value)}
          aria-label="Abrir menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-[#d8d0b8] bg-[#fbfaf4] px-5 py-5 lg:hidden">
          <nav className="mx-auto grid max-w-7xl gap-2" aria-label="Navegação mobile">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-[#4f6659] hover:bg-[#ecf2e5]"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-[#1f6b45] px-5 py-3 text-sm font-bold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Falar com especialista
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
