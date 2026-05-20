import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, BadgeCheck, FlaskConical } from 'lucide-react'
import { products, productSafetyNotes } from '../data/siteData'
import { getWhatsAppUrl } from '../lib/whatsapp'

export function Products() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="produtos" className="section-shell">
      <div className="section-heading">
        <p className="eyebrow">Produtos Embio</p>
        <h2>Portfólio Embio com indicação consultiva</h2>
        <p>
          A escolha do produto deve considerar ambiente, objetivo e forma de aplicação. Consulte a
          equipe antes de definir a solução.
        </p>
      </div>

      <motion.div
        initial={prefersReducedMotion ? false : 'hidden'}
        whileInView={prefersReducedMotion ? undefined : 'show'}
        viewport={{ once: true, margin: '-100px' }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.1 } },
        }}
        className="grid gap-5 md:grid-cols-2 xl:grid-cols-4"
      >
        {products.map((product, index) => {
          const featured = index === 0
          return (
            <motion.article
              key={product}
              variants={{
                hidden: { opacity: 0, y: 24 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className={`premium-card flex min-h-[25rem] flex-col ${
                featured
                  ? 'border-[#b5a35f] bg-[linear-gradient(145deg,#ffffff,#f6eed8)] shadow-[0_30px_90px_rgba(116,92,31,0.16)]'
                  : ''
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#e7f1dd] text-[#1f6b45]">
                  <FlaskConical className="h-7 w-7" />
                </span>
                {featured && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#f0d46b]/35 px-3 py-1 text-xs font-black uppercase tracking-[0.14em] text-[#6f5d1f]">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    Destaque
                  </span>
                )}
              </div>
              <h3>{product}</h3>
              <p>
                Produto Embio para avaliação conforme cenário operacional, objetivo de manejo e
                orientação técnica da equipe KRACKE.
              </p>
              <div className="mt-5 space-y-3">
                {productSafetyNotes.map((note) => (
                  <p key={note} className="rounded-xl border border-[#d7d0bd] bg-[#fbfaf4] px-4 py-3 text-sm">
                    {note}
                  </p>
                ))}
              </div>
              <a
                href={getWhatsAppUrl(`Olá, quero consultar a aplicação do ${product} na minha operação.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center justify-between rounded-2xl border border-[#d7d0bd] bg-white px-4 py-3 text-sm font-black text-[#173c2d] transition duration-300 hover:border-[#1f6b45] hover:bg-[#edf4e6]"
              >
                Consultar aplicação
                <ArrowRight className="h-4 w-4" />
              </a>
            </motion.article>
          )
        })}
      </motion.div>

      <div className="mt-8 text-center">
        <a href={getWhatsAppUrl('Olá, quero entender qual produto Embio é adequado para minha operação.')} target="_blank" rel="noopener noreferrer" className="cta-secondary">
          Consultar produto adequado
        </a>
      </div>
    </section>
  )
}

