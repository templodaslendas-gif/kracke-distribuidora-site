import { motion, useReducedMotion } from 'framer-motion'
import { Camera, FileCheck2, Quote } from 'lucide-react'

const caseSlots = [
  {
    title: 'Registros de aplicações',
    description: 'Espaço preparado para fotos autorizadas de campo, lagoas, granjas e biodigestores.',
    icon: Camera,
  },
  {
    title: 'Resultados documentados',
    description: 'Área para evidências, acompanhamentos operacionais e materiais aprovados pelo cliente.',
    icon: FileCheck2,
  },
  {
    title: 'Depoimentos técnicos',
    description: 'Espaço para relatos de produtores, agroindústrias e operações atendidas.',
    icon: Quote,
  },
]

export function SocialProof() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section className="section-shell">
      <div className="section-heading">
        <p className="eyebrow">Cases e aplicações reais</p>
        <h2>Prova social preparada para registros autorizados</h2>
        <p>
          Espaço preparado para registros autorizados de aplicações, resultados e depoimentos.
        </p>
      </div>

      <motion.div
        initial={prefersReducedMotion ? false : 'hidden'}
        whileInView={prefersReducedMotion ? undefined : 'show'}
        viewport={{ once: true, margin: '-100px' }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.12 } },
        }}
        className="grid gap-5 lg:grid-cols-3"
      >
        {caseSlots.map((slot, index) => {
          const Icon = slot.icon
          return (
            <motion.article
              key={slot.title}
              variants={{
                hidden: { opacity: 0, y: 22 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="premium-card p-0"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-t-[1.35rem] bg-[linear-gradient(150deg,rgba(31,107,69,0.18),rgba(255,255,255,0.14)),linear-gradient(180deg,#dfe9d2,#b5c99f_48%,#5f7b51)]">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.22)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.16)_1px,transparent_1px)] bg-[size:42px_42px] opacity-50" />
                <div className="absolute bottom-4 left-4 rounded-full bg-white/85 px-3 py-1 text-xs font-black uppercase tracking-[0.14em] text-[#1f6b45] backdrop-blur">
                  Slot {String(index + 1).padStart(2, '0')}
                </div>
              </div>
              <div className="p-6">
                <Icon className="h-8 w-8 text-[#1f6b45]" />
                <h3>{slot.title}</h3>
                <p>{slot.description}</p>
              </div>
            </motion.article>
          )
        })}
      </motion.div>
    </section>
  )
}

