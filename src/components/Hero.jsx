import { motion } from 'framer-motion'
import RiveAccent from './RiveAccent'
import useMotionAccess from '../hooks/useMotionAccess'
import { lummiImages } from '../content/siteData'

const ease = [0.25, 0.1, 0.25, 1]

function Hero() {
  const { canAnimate } = useMotionAccess()
  const MotionDiv = motion.div

  return (
    <header
      className="relative overflow-hidden bg-[var(--color-off-white)]"
      id="top"
    >
      <div className="absolute inset-x-0 top-0 h-[32rem] bg-[linear-gradient(180deg,rgba(255,107,90,0.14),rgba(255,165,82,0.06),transparent)]" aria-hidden="true" />
      <div className="absolute right-[-8rem] top-24 h-80 w-80 rounded-full bg-[rgba(255,165,82,0.16)] blur-3xl" aria-hidden="true" />
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-6 md:px-8 lg:px-10" aria-label="Primary">
        <a href="#top" className="font-display text-2xl font-semibold tracking-[0.02em] text-[var(--color-text)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-text)]">
          FruitOra
        </a>
        <div className="flex items-center gap-3">
          <a
            href="#location"
            className="inline-flex min-h-11 items-center rounded-full border border-[rgba(26,26,26,0.12)] bg-white/70 px-5 font-body text-sm font-medium text-[var(--color-text)] transition-colors duration-300 ease-out hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-text)]"
          >
            Visit Store
          </a>
          <a
            href="#menu"
            className="inline-flex min-h-11 items-center rounded-full bg-[var(--color-text)] px-5 font-body text-sm font-medium text-[var(--color-off-white)] transition-colors duration-300 ease-out hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-text)]"
          >
            Explore Menu
          </a>
        </div>
      </nav>

      <section className="mx-auto grid min-h-[calc(100svh-88px)] w-full max-w-6xl items-center gap-14 px-5 pb-18 pt-8 md:px-8 lg:grid-cols-[0.98fr_1.02fr] lg:px-10 lg:pb-24 lg:pt-10">
        <MotionDiv
          initial={canAnimate ? { opacity: 0, y: 32 } : false}
          animate={canAnimate ? { opacity: 1, y: 0 } : false}
          transition={{ duration: 0.6, ease }}
          className="max-w-[36rem]"
        >
          <p className="font-body text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-secondary-text)]">
            Dilsukhnagar fresh juice bar
          </p>
          <h1 className="mt-5 max-w-[9ch] font-display text-5xl font-semibold leading-[0.92] text-[var(--color-text)] md:text-7xl">
            Fresh. Pure. Daily.
          </h1>
          <p className="mt-6 max-w-xl font-body text-lg leading-8 text-[var(--color-secondary-text)] md:text-xl">
            Cold-pressed juices made fresh, right where you are.
          </p>
          <div className="mt-8 grid max-w-xl gap-4 sm:grid-cols-3">
            <div className="rounded-[24px] border border-[rgba(26,26,26,0.08)] bg-white/80 px-5 py-4 backdrop-blur-sm">
              <p className="font-body text-sm font-medium uppercase tracking-[0.18em] text-[var(--color-secondary-text)]">
                Fresh
              </p>
              <p className="mt-2 font-body text-base text-[var(--color-text)]">Pressed daily</p>
            </div>
            <div className="rounded-[24px] border border-[rgba(26,26,26,0.08)] bg-white/80 px-5 py-4 backdrop-blur-sm">
              <p className="font-body text-sm font-medium uppercase tracking-[0.18em] text-[var(--color-secondary-text)]">
                Clean
              </p>
              <p className="mt-2 font-body text-base text-[var(--color-text)]">No added sugar</p>
            </div>
            <div className="rounded-[24px] border border-[rgba(26,26,26,0.08)] bg-white/80 px-5 py-4 backdrop-blur-sm">
              <p className="font-body text-sm font-medium uppercase tracking-[0.18em] text-[var(--color-secondary-text)]">
                Local
              </p>
              <p className="mt-2 font-body text-base text-[var(--color-text)]">Walk-in friendly</p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#location"
              className="inline-flex min-h-12 items-center rounded-full bg-[var(--color-text)] px-6 font-body text-base font-medium text-[var(--color-off-white)] transition-transform duration-300 ease-out hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-text)]"
            >
              Visit Store
            </a>
            <a
              href="#menu"
              className="inline-flex min-h-12 items-center rounded-full border border-[rgba(26,26,26,0.12)] bg-white/70 px-6 font-body text-base font-medium text-[var(--color-text)] transition-transform duration-300 ease-out hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-text)]"
            >
              Explore Menu
            </a>
          </div>
        </MotionDiv>

        <div className="relative min-h-[460px] md:min-h-[620px]">
          <div className="absolute inset-0 rounded-[40px] bg-[rgba(255,255,255,0.48)]" aria-hidden="true" />
          <RiveAccent className="absolute right-6 top-6 h-18 w-18 opacity-60" />
          <MotionDiv
            initial={canAnimate ? { opacity: 0, scale: 0.92 } : false}
            animate={canAnimate ? { opacity: 1, scale: 1 } : false}
            transition={{ duration: 0.8, ease }}
            className="absolute left-0 top-10 z-20 w-[62%] overflow-hidden rounded-[32px] border border-[rgba(26,26,26,0.08)] bg-white p-3 shadow-[0_24px_60px_rgba(26,26,26,0.08)]"
          >
            <img
              src={lummiImages.heroOne.src}
              alt={lummiImages.heroOne.alt}
              className="aspect-[4/5] w-full rounded-[24px] object-cover"
            />
          </MotionDiv>
          <MotionDiv
            initial={canAnimate ? { opacity: 0, x: 24 } : false}
            animate={canAnimate ? { opacity: 1, x: 0 } : false}
            transition={{ duration: 0.7, ease, delay: 0.1 }}
            className="absolute bottom-12 right-0 z-10 w-[56%] overflow-hidden rounded-[32px] border border-[rgba(26,26,26,0.08)] bg-[var(--color-beige)] p-3 shadow-[0_22px_52px_rgba(26,26,26,0.08)]"
          >
            <img
              src={lummiImages.heroBottle.src}
              alt={lummiImages.heroBottle.alt}
              className="aspect-[4/5] w-full rounded-[24px] object-cover"
            />
          </MotionDiv>
          <div className="absolute left-[10%] top-[58%] z-30 max-w-[15rem] rounded-[28px] border border-[rgba(26,26,26,0.08)] bg-white/88 px-5 py-5 backdrop-blur-sm">
            <p className="font-body text-sm font-medium uppercase tracking-[0.2em] text-[var(--color-secondary-text)]">
              FruitOra
            </p>
            <p className="mt-2 font-display text-3xl font-semibold leading-tight text-[var(--color-text)]">
              Fresh juice. Nothing else.
            </p>
          </div>
        </div>
      </section>
    </header>
  )
}

export default Hero
