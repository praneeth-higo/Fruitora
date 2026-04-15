function SectionIntro({ eyebrow, title, copy, align = 'left' }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left'

  return (
    <div className={`max-w-2xl ${alignment}`}>
      <p className="font-body text-sm font-medium uppercase tracking-[0.24em] text-[var(--color-secondary-text)]">
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-[var(--color-text)] md:text-5xl">
        {title}
      </h2>
      <p className="mt-4 max-w-xl font-body text-lg leading-8 text-[var(--color-secondary-text)]">
        {copy}
      </p>
    </div>
  )
}

export default SectionIntro
