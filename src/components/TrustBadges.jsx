const badges = [
  {
    id: 'guarantee',
    label: '30-Day Risk-Free Guarantee',
    sub: 'Full refund, no questions asked',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path
          d="M14 3L5 6.5v7c0 5.25 3.85 10.15 9 11.5 5.15-1.35 9-6.25 9-11.5v-7L14 3z"
          stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"
        />
        <path
          d="M9.5 14l3 3 6-6"
          stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'derm',
    label: 'Dermatologically Tested',
    sub: 'Clinically validated for all skin types',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <circle cx="14" cy="14" r="10" stroke="currentColor" strokeWidth="1.5"/>
        <path
          d="M10 14.5c1-2 2.5-3.5 4-3.5s3 1.5 4 3.5"
          stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
        />
        <circle cx="10.5" cy="11.5" r="1" fill="currentColor"/>
        <circle cx="17.5" cy="11.5" r="1" fill="currentColor"/>
        <path d="M14 18v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M11 19.5l1-1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
        <path d="M17 19.5l-1-1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: 'hypo',
    label: 'Hypoallergenic Adhesive',
    sub: 'Latex-free · No synthetic fragrances',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path
          d="M14 5c0 0-7 4.5-7 10a7 7 0 0014 0C21 9.5 14 5 14 5z"
          stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"
        />
        <path
          d="M14 5v14"
          stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
        />
        <path
          d="M14 11c1.5-1.5 3.5-2 5-1.5"
          stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"
        />
        <path
          d="M14 14.5c-1.5-1-3.5-1.2-5-.5"
          stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'usa',
    label: 'Engineered in the USA',
    sub: 'FDA-registered · cGMP-certified facility',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <circle cx="14" cy="14" r="10" stroke="currentColor" strokeWidth="1.5"/>
        <path
          d="M14 4a10 10 0 010 20"
          stroke="currentColor" strokeWidth="1.5"
        />
        <path
          d="M4 14h20"
          stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
        />
        <path
          d="M6 9.5h16M6 18.5h16"
          stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeDasharray="2 2"
        />
      </svg>
    ),
  },
]

export default function TrustBadges() {
  return (
    <section className="py-12 bg-white border-y border-night-100">
      <div className="max-w-7xl mx-auto section-padding">
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6">
          {badges.map((b) => (
            <li key={b.id} className="flex flex-col items-center text-center gap-3">
              <span className="text-night-700 w-12 h-12 rounded-2xl bg-night-50 flex items-center justify-center">
                {b.icon}
              </span>
              <div>
                <p className="text-night-900 text-sm font-medium leading-snug">{b.label}</p>
                <p className="text-night-400 text-xs font-light mt-0.5 leading-relaxed">{b.sub}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
