const comparisonRows = [
  {
    label: 'Adhesive Type',
    them: 'Industrial acrylic glue',
    us: 'Medical-Grade Silicone',
    highlight: true,
  },
  {
    label: 'Residue on Removal',
    them: 'Black residue on skin',
    us: 'Zero residue. Clean lift.',
    highlight: false,
  },
  {
    label: 'Skin Rashes',
    them: 'Common complaint (2.4★ avg)',
    us: 'Dermatologically tested · 0%',
    highlight: false,
  },
  {
    label: 'Beard Compatibility',
    them: 'Pulls and destroys facial hair',
    us: 'Beard-friendly. Not beard-destroying.',
    highlight: true,
  },
  {
    label: 'Removal Pain',
    them: 'Reported as painful',
    us: 'Gentle peel — no sting',
    highlight: false,
  },
]

const techPillars = [
  {
    id: 'failed-machines',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M8 12l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'You tried machines.',
    body: 'They felt extreme. Uncomfortable. And not made for you.',
  },
  {
    id: 'failed-tape',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M8 6c0 0-3 2-3 7s2 7 7 7 7-2 7-7-3-7-3-7" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M9 15c.8 1.5 2 2.5 3 2.5s2.2-1 3-2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M10 6V5M14 6V5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'You tried mouth tape before.',
    body: "It didn't work. Wrong material. Wrong experience.",
  },
  {
    id: 'failed-solutions',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 3L4 6.5v7c0 5 3.5 9.5 8 11 4.5-1.5 8-6 8-11v-7L12 3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'You tried other solutions.',
    body: 'They solved the symptom. Not the cause.',
  },
]

export default function MechanismSection() {
  return (
    <section id="mechanism" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto section-padding">

        {/* Debunking header */}
        <div className="max-w-3xl mb-20">
          <span className="tag-pill mb-4 inline-flex">Why AERYS™ Is Different</span>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tightest text-night-950 leading-tight text-balance">
            Stop waking up with
            <br />
            <span className="gradient-text">skin rashes and black residue.</span>
          </h2>
          <p className="mt-6 text-night-500 text-lg font-light leading-relaxed max-w-2xl">
            While others use harsh industrial glue — the same stuff that rated 2.4★ on Trustpilot —
            we engineered a medical-grade silicone adhesive that lifts clean every single morning.
          </p>
        </div>

        {/* Two-column: comparison table + tech pillars */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Comparison table */}
          <div className="rounded-3xl border border-night-100 overflow-hidden">
            {/* Header */}
            <div className="grid grid-cols-3 bg-night-50 px-6 py-4 border-b border-night-100 text-xs font-semibold tracking-widest uppercase text-night-400">
              <span></span>
              <span className="text-center text-red-400">The Others</span>
              <span className="text-center text-aerys-600">AERYS™</span>
            </div>

            {comparisonRows.map((row) => (
              <div
                key={row.label}
                className={`grid grid-cols-3 items-center px-6 py-4 border-b border-night-100 last:border-0
                            ${row.highlight ? 'bg-aerys-50/40' : 'bg-white'}`}
              >
                <span className="text-xs font-medium text-night-700">{row.label}</span>
                <div className="text-center flex justify-center">
                  <span className="flex items-center gap-1.5 text-xs text-red-500 font-light">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="shrink-0">
                      <path d="M9 3L3 9M3 3l6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                    <span className="leading-tight">{row.them}</span>
                  </span>
                </div>
                <div className="text-center flex justify-center">
                  <span className="flex items-center gap-1.5 text-xs text-emerald-600 font-medium">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="shrink-0">
                      <path d="M2.5 6l3 3 4-4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span className="leading-tight">{row.us}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Tech pillars */}
          <div className="flex flex-col gap-6">
            {techPillars.map((p) => (
              <div
                key={p.id}
                className="group flex items-start gap-5 p-6 rounded-2xl border border-night-100 hover:border-aerys-200 hover:shadow-lg hover:shadow-aerys-50/80 transition-all duration-300 bg-white"
              >
                <span className="shrink-0 w-11 h-11 rounded-xl bg-night-50 group-hover:bg-aerys-50 text-night-600 group-hover:text-aerys-600 flex items-center justify-center transition-colors duration-300">
                  {p.icon}
                </span>
                <div>
                  <h3 className="font-semibold text-night-900 mb-2 tracking-tight">{p.title}</h3>
                  <p className="text-sm text-night-500 leading-relaxed font-light">{p.body}</p>
                </div>
              </div>
            ))}

            {/* Trust seals row */}
            <div className="flex flex-wrap gap-3 mt-2">
              <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-night-200 bg-white">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-night-600">
                  <rect x="1.5" y="3" width="13" height="10" rx="2" stroke="currentColor" strokeWidth="1.2"/>
                  <path d="M6 8h4M8 6v4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
                <span className="text-xs font-semibold text-night-700">HSA / FSA Eligible</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-night-200 bg-white">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-emerald-600">
                  <path d="M8 2L2 4.5v5c0 3.5 2.5 6.5 6 7.5 3.5-1 6-4 6-7.5v-5L8 2z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
                  <path d="M5.5 8l2 2 3-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="text-xs font-semibold text-night-700">Skin-Safe Promise™</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-night-200 bg-white">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-night-600">
                  <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.2"/>
                  <path d="M8 8c0-3 3-5 3-5M8 8c0-3-3-5-3-5M8 8c2 0 5-1.5 5-1.5M8 8c-2 0-5-1.5-5-1.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
                  <path d="M2 8h12M8 2v12" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeDasharray="2 1.5"/>
                </svg>
                <span className="text-xs font-semibold text-night-700">Engineered in the USA</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
