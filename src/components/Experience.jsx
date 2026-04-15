import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Reveal from './Reveal'
import useMotionAccess from '../hooks/useMotionAccess'
import { lummiImages } from '../content/siteData'

function Experience() {
  const sectionRef = useRef(null)
  const { canParallax } = useMotionAccess()
  const MotionDiv = motion.div
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const backgroundY = useTransform(scrollYProgress, [0, 1], canParallax ? [24, -24] : [0, 0])

  return (
    <section className="relative bg-[var(--color-text)] py-20 text-[var(--color-off-white)] md:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8 lg:px-10">
        <div ref={sectionRef} className="relative overflow-hidden rounded-[40px] bg-[var(--color-coral)] px-6 py-16 md:px-12 md:py-20">
          <MotionDiv style={{ y: backgroundY }} className="absolute inset-y-0 right-0 hidden w-[48%] md:block">
            <img
              src={lummiImages.tropicalFruit.src}
              alt={lummiImages.tropicalFruit.alt}
              className="h-full w-full object-cover opacity-40"
            />
          </MotionDiv>
          <div className="relative z-10 grid gap-10 lg:grid-cols-[0.9fr_0.82fr] lg:items-end">
            <Reveal className="max-w-xl">
              <p className="font-body text-sm font-medium uppercase tracking-[0.24em] text-white/80">
                Experience
              </p>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-white md:text-6xl">
                Not just juice. It&apos;s a <span className="text-[var(--color-orange)]">daily ritual.</span>
              </h2>
              <p className="mt-5 max-w-lg font-body text-lg leading-8 text-white/84">
                The page slows everything down on purpose: less noise, more breath, and a feeling that fits an everyday stop for something fresh.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[28px] bg-white/12 p-3 backdrop-blur-sm">
                  <img
                    src={lummiImages.tropicalJuice.src}
                    alt={lummiImages.tropicalJuice.alt}
                    className="aspect-[4/5] w-full rounded-[22px] object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between rounded-[28px] bg-white/12 p-6 backdrop-blur-sm">
                  <p className="font-body text-sm font-medium uppercase tracking-[0.18em] text-white/72">
                    Daily ritual
                  </p>
                  <p className="mt-10 font-display text-3xl font-semibold leading-tight text-white">
                    Calm enough to revisit.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
