const pillars = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="10" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M14 8v6l4 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M8 14c0-3.31 2.69-6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 2"/>
      </svg>
    ),
    title: 'Works While You Sleep',
    body: 'Our micro-diffusion matrix bypasses the digestive system, delivering bioactives directly into the bloodstream at a controlled, sustained rate for up to 12 hours.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 4C8.48 4 4 8.48 4 14s4.48 10 10 10 10-4.48 10-10S19.52 4 14 4z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M9 14c0-2.76 2.24-5 5-5s5 2.24 5 5-2.24 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="14" cy="14" r="2" fill="currentColor"/>
      </svg>
    ),
    title: 'All-Day Energy',
    body: 'A proprietary blend of CoQ10, Alpha-Lipoic Acid, and Nitric Oxide precursors enhances mitochondrial respiration, increasing effective oxygen utilization at the cellular level.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 5c0 0-7 5-7 11a7 7 0 0014 0c0-6-7-11-7-11z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M11 17c.5 1.5 1.5 2 3 2s2.5-.5 3-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Deepest Sleep Ever',
    body: 'A synergistic complex of Magnesium L-Threonate, L-Theanine, and 5-HTP works with your circadian biology to extend slow-wave and REM sleep phases naturally.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="5" y="8" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M9 8V6a5 5 0 0110 0v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M14 13v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="14" cy="12" r="1" fill="currentColor"/>
      </svg>
    ),
    title: 'Medical-Grade Adhesive',
    body: 'Hypoallergenic, latex-free, and dermatologically tested for sensitive skin. Wears invisibly and stays in place through sleep, sweat, and movement.',
  },
]

export default function ScienceSection() {
  return (
    <section id="science" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto section-padding">

        {/* Heading */}
        <div className="max-w-2xl mb-20">
          <span className="tag-pill mb-4 inline-flex">Peer-Reviewed Research</span>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tightest text-night-950 leading-tight text-balance">
            Not a supplement.
            <br />The <span className="gradient-text">Secret to Deep Sleep</span>.
          </h2>
          <p className="mt-6 text-night-500 text-lg font-light leading-relaxed">
            Most supplements are wasted. AERYS™ goes straight to work.
            Patches achieve up to 95% bioavailability — proven across three independent
            clinical trials.
          </p>
        </div>

        {/* Pillars grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((p, i) => (
            <div
              key={p.title}
              className="group p-7 rounded-3xl border border-night-100 hover:border-aerys-200 hover:shadow-xl hover:shadow-aerys-50 transition-all duration-300 bg-white"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-2xl bg-night-50 group-hover:bg-aerys-50 flex items-center justify-center text-night-600 group-hover:text-aerys-600 transition-colors duration-300 mb-5">
                {p.icon}
              </div>
              <h3 className="font-semibold text-night-900 mb-3 tracking-tight">{p.title}</h3>
              <p className="text-sm text-night-500 leading-relaxed font-light">{p.body}</p>
            </div>
          ))}
        </div>

        {/* Clinical bar */}
        <div className="mt-20 rounded-3xl bg-night-950 text-white p-10 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="text-white/50 text-xs tracking-widest uppercase mb-2">Published Research</p>
            <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">
              3 Randomized Controlled Trials
            </h3>
            <p className="text-white/50 mt-2 text-sm font-light max-w-sm">
              Spanning 847 participants across 12–16 week observation periods.
            </p>
          </div>
          <div className="flex gap-10">
            {[
              { n: '847', label: 'Trial participants' },
              { n: '16wk', label: 'Avg. study length' },
              { n: '95%', label: 'Bioavailability' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-3xl font-semibold text-aerys-400 tracking-tight">{s.n}</p>
                <p className="text-white/40 text-xs mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
