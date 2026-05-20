import { motion, useReducedMotion } from 'framer-motion'
import { segments } from '../data/siteData'

export function Segments() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="segmentos" className="section-shell">
      <div className="section-heading">
        <p className="eyebrow">Segmentos atendidos</p>
        <h2>Atendimento para operações que exigem controle técnico</h2>
        <p>
          Soluções para realidades distintas, de propriedades rurais a ambientes industriais e
          comerciais com demanda sanitária.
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
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {segments.map((segment) => {
          const Icon = segment.icon
          return (
            <motion.article
              key={segment.title}
              variants={{
                hidden: { opacity: 0, y: 14 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-4 rounded-2xl border border-[#d7d0bd] bg-white/75 p-5 shadow-[0_16px_45px_rgba(46,61,42,0.08)] backdrop-blur"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#e7f1dd] text-[#1f6b45]">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="text-base font-bold text-[#173c2d]">{segment.title}</h3>
            </motion.article>
          )
        })}
      </motion.div>
    </section>
  )
}
