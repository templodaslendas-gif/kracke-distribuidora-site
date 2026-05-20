import { authorityBlocks } from '../data/siteData'

export function Authority() {
  return (
    <section className="section-shell">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="eyebrow">Autoridade técnica</p>
          <h2 className="section-title text-left">Consultoria aplicada a cenários reais</h2>
          <p className="mt-5 text-lg leading-8 text-[#4f6659]">
            A KRACKE Distribuidora atua com soluções biotecnológicas aplicadas a cenários reais do
            campo, da indústria e de ambientes técnicos, conectando produto adequado, orientação e
            aplicação responsável.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {authorityBlocks.map((item) => {
            const Icon = item.icon
            return (
              <article key={item.title} className="premium-card">
                <Icon className="h-7 w-7 text-[#1f6b45]" />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
