import Reveal from './Reveal'
import SectionIntro from './SectionIntro'
import { lummiImages } from '../content/siteData'

const directionsUrl =
  'https://www.google.com/maps/search/?api=1&query=Dilsukhnagar%2C+beside+Vijaya+Diagnostic+Centre'

function Location() {
  return (
    <section id="location" className="bg-[var(--color-off-white)] py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 md:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:px-10">
        <Reveal>
          <SectionIntro
            eyebrow="Location & Visit"
            title="Find FruitOra in Dilsukhnagar."
            copy="Beside Vijaya Diagnostic Centre, made for quick walk-ins, easy discovery, and a fresh stop in the middle of the day."
          />
          <div className="mt-8">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center rounded-full bg-[var(--color-text)] px-6 font-body text-base font-medium text-[var(--color-off-white)] transition-transform duration-300 ease-out hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-text)]"
            >
              Get Directions
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="overflow-hidden rounded-[36px] bg-[var(--color-beige)] p-3 md:p-4">
            <div className="flex aspect-square items-center justify-center rounded-[28px] bg-[var(--color-off-white)] p-4">
              <img
                src={lummiImages.locationVisit.src}
                alt={lummiImages.locationVisit.alt}
                className="h-full w-full rounded-[24px] object-contain"
              />
            </div>
            <div className="rounded-[28px] bg-[var(--color-off-white)] p-6 mt-4">
              <p className="font-body text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-secondary-text)]">
                Visit
              </p>
              <p className="mt-4 font-display text-3xl font-semibold text-[var(--color-text)]">
                Dilsukhnagar, beside Vijaya Diagnostic Centre
              </p>
              <p className="mt-4 max-w-md font-body text-base leading-7 text-[var(--color-secondary-text)]">
                A simple, nearby stop for people arriving from social discovery and local foot traffic.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Location
