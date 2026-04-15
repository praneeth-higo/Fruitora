import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Reveal from './Reveal'
import SectionIntro from './SectionIntro'
import useMotionAccess from '../hooks/useMotionAccess'
import { lummiImages } from '../content/siteData'

function Story() {
  const visualRef = useRef(null)
  const { canParallax } = useMotionAccess()
  const MotionDiv = motion.div
  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], canParallax ? [28, -28] : [0, 0])

  return (
    <section className="relative bg-[var(--color-off-white)] py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-10">
        <Reveal>
          <SectionIntro
            eyebrow="Brand Story"
            title={<>We started FruitOra with one idea — <span className="text-[var(--color-coral)]">real juice</span> should feel real.</>}
            copy="Fresh juice. Nothing else. The experience is simple on purpose: honest ingredients, made fresh daily, and served in a way that feels easy to come back to."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[24px] bg-[var(--color-beige)] p-6">
              <p className="font-body text-sm font-medium uppercase tracking-[0.18em] text-[var(--color-secondary-text)]">
                Approach
              </p>
              <p className="mt-3 font-body text-base leading-7 text-[var(--color-text)]">
                Human, quiet, and easy to trust.
              </p>
            </div>
            <div className="rounded-[24px] bg-[var(--color-beige)] p-6">
              <p className="font-body text-sm font-medium uppercase tracking-[0.18em] text-[var(--color-secondary-text)]">
                Feeling
              </p>
              <p className="mt-3 font-body text-base leading-7 text-[var(--color-text)]">
                Fresh enough to feel like a daily reset.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <MotionDiv
            ref={visualRef}
            style={{ y }}
            className="relative overflow-hidden rounded-[36px] bg-[var(--color-beige)] p-3 md:p-4"
          >
            <img
              src={lummiImages.freshBottle.src}
              alt={lummiImages.freshBottle.alt}
              className="aspect-[4/5] w-full rounded-[28px] object-cover"
            />
            <div className="absolute inset-x-8 bottom-8 rounded-[28px] bg-white/88 p-6 backdrop-blur-sm">
              <p className="font-body text-sm font-medium uppercase tracking-[0.2em] text-[var(--color-secondary-text)]">
                Human connection
              </p>
              <p className="mt-3 max-w-md font-body text-base leading-7 text-[var(--color-text)]">
                Warm, approachable, and made for people who discover a place first with feeling.
              </p>
            </div>
          </MotionDiv>
        </Reveal>
      </div>
    </section>
  )
}

export default Story
