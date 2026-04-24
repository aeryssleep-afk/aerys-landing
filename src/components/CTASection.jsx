export default function CTASection() {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto section-padding">
        <div className="relative rounded-[40px] bg-night-950 overflow-hidden px-10 py-20 md:py-28 text-center">

          {/* Background glows */}
          <div className="absolute -top-20 left-1/4 w-96 h-96 rounded-full bg-aerys-600/20 blur-3xl" />
          <div className="absolute -bottom-20 right-1/4 w-80 h-80 rounded-full bg-aerys-400/10 blur-3xl" />
          {/* Biotech grid */}
          <div
            className="absolute inset-0 opacity-[0.03] rounded-[40px]"
            style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}
          />

          <div className="relative z-10 flex flex-col items-center gap-8">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-white/60 text-[10px] tracking-widest uppercase font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-aerys-400 animate-pulse inline-block" />
              Free US Shipping · 30-Night Guarantee · No Subscriptions
            </span>

            <h2 className="text-4xl md:text-6xl font-semibold tracking-tightest text-white leading-tight text-balance max-w-3xl">
              One habit.
              <br />One patch.
              <br />
              <span className="text-aerys-400">Every night.</span>
            </h2>

            <p className="text-white/50 text-lg font-light max-w-xl leading-relaxed">
              Join thousands of biohackers, athletes, and executives who fixed their breathing
              and unlocked elite-level recovery — starting on night one.
            </p>

            <div className="flex flex-wrap gap-4 justify-center mt-2">
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full
                           bg-white text-night-950 hover:bg-night-50 active:scale-95
                           text-xs font-semibold tracking-widest uppercase transition-all duration-200"
              >
                Get My 30-Night Risk-Free Trial
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a
                href="#science"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/20
                           text-white/70 text-sm font-medium tracking-wide
                           hover:border-white/40 hover:text-white transition-all duration-200"
              >
                Read the Science
              </a>
            </div>

            {/* Trust strip */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-8 opacity-30">
              {['NSF Certified', 'cGMP Facility', 'Third-Party Tested', 'FDA Registered'].map((badge) => (
                <span key={badge} className="text-white text-xs tracking-widest uppercase font-mono">{badge}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
