import { useRef, useState } from 'react'

export default function DoctorSection() {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [errored, setErrored] = useState(false)

  const toggle = () => {
    const v = videoRef.current
    if (!v) return
    if (playing) {
      v.pause()
      setPlaying(false)
    } else {
      v.play().then(() => setPlaying(true)).catch(() => {})
    }
  }

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto section-padding">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — Video */}
          <div className="relative">
            <div
              className="relative rounded-3xl overflow-hidden bg-night-950 cursor-pointer group shadow-2xl shadow-night-950/20"
              style={{ aspectRatio: '16/9' }}
              onClick={toggle}
            >
              {!errored ? (
                <video
                  ref={videoRef}
                  src="/videos/doctor-validation.mp4"
                  playsInline
                  onError={() => setErrored(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                /* Fallback placeholder */
                <div className="w-full h-full flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-night-800 to-night-950">
                  <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-white/60">
                      <circle cx="14" cy="10" r="4" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M6 24c0-4.42 3.58-8 8-8s8 3.58 8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <p className="text-white/40 text-xs font-mono tracking-widest uppercase">Doctor Validation</p>
                </div>
              )}

              {/* Play / pause overlay */}
              {!errored && (
                <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200
                                 ${playing ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'}`}>
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center shadow-xl">
                    {playing ? (
                      <svg width="22" height="22" viewBox="0 0 22 22" fill="white">
                        <rect x="5" y="4" width="4" height="14" rx="1.5"/>
                        <rect x="13" y="4" width="4" height="14" rx="1.5"/>
                      </svg>
                    ) : (
                      <svg width="22" height="22" viewBox="0 0 22 22" fill="white" style={{ marginLeft: '3px' }}>
                        <path d="M6 4l14 7-14 7V4z"/>
                      </svg>
                    )}
                  </div>
                </div>
              )}

              {/* Doctor credential chip */}
              <div className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-2 rounded-xl bg-white/90 backdrop-blur-sm shadow">
                <div className="w-7 h-7 rounded-full bg-night-100 flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-night-700">
                    <path d="M7 2a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM3 12c0-2.21 1.79-4 4-4s4 1.79 4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <p className="text-night-900 text-xs font-semibold leading-none">Dr. Verified</p>
                  <p className="text-night-400 text-[10px] mt-0.5">Medical Professional</p>
                </div>
              </div>
            </div>

            {/* Decorative glow */}
            <div className="absolute -bottom-8 -left-8 w-64 h-64 rounded-full bg-aerys-100/40 blur-3xl pointer-events-none -z-10" />
          </div>

          {/* Right — Copy */}
          <div className="flex flex-col gap-6">
            <span className="tag-pill inline-flex w-fit">Medical Validation</span>

            <h2 className="text-4xl md:text-5xl font-semibold tracking-tightest text-night-950 leading-tight text-balance">
              Recommended by
              <br />
              <span className="gradient-text">medical professionals</span>.
            </h2>

            <blockquote className="relative pl-5 border-l-2 border-aerys-400">
              <p className="text-night-600 text-lg font-light leading-relaxed italic">
                "Mouth breathing during sleep is one of the most underestimated contributors to
                poor recovery and facial structure changes. A simple nasal strip habit can make
                a measurable difference — and the quality of the adhesive matters enormously
                for patient compliance."
              </p>
            </blockquote>

            <div className="flex flex-col gap-4">
              {[
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <path d="M9 2a4 4 0 100 8 4 4 0 000-8zM3 16c0-3.31 2.69-6 6-6s6 2.69 6 6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                    </svg>
                  ),
                  label: 'Endorsed for nightly use',
                  sub: 'Safe for long-term, continuous application',
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <path d="M9 2L2 5.5v6c0 3.5 3 6.5 7 7.5 4-1 7-4 7-7.5v-6L9 2z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
                      <path d="M6 9l2.5 2.5L12 7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ),
                  label: 'Medical-grade adhesive standard',
                  sub: 'Same class used in clinical wound dressings',
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <rect x="2" y="5" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.3"/>
                      <path d="M7 5V3.5a2 2 0 014 0V5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                      <path d="M6 10h6M9 8v4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                    </svg>
                  ),
                  label: 'HSA / FSA Eligible',
                  sub: 'Qualifies as a medical wellness expense',
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <span className="shrink-0 w-9 h-9 rounded-xl bg-aerys-50 text-aerys-600 flex items-center justify-center mt-0.5">
                    {item.icon}
                  </span>
                  <div>
                    <p className="text-night-900 text-sm font-medium">{item.label}</p>
                    <p className="text-night-400 text-sm font-light mt-0.5">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <a href="#products" className="btn-primary w-fit mt-2 uppercase tracking-widest text-xs">
              Get My 30-Night Trial
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>

        </div>
      </div>
    </section>
  )
}
