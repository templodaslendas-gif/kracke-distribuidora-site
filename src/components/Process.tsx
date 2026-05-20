import { motion, useReducedMotion } from 'framer-motion'
import { processSteps } from '../data/siteData'

export function Process() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="processo" className="section-shell">
      <div className="section-heading">
        <p className="eyebrow">Atendimento</p>
        <h2>Como funciona o atendimento</h2>
        <p>
          Um processo direto para reduzir improviso e aproximar a indicação técnica da realidade da
          sua operação.
        </p>
      </div>

      <div className="relative">
        <div className="absolute left-6 top-8 hidden h-px w-[calc(100%-3rem)] bg-[#d7d0bd] lg:block" />
        <motion.div
          initial={prefersReducedMotion ? false : { scaleX: 0 }}
          whileInView={prefersReducedMotion ? undefined : { scaleX: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-6 top-8 hidden h-px w-[calc(100%-3rem)] origin-left bg-gradient-to-r from-[#1f6b45] via-[#b5a35f] to-[#1f6b45] lg:block"
        />

        <motion.div
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView={prefersReducedMotion ? undefined : 'show'}
          viewport={{ once: true, margin: '-100px' }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12 } },
          }}
          className="grid gap-4 lg:grid-cols-5"
        >
          {processSteps.map((step, index) => (
            <motion.article
              key={step}
              variants={{
                hidden: { opacity: 0, y: 22 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="premium-card relative"
            >
              <span className="relative z-10 mb-8 grid h-12 w-12 place-items-center rounded-full border border-[#b5a35f]/50 bg-[#f3ead1] text-sm font-black text-[#6f5d1f] shadow-[0_10px_30px_rgba(116,92,31,0.12)]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3>{step}</h3>
              <p>
                Etapa consultiva para alinhar cenário, aplicação e expectativa antes da decisão.
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

