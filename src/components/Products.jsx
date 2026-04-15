import { motion, useReducedMotion } from 'framer-motion'
import Reveal from './Reveal'
import SectionIntro from './SectionIntro'
import { products } from '../content/siteData'

function Products() {
  const shouldReduceMotion = useReducedMotion()
  const MotionArticle = motion.article

  return (
    <section id="menu" className="bg-[var(--color-beige)] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <SectionIntro
              eyebrow="Product Highlight"
              title={<>Three <span className="text-[var(--color-coral)]">fresh pours.</span> Nothing crowded.</>}
              copy="A short menu keeps the experience easy: one clean choice for your day, with cold-pressed fruit and no added noise."
            />
          </Reveal>
          <Reveal delay={0.05}>
            <button
              type="button"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[rgba(26,26,26,0.1)] bg-white/70 px-5 font-body text-sm font-medium text-[var(--color-text)] transition-colors duration-300 ease-out hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-text)]"
            >
              View all
            </button>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {products.map((product, index) => (
            <Reveal key={product.name} delay={0.08 * index}>
              <MotionArticle
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : {
                        y: -6,
                        scale: 1.03,
                      }
                }
                transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                className="flex h-full flex-col overflow-hidden rounded-[32px] border border-[rgba(26,26,26,0.08)] bg-[var(--color-off-white)] p-3 shadow-[0_18px_38px_rgba(26,26,26,0.08)]"
              >
                <img
                  src={product.image.src}
                  alt={product.image.alt}
                  className="aspect-[4/5] w-full rounded-[24px] object-cover"
                />
                <div className="flex h-full flex-col justify-between gap-8 px-3 pb-3 pt-6">
                  <div>
                    <div className="flex items-start justify-between gap-6">
                      <h3 className="font-display text-3xl font-semibold text-[var(--color-text)]">
                        {product.name}
                      </h3>
                      <p className="rounded-full bg-[var(--color-beige)] px-4 py-2 font-body text-base font-medium text-[var(--color-text)]">
                        {product.price}
                      </p>
                    </div>
                    <p className="mt-4 font-body text-base leading-7 text-[var(--color-secondary-text)]">
                      {product.benefit}
                    </p>
                  </div>
                  <a
                    href="#location"
                    className="inline-flex min-h-11 items-center rounded-full border border-[rgba(26,26,26,0.08)] px-5 font-body text-sm font-medium text-[var(--color-text)] transition-colors duration-300 ease-out hover:bg-[var(--color-beige)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-text)]"
                  >
                    Visit Store
                  </a>
                </div>
              </MotionArticle>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Products
