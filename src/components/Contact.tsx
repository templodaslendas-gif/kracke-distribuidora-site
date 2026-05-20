import { AtSign, MapPin, MessageCircle, Send } from 'lucide-react'
import { contactItems } from '../data/siteData'
import { getWhatsAppUrl } from '../lib/whatsapp'

export function Contact() {
  return (
    <section id="contato" className="section-shell">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="eyebrow">Contato</p>
          <h2 className="section-title text-left">Solicite atendimento técnico pelo WhatsApp</h2>
          <p className="mt-5 text-lg leading-8 text-[#4f6659]">
            Envie seu cenário, segmento e principal desafio. A equipe orienta o próximo passo com
            foco na solução adequada.
          </p>

          <div className="mt-8 grid gap-4">
            {contactItems.map((item, index) => {
              const Icon = [MessageCircle, AtSign, MapPin][index]
              return (
                <div key={item} className="flex gap-4 rounded-2xl border border-[#d7d0bd] bg-white/75 p-5 shadow-[0_16px_45px_rgba(46,61,42,0.08)]">
                  <Icon className="h-6 w-6 shrink-0 text-[#1f6b45]" />
                  <p className="text-sm leading-6 text-[#4f6659]">{item}</p>
                </div>
              )
            })}
          </div>

          <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="cta-primary mt-8">
            <MessageCircle className="h-5 w-5" />
            Falar no WhatsApp
          </a>
        </div>

        <form className="premium-card" onSubmit={(event) => event.preventDefault()}>
          <h3>Pré-briefing da operação</h3>
          <p>Formulário visual sem backend. Para atendimento imediato, use o WhatsApp.</p>
          <label className="form-field">
            Nome
            <input type="text" placeholder="Seu nome" />
          </label>
          <label className="form-field">
            Segmento
            <input type="text" placeholder="Suinocultura, biodigestor, agroindústria..." />
          </label>
          <label className="form-field">
            Principal desafio
            <textarea placeholder="Descreva odor, dejetos, lagoa, limpeza biológica ou outro cenário." rows={5} />
          </label>
          <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="cta-secondary w-full justify-center">
            <Send className="h-5 w-5" />
            Enviar briefing pelo WhatsApp
          </a>
        </form>
      </div>
    </section>
  )
}

