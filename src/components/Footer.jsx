import { lummiImages } from '../content/siteData'

function Footer() {
  return (
    <footer className="bg-[var(--color-text)] py-10 text-[var(--color-off-white)]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 md:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-10">
        <div>
          <p className="font-display text-3xl font-semibold">FruitOra</p>
          <p className="mt-3 max-w-md font-body text-base leading-7 text-white/72">
            Dilsukhnagar, beside Vijaya Diagnostic Centre
          </p>
        </div>
        <div className="grid gap-3 font-body text-sm text-white/72 md:grid-cols-3 md:gap-8">
          <p>Instagram</p>
          <p>Made fresh daily</p>
          <a
            href="#location"
            className="min-h-11 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Visit Store
          </a>
        </div>
      </div>
      <div className="mx-auto mt-6 w-full max-w-6xl px-5 font-body text-xs text-white/48 md:px-8 lg:px-10">
        <p>
          Stock imagery from{' '}
          <a href={lummiImages.heroBottle.page} target="_blank" rel="noreferrer" className="underline underline-offset-4">
            Lummi
          </a>
          .
        </p>
      </div>
    </footer>
  )
}

export default Footer
