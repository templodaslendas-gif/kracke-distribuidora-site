import { motion, useReducedMotion } from 'framer-motion'
import { solutions } from '../data/siteData'

export function Solutions() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="solucoes" className="section-shell">
      <div className="section-heading">
        <p className="eyebrow">Soluções</p>
        <h2>Soluções biotecnológicas para campo, indústria e ambientes técnicos</h2>
        <p>
          Um portfólio orientado por aplicação, cenário operacional e necessidade real de manejo.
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
        {solutions.map((item) => {
          const Icon = item.icon
          return (
            <motion.article
              key={item.title}
              variants={{
                hidden: { opacity: 0, y: 18 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="premium-card group"
            >
              <div className="mb-5 flex items-center justify-between">
                <Icon className="h-7 w-7 text-[#1f6b45]" />
                <span className="h-px flex-1 bg-gradient-to-r from-[#b5a35f] to-transparent" />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </motion.article>
          )
        })}
      </motion.div>
    </section>
  )
}
