import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Award, CheckCircle2, MessageCircle } from 'lucide-react'
import { heroCards } from '../data/siteData'
import { getWhatsAppUrl } from '../lib/whatsapp'

const consultativeSegments = [
  'Suinocultura',
  'Bovinocultura',
  'Biodigestores',
  'Lagoas e esterqueiras',
  'Agroindústrias',
]

export function Hero() {
  const prefersReducedMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const imageY = useTransform(scrollY, [0, 500], prefersReducedMotion ? [0, 0] : [0, 26])
  const sealY = useTransform(scrollY, [0, 500], prefersReducedMotion ? [0, 0] : [0, -14])

  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-[#f8f5ec] pt-28 sm:pt-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_18%,rgba(199,164,75,0.18),transparent_26rem),radial-gradient(circle_at_82%_18%,rgba(47,122,79,0.18),transparent_30rem),linear-gradient(135deg,#fbfaf4_0%,#f3efdf_48%,#e6f0df_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-36 bg-gradient-to-t from-[#edf3e5] to-transparent" />

      <div className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-12 px-5 pb-16 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:pb-20">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 inline-flex rounded-full border border-[#c9bd95] bg-white/80 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#1f6b45] shadow-sm"
          >
            Soluções biotecnológicas para operações rurais e industriais
          </motion.p>
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-[#173c2d] sm:text-5xl lg:text-6xl"
          >
            Mais controle, eficiência e sustentabilidade no manejo da sua operação rural.
          </motion.h1>
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-lg leading-8 text-[#4f6659]"
          >
            A KRACKE Distribuidora conecta propriedades, granjas, biodigestores e agroindústrias a
            soluções biotecnológicas para tratamento de dejetos, controle de odores e limpeza técnica.
          </motion.p>
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <motion.a
              whileHover={{ y: -2 }}
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-primary"
            >
              <MessageCircle className="h-5 w-5" />
              Falar com especialista
            </motion.a>
            <motion.a whileHover={{ y: -2 }} href="#solucoes" className="cta-secondary">
              Ver soluções
              <ArrowRight className="h-5 w-5" />
            </motion.a>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 rounded-[1.5rem] border border-[#d7d0bd] bg-white/65 p-5 shadow-[0_18px_55px_rgba(46,61,42,0.08)]"
          >
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-[#756839]">
              Atendimento consultivo para:
            </p>
            <div className="flex flex-wrap gap-2">
              {consultativeSegments.map((segment) => (
                <span
                  key={segment}
                  className="inline-flex items-center gap-2 rounded-full border border-[#d8cfad] bg-[#fbfaf4] px-3 py-2 text-sm font-semibold text-[#284137]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#2f7a4f]" />
                  {segment}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: 'easeOut' }}
          style={{ y: imageY }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-white bg-[#dfead5] shadow-[0_30px_80px_rgba(52,73,43,0.18)]">
            <div className="aspect-[4/3] bg-[linear-gradient(150deg,rgba(33,92,61,0.18),rgba(255,255,255,0.15)),radial-gradient(circle_at_70%_28%,rgba(234,196,94,0.28),transparent_14rem),linear-gradient(180deg,#dce8d2_0%,#b5c99f_44%,#526f46_45%,#244831_100%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_0%,transparent_42%,rgba(255,255,255,0.32)_42.3%,transparent_43%),linear-gradient(rgba(255,255,255,0.18)_1px,transparent_1px)] bg-[size:100%_100%,54px_54px] opacity-60" />
            <div className="absolute bottom-6 left-6 max-w-xs rounded-2xl border border-white/70 bg-white/82 p-5 shadow-xl backdrop-blur">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#2f7a4f]">Área preparada para foto real</p>
              <p className="mt-2 text-sm leading-6 text-[#4f6659]">
                Propriedade rural, técnico em campo, lagoa, biodigestor ou operação agroindustrial.
              </p>
            </div>
            <motion.div
              style={{ y: sealY }}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-5 top-5 flex max-w-[15rem] items-center gap-3 rounded-2xl border border-[#d7d0bd] bg-white/88 p-4 shadow-[0_18px_45px_rgba(46,61,42,0.14)] backdrop-blur"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#f3ead1] text-[#8a6a16]">
                <Award className="h-5 w-5" />
              </span>
              <span className="text-sm font-black leading-5 text-[#173c2d]">
                Orientação técnica antes da aplicação
              </span>
            </motion.div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {heroCards.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.2 + index * 0.08 }}
                  className="flex items-center gap-3 rounded-2xl border border-[#d7d0bd] bg-white/78 p-4 shadow-[0_14px_40px_rgba(46,61,42,0.08)]"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#e7f1dd] text-[#1f6b45]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-bold text-[#173c2d]">{item.title}</span>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
