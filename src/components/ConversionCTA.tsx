import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '../lib/whatsapp'

export function ConversionCTA() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-120px' }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[2.2rem] border border-[#cfc39f] bg-[linear-gradient(135deg,#123a2a_0%,#1f6b45_48%,#8a6a16_100%)] p-8 shadow-[0_35px_100px_rgba(46,61,42,0.24)] sm:p-12 lg:p-16"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(240,212,107,0.24),transparent_18rem),linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:100%_100%,74px_74px,74px_74px] opacity-80" />
        <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-4xl">
            <p className="mb-4 text-xs font-black uppercase tracking-[0.22em] text-[#f0d46b]">
              Orientação antes da aplicação
            </p>
            <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Antes de escolher qualquer solução, entenda o cenário técnico da sua operação.
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-[#edf5e7]">
              Fale com a KRACKE e receba uma orientação inicial.
            </p>
          </div>
          <motion.a
            whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.01 }}
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 rounded-full bg-[#f0d46b] px-7 py-5 text-base font-black text-[#173c2d] shadow-[0_18px_40px_rgba(0,0,0,0.18)] transition hover:bg-[#f6df86]"
          >
            <MessageCircle className="h-6 w-6" />
            Falar com especialista
            <ArrowRight className="h-5 w-5" />
          </motion.a>
        </div>
      </motion.div>
    </section>
  )
}

