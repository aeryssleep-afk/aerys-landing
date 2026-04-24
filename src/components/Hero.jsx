function HeroVideo() {
  return (
    <div className="w-72 h-96 rounded-[40px] overflow-hidden shadow-2xl shadow-night-900/30 relative bg-night-950">
      <video
        src="/videos/hero-tutorial.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="w-full h-full object-cover"
      />
      {/* Bottom brand overlay */}
      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-night-950/90 to-transparent px-6 pb-6 pt-12">
        <p className="text-white/50 text-[10px] tracking-widest uppercase font-mono mb-0.5">Zero-Residue Technology™</p>
        <p className="text-white text-sm font-semibold tracking-tight">AERYS™ Tape</p>
        <p className="text-white/40 text-xs">Medical-Grade · Beard-Safe</p>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-white">

      {/* Ambient background glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full bg-aerys-100/50 blur-3xl" />
        <div className="absolute top-1/3 -left-60 w-[600px] h-[600px] rounded-full bg-night-50/80 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-aerys-50/60 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto section-padding w-full pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — Copy */}
          <div className="flex flex-col gap-8 animate-[fadeUp_0.8s_ease_both]">

            <div className="inline-flex items-center gap-2 w-fit px-3.5 py-1.5 rounded-full border border-night-200 bg-night-50 text-night-600 text-xs font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
              Medical-Grade Silicone · Skin-Safe Promise™
            </div>

            <h1 className="text-5xl md:text-6xl xl:text-7xl font-semibold tracking-tightest leading-[1.05] text-night-950 text-balance">
              You Wake Up Exhausted Every Morning.
              <br />
              <span className="gradient-text">Even After 8 Hours of Sleep.</span>
            </h1>

            <p className="text-lg md:text-xl text-night-500 font-light leading-relaxed max-w-lg">
              It's not a sleep problem.
              <br /><br />
              It's an oxygen problem.
              <br /><br />
              Every night your mouth stays open,
              your body loses oxygen — and your sleep never fully recovers.
            </p>

            <p className="text-lg md:text-xl text-night-500 font-light leading-relaxed max-w-lg">
              And every night this continues,
              your recovery gets worse.
            </p>

            <p className="text-lg md:text-xl text-night-950 font-medium leading-relaxed max-w-lg">
              AERYS™ fixes that.
              <br />
              From the very first night.
            </p>

            <p className="text-lg md:text-xl text-night-500 font-light leading-relaxed max-w-lg">
              Fix your sleep starting at just $1 per night.
              <br />
              One small strip. Massive difference.
            </p>

            <p className="text-sm text-night-600 font-medium">
              🚀 Free U.S. Shipping — Arrives in 3–5 Days
            </p>

            <div className="flex flex-col gap-3">
              <p className="text-sm text-night-600 font-medium">
                ⭐ 4.9/5 from 2,847+ verified users
              </p>
              <div className="flex flex-wrap gap-4 items-center">
                <a href="#products" className="btn-primary uppercase tracking-widest text-xs px-10">
                  Fix Your Sleep Tonight →
                </a>
                <a href="#mechanism" className="btn-ghost">How It Works</a>
              </div>
            </div>

            {/* Stats row */}
            <div className="flex items-center gap-6 pt-2 flex-wrap">
              {[
                { value: "2×", label: "gentler than alternatives" },
                { value: "0%", label: "residue on removal" },
                { value: "30-night", label: "risk-free trial" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-xl font-semibold text-night-900 tracking-tight">{stat.value}</span>
                  <span className="text-xs text-night-400 leading-tight mt-0.5">{stat.label}</span>
                </div>
              ))}
            </div>

            {/* HSA/FSA */}
            <div className="flex items-center gap-3 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-night-200 bg-white text-night-600 text-[11px] font-semibold tracking-wide">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <rect x="1" y="2" width="10" height="8" rx="1.5" stroke="currentColor" strokeWidth="1" />
                  <path d="M4 6h4M6 4v4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
                </svg>
                HSA / FSA Eligible
              </span>
              <span className="text-night-400 text-xs">Use pre-tax dollars</span>
            </div>

          </div>

          {/* Right — Hero video + floating badges */}
          <div className="relative flex justify-center items-center animate-[fadeIn_1.2s_ease_both]">
            <div className="absolute w-80 h-80 rounded-full bg-gradient-to-br from-aerys-200/50 to-aerys-100/20 blur-2xl animate-pulse-slow" />

            <div className="relative z-10 animate-float">
              <HeroVideo />

              {/* Badge — top right */}
              <div className="absolute -top-4 -right-4 card-glass rounded-2xl px-4 py-2 shadow-lg">
                <p className="text-xs text-night-500 font-medium">Skin Irritation</p>
                <p className="text-2xl font-semibold text-emerald-600">Zero</p>
              </div>

              {/* Badge — bottom left */}
              <div className="absolute -bottom-4 -left-4 card-glass rounded-2xl px-4 py-2 shadow-lg">
                <p className="text-xs text-night-500 font-medium">Nasal Airflow</p>
                <p className="text-2xl font-semibold text-aerys-600">+82%</p>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-40">
        <span className="text-xs tracking-widest uppercase text-night-400">Scroll</span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M8 3v10M4 9l4 4 4-4" stroke="#1e2448" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

    </section>
  )
}
