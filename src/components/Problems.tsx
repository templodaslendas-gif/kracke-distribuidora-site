import { motion, useReducedMotion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { problems } from '../data/siteData'
import { getWhatsAppUrl } from '../lib/whatsapp'

export function Problems() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="problemas" className="section-shell">
      <div className="section-heading">
        <p className="eyebrow">Problemas operacionais</p>
        <h2>Problemas que ajudamos a resolver</h2>
        <p>
          Antes de escolher um produto, a KRACKE entende o ambiente, o manejo e o objetivo da
          operação para orientar o caminho mais adequado.
        </p>
      </div>

      <motion.div
        initial={prefersReducedMotion ? false : 'hidden'}
        whileInView={prefersReducedMotion ? undefined : 'show'}
        viewport={{ once: true, margin: '-100px' }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.08 } },
        }}
        className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
      >
        {problems.map((item) => {
          const Icon = item.icon
          return (
            <motion.article
              key={item.title}
              variants={{
                hidden: { opacity: 0, y: 18 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="premium-card"
            >
              <Icon className="h-7 w-7 text-[#1f6b45]" />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </motion.article>
          )
        })}
      </motion.div>

      <div className="mt-8 flex justify-center">
        <a href={getWhatsAppUrl('Olá, quero descrever um problema da minha operação e receber orientação da KRACKE Distribuidora.')} target="_blank" rel="noopener noreferrer" className="cta-secondary">
          <MessageCircle className="h-5 w-5" />
          Descreva seu problema e receba orientação
        </a>
      </div>
    </section>
  )
}
