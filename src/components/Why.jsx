import { motion } from 'framer-motion'
import { TrustIcon } from './Artwork'
import Reveal from './Reveal'
import SectionIntro from './SectionIntro'
import RiveAccent from './RiveAccent'
import useMotionAccess from '../hooks/useMotionAccess'

const points = [
  {
    title: 'No added sugar',
    copy: 'Just fruit, pressed fresh and kept simple.',
    icon: 'sugar',
  },
  {
    title: 'Fresh daily batches',
    copy: 'Made every day so the experience stays clean and close to real fruit.',
    icon: 'fresh',
  },
  {
    title: 'Locally sourced fruits',
    copy: 'Built around a neighborhood-first rhythm and fresh local discovery.',
    icon: 'local',
  },
]

function Why() {
  const { canAnimate } = useMotionAccess()
  const MotionDiv = motion.div

  return (
    <section className="bg-[var(--color-off-white)] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8 lg:px-10">
        <Reveal>
          <SectionIntro
            eyebrow="Why FruitOra"
            title={<>Built to feel <span className="text-[var(--color-coral)]">trustworthy</span> at first glance.</>}
            copy="Clear ingredients, daily freshness, and a local rhythm make the page feel more like a visit than a pitch."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {points.map((point, index) => (
            <Reveal key={point.title} delay={0.08 * index}>
              <article className="relative flex h-full flex-col rounded-[32px] border border-[rgba(26,26,26,0.08)] bg-[var(--color-beige)] p-8">
                <RiveAccent className="absolute right-5 top-5 h-12 w-12 opacity-35" />
                <MotionDiv
                  animate={canAnimate ? { y: [0, -4, 0] } : false}
                  transition={{
                    duration: 4.8,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatType: 'mirror',
                    ease: [0.25, 0.1, 0.25, 1],
                    delay: index * 0.2,
                  }}
                  className="w-[72px]"
                >
                  <TrustIcon type={point.icon} className="h-[72px] w-[72px]" />
                </MotionDiv>
                <h3 className="mt-10 font-display text-3xl font-semibold text-[var(--color-text)]">
                  {point.title}
                </h3>
                <p className="mt-4 font-body text-base leading-7 text-[var(--color-secondary-text)]">
                  {point.copy}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Why
