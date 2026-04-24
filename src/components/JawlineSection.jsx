export default function JawlineSection() {
  return (
    <section className="py-24 bg-night-950">
      <div className="max-w-7xl mx-auto section-padding">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — Bold statement */}
          <div className="flex flex-col gap-6">
            <p className="text-white/60 text-base font-light leading-relaxed">
              This is what's happening inside your body every night:
            </p>
            <span className="inline-flex items-center gap-2 w-fit px-3 py-1 rounded-full border border-white/10 bg-white/5 text-white/50 text-[10px] tracking-widest uppercase font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse inline-block" />
              Root Cause Analysis
            </span>

            <h2 className="text-4xl md:text-5xl font-semibold tracking-tightest text-white leading-tight text-balance">
              The Silent Killer
              <br />of <span className="text-aerys-400">Performance</span>.
            </h2>

            <p className="text-white/60 text-lg font-light leading-relaxed max-w-lg">
              Mouth breathing is ruining your face and your energy. We fixed it.
            </p>

            <p className="text-white font-medium text-lg leading-relaxed max-w-lg">
              AERYS™ is the 1-second nightly habit to fix it.
            </p>

            <a href="#products" className="btn-primary mt-2 w-fit uppercase tracking-widest text-xs">
              Start Tonight
            </a>
          </div>

          {/* Right — Consequence cards */}
          <div className="grid grid-cols-1 gap-4">
            {[
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 2C5.58 2 2 5.58 2 10s3.58 8 8 8 8-3.58 8-8-3.58-8-8-8z" stroke="currentColor" strokeWidth="1.4"/>
                    <path d="M10 6v4l3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                  </svg>
                ),
                label: 'Chronic Fatigue',
                body: 'Reduced O₂ exchange disrupts cellular energy production overnight.',
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M3 10c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                    <path d="M6 13c.5-1 1.8-1.5 4-1.5M6 10c.5-.8 1.5-1 4-1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                  </svg>
                ),
                label: 'Snoring & Disrupted Sleep',
                body: 'Oral airway collapse is the primary driver of vibration, reducing REM depth.',
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 3c-3 2-5 5-5 8s2 6 5 6 5-3 5-6-2-6-5-8z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
                    <path d="M7 13c.8 1 1.8 1.5 3 1.5s2.2-.5 3-1.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                  </svg>
                ),
                label: 'Jawline Structure Shift',
                body: 'Years of mouth breathing alter mandibular position and facial muscle tone.',
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-5 p-5 rounded-2xl border border-white/8 bg-white/5 hover:bg-white/8 transition-colors duration-200"
              >
                <span className="mt-0.5 shrink-0 w-9 h-9 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center">
                  {item.icon}
                </span>
                <div>
                  <p className="text-white font-medium text-sm mb-1">{item.label}</p>
                  <p className="text-white/40 text-sm font-light leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}

            {/* Resolution callout */}
            <div className="flex items-center gap-5 p-5 rounded-2xl border border-aerys-500/30 bg-aerys-500/8 mt-2">
              <span className="shrink-0 w-9 h-9 rounded-xl bg-aerys-500/20 text-aerys-400 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4 10l4.5 4.5L16 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <div>
                <p className="text-aerys-300 font-medium text-sm mb-0.5">AERYS™ SleepPatch</p>
                <p className="text-white/50 text-sm font-light">Restores nasal airflow · Reduces jaw tension · 1-second to apply</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
