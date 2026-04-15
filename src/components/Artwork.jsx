function BottleArtwork({ className = '', title = 'FruitOra cold-pressed juice bottle' }) {
  return (
    <svg
      viewBox="0 0 300 480"
      role="img"
      aria-label={title}
      className={className}
    >
      <defs>
        <linearGradient id="bottleFill" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFA552" />
          <stop offset="100%" stopColor="#FF6B5A" />
        </linearGradient>
      </defs>
      <rect x="120" y="44" width="60" height="52" rx="18" fill="#1A1A1A" opacity="0.08" />
      <rect x="110" y="24" width="80" height="78" rx="22" fill="#F9F9F7" stroke="#1A1A1A" strokeOpacity="0.12" />
      <rect x="82" y="88" width="136" height="290" rx="54" fill="url(#bottleFill)" />
      <rect x="82" y="88" width="136" height="290" rx="54" fill="#FFFFFF" opacity="0.1" />
      <path
        d="M112 126c18-22 58-30 78-12 17 16 18 52-4 70-20 16-52 10-74-8-23-20-24-33 0-50Z"
        fill="#F9F9F7"
        opacity="0.9"
      />
      <circle cx="126" cy="146" r="13" fill="#7FB069" />
      <path d="M126 126c9-10 20-15 30-13-7 8-18 14-30 13Z" fill="#7FB069" opacity="0.8" />
      <rect x="112" y="208" width="76" height="6" rx="3" fill="#F9F9F7" opacity="0.7" />
      <rect x="112" y="226" width="64" height="6" rx="3" fill="#F9F9F7" opacity="0.55" />
      <rect x="102" y="382" width="96" height="48" rx="24" fill="#F3EFEA" />
      <ellipse cx="150" cy="442" rx="96" ry="18" fill="#1A1A1A" opacity="0.08" />
    </svg>
  )
}

function FruitBadge({ variant, title, className = '' }) {
  const palettes = {
    pomegranate: {
      peel: '#FF6B5A',
      flesh: '#F9F9F7',
      seed: '#7FB069',
    },
    citrus: {
      peel: '#FFA552',
      flesh: '#F9F9F7',
      seed: '#FF6B5A',
    },
    berry: {
      peel: '#7FB069',
      flesh: '#F9F9F7',
      seed: '#FF6B5A',
    },
  }

  const palette = palettes[variant]

  return (
    <svg
      viewBox="0 0 180 180"
      role="img"
      aria-label={title}
      className={className}
    >
      <circle cx="90" cy="90" r="72" fill={palette.peel} opacity="0.18" />
      <circle cx="90" cy="90" r="56" fill={palette.peel} />
      <circle cx="90" cy="90" r="42" fill={palette.flesh} />
      <circle cx="74" cy="74" r="6" fill={palette.seed} />
      <circle cx="104" cy="74" r="6" fill={palette.seed} />
      <circle cx="74" cy="104" r="6" fill={palette.seed} />
      <circle cx="104" cy="104" r="6" fill={palette.seed} />
      <path d="M90 24c10-14 24-20 38-18-8 12-21 21-38 18Z" fill="#7FB069" />
    </svg>
  )
}

function TrustIcon({ type, className = '' }) {
  if (type === 'sugar') {
    return (
      <svg viewBox="0 0 120 120" role="img" aria-label="No added sugar icon" className={className}>
        <circle cx="60" cy="60" r="54" fill="#FFF6F2" />
        <circle cx="60" cy="60" r="42" fill="#FFE2DB" />
        <path d="M44 42h32l9 16-25 27-25-27 9-16Z" fill="#FF6B5A" />
        <circle cx="60" cy="58" r="8" fill="#F9F9F7" opacity="0.95" />
        <path d="M38 84 84 38" stroke="#1A1A1A" strokeWidth="6" strokeLinecap="round" />
        <circle cx="87" cy="35" r="8" fill="#1A1A1A" />
      </svg>
    )
  }

  if (type === 'fresh') {
    return (
      <svg viewBox="0 0 120 120" role="img" aria-label="Fresh daily batches icon" className={className}>
        <circle cx="60" cy="60" r="54" fill="#F7F4ED" />
        <circle cx="60" cy="60" r="40" fill="#FFF0DE" />
        <circle cx="60" cy="60" r="18" fill="#FFA552" />
        <path d="M60 30v10M60 80v10M30 60h10M80 60h10M39 39l7 7M74 74l7 7M81 39l-7 7M46 74l-7 7" stroke="#7FB069" strokeWidth="5.5" strokeLinecap="round" />
        <circle cx="60" cy="60" r="5" fill="#F9F9F7" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 120 120" role="img" aria-label="Locally sourced fruits icon" className={className}>
      <circle cx="60" cy="60" r="54" fill="#F5F1EA" />
      <circle cx="60" cy="60" r="42" fill="#E5F0DF" />
      <path d="M60 86c-17 0-29-12-29-29 0-18 13-33 29-40 16 7 29 22 29 40 0 17-12 29-29 29Z" fill="#7FB069" />
      <path d="M57 32c10-12 22-15 33-11-9 10-20 14-33 11Z" fill="#FF6B5A" />
      <path d="M47 57c6 6 11 15 13 25 4-10 10-19 15-25" fill="none" stroke="#F9F9F7" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function SplashArtwork({ className = '', title = 'Fruit and ingredient splash illustration' }) {
  return (
    <svg viewBox="0 0 420 320" role="img" aria-label={title} className={className}>
      <circle cx="130" cy="156" r="68" fill="#FF6B5A" opacity="0.9" />
      <circle cx="232" cy="132" r="58" fill="#FFA552" opacity="0.82" />
      <circle cx="286" cy="214" r="42" fill="#7FB069" opacity="0.88" />
      <path
        d="M56 206c24-34 62-58 114-64 40-4 78 6 118 34"
        fill="none"
        stroke="#F9F9F7"
        strokeWidth="18"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d="M118 92c22 8 42 26 52 48"
        fill="none"
        stroke="#F3EFEA"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path
        d="M232 80c10-14 24-20 38-18-8 12-21 21-38 18Z"
        fill="#7FB069"
      />
      <circle cx="150" cy="210" r="18" fill="#F9F9F7" opacity="0.8" />
      <circle cx="208" cy="198" r="12" fill="#F9F9F7" opacity="0.7" />
      <circle cx="260" cy="110" r="14" fill="#F9F9F7" opacity="0.75" />
    </svg>
  )
}

export { BottleArtwork, FruitBadge, TrustIcon, SplashArtwork }
