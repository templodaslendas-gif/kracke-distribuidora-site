import { MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '../lib/whatsapp'

export function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1f6b45] text-white shadow-[0_18px_38px_rgba(31,107,69,0.32)] transition hover:scale-105 hover:bg-[#174f35]"
      aria-label="Falar com a KRACKE Distribuidora pelo WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  )
}
