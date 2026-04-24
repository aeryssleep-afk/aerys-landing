const testimonials = [
  {
    name: 'Dr. Sarah K.',
    role: 'Sleep Medicine Physician, Stanford',
    quote: 'I recommend AERYS SleepPatch to patients who struggle with sleep initiation and architecture disruption. The Magnesium L-Threonate transdermal delivery is genuinely novel — I\'ve seen measurable improvements in polysomnography readings.',
    stars: 5,
    avatar: 'SK',
    product: 'SleepPatch',
  },
  {
    name: 'Marcus T.',
    role: 'Marathon Runner, Boston 2025',
    quote: 'OxyPatch is now part of my training stack. My VO₂ max went from 58.2 to 63.1 over 12 weeks. I stopped at a 5:48 mile pace where I used to hit 6:05. The endurance difference is real.',
    stars: 5,
    avatar: 'MT',
    product: 'OxyPatch',
  },
  {
    name: 'Jessica R.',
    role: 'ICU Nurse, 3 kids',
    quote: 'I was skeptical — I\'ve tried everything for sleep. After two weeks on SleepPatch I\'m waking up once instead of four times. My Apple Watch deep sleep went from 28 minutes to 74 minutes average.',
    stars: 5,
    avatar: 'JR',
    product: 'SleepPatch',
  },
]

const metrics = [
  { value: '94%', label: 'Reported better sleep quality within 14 days' },
  { value: '3.2×', label: 'Increased O₂ absorption vs. oral supplements' },
  { value: '68%', label: 'Average improvement in deep sleep duration' },
  { value: '12 hrs', label: 'Controlled sustained-release window' },
]

function Stars({ n }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill={i < n ? '#f59e0b' : '#e5e7eb'}>
          <path d="M7 1l1.545 3.13L12 4.635l-2.5 2.437.59 3.44L7 8.885 3.91 10.51l.59-3.44L2 4.635l3.455-.505L7 1z"/>
        </svg>
      ))}
    </div>
  )
}

export default function ResultsSection() {
  return (
    <section id="results" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto section-padding">

        <div className="max-w-xl mb-20">
          <span className="tag-pill mb-4 inline-flex">Real Results</span>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tightest text-night-950 leading-tight text-balance">
            Data-backed.
            <br />Human-<span className="gradient-text">validated</span>.
          </h2>
        </div>

        {/* Metrics bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-night-100 rounded-3xl overflow-hidden mb-20">
          {metrics.map((m) => (
            <div key={m.label} className="bg-white p-8 flex flex-col gap-2">
              <span className="text-4xl font-semibold text-night-950 tracking-tightest">{m.value}</span>
              <span className="text-sm text-night-500 font-light leading-snug">{m.label}</span>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-3xl border border-night-100 p-7 flex flex-col gap-5 hover:shadow-xl transition-shadow duration-300 bg-white">
              <Stars n={t.stars} />
              <blockquote className="text-night-700 text-[15px] leading-relaxed font-light flex-1">
                "{t.quote}"
              </blockquote>
              <div className="flex items-center gap-3 pt-3 border-t border-night-50">
                <div className="w-10 h-10 rounded-full bg-night-100 flex items-center justify-center text-xs font-semibold text-night-600">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-medium text-night-900">{t.name}</p>
                  <p className="text-xs text-night-400">{t.role}</p>
                </div>
                <span className="ml-auto text-xs px-2.5 py-1 rounded-full bg-night-50 text-night-500">
                  {t.product}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
