import { useState } from 'react'

const bundles = [
  {
    id: 'starter',
    label: 'Starter',
    nights: '30 Nights',
    price: '$24.99',
    perNight: '$0.83/night',
    per: '30 strips',
    image: '/images/product-main.png',
    color: 'from-night-600 to-night-800',
    glow: 'shadow-night-600/20',
    accent: 'text-night-700',
    accentBg: 'bg-night-50',
    border: 'border-night-100',
    badge: 'Starter',
    savingsLabel: null,
    features: [
      'Medical-Grade Silicone adhesive',
      'Zero-Residue Technology™',
      'Beard-friendly formula',
      '30 nights of nasal breathing',
      'Peel off cleanly — every morning',
    ],
    featured: false,
    bestValue: false,
  },
  {
    id: 'bestseller',
    label: 'Best Seller',
    nights: '90 Nights',
    price: '$59.99',
    perNight: '$0.66/night',
    per: '90 strips',
    image: '/images/product-woman.png',
    color: 'from-night-700 to-night-950',
    glow: 'shadow-night-800/30',
    accent: 'text-night-900',
    accentBg: 'bg-night-50',
    border: 'border-night-900',
    badge: 'Most Popular ⭐',
    savingsLabel: 'FREE SHIPPING',
    features: [
      'Medical-Grade Silicone adhesive',
      'Zero-Residue Technology™',
      'Beard-friendly formula',
      '90 nights — full habit lock-in',
      '+ Morning Performance E-Book',
    ],
    featured: true,
    bestValue: false,
  },
  {
    id: 'performance',
    label: 'Performance',
    nights: '180 Nights',
    price: '$99.99',
    perNight: '$0.55/night',
    per: '180 strips',
    image: '/images/product-main.png',
    color: 'from-aerys-500 to-aerys-700',
    glow: 'shadow-aerys-500/25',
    accent: 'text-aerys-600',
    accentBg: 'bg-aerys-50',
    border: 'border-aerys-100',
    badge: 'Maximum Savings 🔥',
    savingsLabel: 'Save $49.95 vs. Starter',
    features: [
      'Medical-Grade Silicone adhesive',
      'Zero-Residue Technology™',
      'Beard-friendly formula',
      '180 nights — deep transformation',
      'Priority fulfillment + free shipping',
    ],
    featured: false,
    bestValue: true,
  },
]

const PRODUCT_SLIDES = [
  { src: "/images/product-main.png", label: "Him" },
  { src: "/images/product-woman.png", label: "Her" },
]

function ProductSlider({ alt }) {
  const [idx, setIdx] = useState(0)

  return (
    <div className="w-full flex flex-col items-center gap-2">
      {/* Fade image area */}
      <div className="relative w-full h-44">
        {PRODUCT_SLIDES.map((slide, i) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={alt + " — " + slide.label}
            draggable={false}
            className="absolute inset-0 w-full h-full object-contain drop-shadow-lg transition-opacity duration-300 select-none"
            style={{ opacity: i === idx ? 1 : 0 }}
          />
        ))}
      </div>

      {/* Dot navigation */}
      <div className="flex items-center gap-2">
        {PRODUCT_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            aria-label={i === 0 ? "Show Him" : "Show Her"}
            className={
              "rounded-full transition-all duration-200 " +
              (i === idx
                ? "bg-night-700 w-5 h-1.5"
                : "bg-night-300 w-1.5 h-1.5 hover:bg-night-500")
            }
          />
        ))}
      </div>

      {/* Him & Her badge */}
      <span className="text-[10px] text-night-400 font-medium tracking-wide">
        Available for Him &amp; Her
      </span>
    </div>
  )
}

export default function ProductsSection() {
  return (
    <section id="products" className="py-32 bg-night-950/[0.03]">
      <div className="max-w-7xl mx-auto section-padding">

        {/* Section header */}
        <div className="max-w-xl mb-20">
          <span className="tag-pill mb-4 inline-flex">AERYS™ — Choose Your Supply</span>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tightest text-night-950 leading-tight text-balance">
            The longer you commit,
            <br />the <span className="gradient-text">more you save</span>.
          </h2>
          <p className="mt-5 text-night-500 text-lg font-light leading-relaxed">
            Every pack uses the same medical-grade formula.
            Pick the supply that matches your recovery goal.
          </p>
        </div>

        {/* Bundle grid */}
        <div className="grid md:grid-cols-3 gap-6 items-start">
          {bundles.map((b) => (
            <div
              key={b.id}
              className={`relative rounded-3xl border bg-white overflow-hidden
                          flex flex-col transition-all duration-300
                          ${b.featured
                            ? `ring-2 ring-night-900 border-night-900 shadow-2xl shadow-night-900/20 scale-[1.02] md:-mt-3`
                            : `${b.border} hover:shadow-xl ${b.glow}`
                          }
                          ${b.bestValue ? 'ring-1 ring-aerys-300' : ''}`}
            >
              {/* ── MOST POPULAR banner (featured only) ── */}
              {b.featured && (
                <div className="bg-night-900 text-white text-[11px] font-semibold tracking-[0.18em] uppercase text-center py-2.5 flex items-center justify-center gap-2">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="#f59e0b">
                    <path d="M6 1l1.1 2.3L9.5 4 7.7 5.7l.4 2.4L6 6.8 3.9 8.1l.4-2.4L2.5 4l2.4-.7L6 1z"/>
                  </svg>
                  Most Popular
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="#f59e0b">
                    <path d="M6 1l1.1 2.3L9.5 4 7.7 5.7l.4 2.4L6 6.8 3.9 8.1l.4-2.4L2.5 4l2.4-.7L6 1z"/>
                  </svg>
                </div>
              )}

              {/* Accent line for bestValue */}
              {b.bestValue && (
                <div className="h-1 bg-gradient-to-r from-aerys-400 to-aerys-600" />
              )}

              {/* E-Book chip — featured only */}
              {b.featured && (
                <div className="absolute top-12 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 border border-night-200 text-night-700 text-[10px] font-medium shadow z-10">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <rect x="1" y="1.5" width="8" height="7" rx="1" stroke="currentColor" strokeWidth="0.9"/>
                    <path d="M3 4h4M3 5.5h2.5" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round"/>
                  </svg>
                  E-Book Included
                </div>
              )}

              {/* Card top — product image */}
              <div className={`${b.accentBg} px-8 pt-8 pb-6 flex flex-col items-center gap-4`}>
                <ProductSlider alt={"AERYS™ " + b.nights + " supply"} />

                <div className="text-center">
                  <span className={`inline-block px-3 py-0.5 rounded-full text-[10px] font-semibold tracking-widest uppercase
                                    bg-white border ${b.border} ${b.accent} mb-2`}>
                    {b.badge}
                  </span>
                  <h3 className="text-night-950 text-2xl font-semibold tracking-tight">{b.nights}</h3>
                  <p className="text-night-400 text-xs mt-0.5">AERYS™ Medical Tape · {b.label}</p>
                </div>
              </div>

              {/* Features + Price */}
              <div className="flex flex-col flex-1 p-7 gap-6">
                <ul className="flex flex-col gap-3">
                  {b.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-night-600 font-light">
                      <svg width="16" height="16" viewBox="0 0 16 16" className={`mt-0.5 shrink-0 ${b.accent}`} fill="none">
                        <path d="M3 8l3.5 3.5L13 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-4 border-t border-night-100">
                  {/* Price row */}
                  <div className="flex items-end justify-between mb-1">
                    <div>
                      <span className="text-3xl font-semibold text-night-950 tracking-tight">{b.price}</span>
                      <span className="text-night-400 text-sm ml-1">/ {b.per}</span>
                    </div>
                    {b.savingsLabel === 'FREE SHIPPING' ? (
                      <span className="text-xs font-semibold text-emerald-600 tracking-wide">FREE SHIPPING</span>
                    ) : b.savingsLabel ? (
                      <span className={`text-xs font-medium ${b.bestValue ? 'text-aerys-600' : 'text-night-500'}`}>
                        {b.savingsLabel}
                      </span>
                    ) : (
                      <span className="text-xs text-night-400">Free shipping</span>
                    )}
                  </div>

                  {/* Per-night anchor */}
                  <p className={`text-xs mb-2 font-medium
                                 ${b.featured ? 'text-night-700' : b.bestValue ? 'text-aerys-600' : 'text-night-400'}`}>
                    {b.perNight}
                  </p>

                  <p className="text-xs text-night-500 font-light leading-relaxed mb-1">
                    Try it tonight.<br />Feel the difference tomorrow.
                  </p>
                  <p className="text-xs text-emerald-600 font-medium mb-4">
                    30-night risk-free guarantee
                  </p>

                  {/* CTA */}
                  <button
                    className={`w-full py-3.5 rounded-full text-sm font-medium tracking-wide
                                transition-all duration-200 active:scale-95
                                ${b.featured
                                  ? 'bg-night-900 text-white hover:bg-night-800'
                                  : b.bestValue
                                  ? 'bg-aerys-600 text-white hover:bg-aerys-500'
                                  : 'bg-night-100 text-night-800 hover:bg-night-200'
                                }`}
                  >
                    Start Sleeping Better
                  </button>

                  {/* Per-card trust badges */}
                  <div className="flex items-center justify-center gap-3 mt-4 flex-wrap">
                    <span className="flex items-center gap-1.5 text-[11px] text-night-500 font-medium">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-night-500">
                        <rect x="1" y="2" width="10" height="8" rx="1.5" stroke="currentColor" strokeWidth="1"/>
                        <path d="M4.5 6h3M6 4.5v3" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
                      </svg>
                      HSA/FSA Eligible
                    </span>
                    <span className="text-night-200 text-xs">·</span>
                    <span className="flex items-center gap-1.5 text-[11px] text-night-500 font-medium">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-emerald-500">
                        <path d="M2 5h8l-1 4H3L2 5z" stroke="currentColor" strokeWidth="1" strokeLinejoin="round"/>
                        <path d="M4 5V3.5a2 2 0 014 0V5" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
                        <path d="M4.5 7.5l1 1 2-2" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      Free US Shipping
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom trust strip */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          <span className="flex items-center gap-2 text-xs text-night-500 font-medium">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-emerald-500">
              <path d="M7 1L1.5 3.5v5c0 3 2 5.5 5.5 5.5s5.5-2.5 5.5-5.5v-5L7 1z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
              <path d="M4.5 7l2 2 3-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            30-Night Money-Back Guarantee
          </span>
          <span className="text-night-200">·</span>
          <span className="text-xs text-night-500 font-medium">Skin-Safe Promise™</span>
          <span className="text-night-200">·</span>
          <span className="text-xs text-night-500 font-medium">No Subscriptions</span>
          <span className="text-night-200">·</span>
          <span className="text-xs text-night-500 font-medium">Engineered in the USA</span>
        </div>

      </div>
    </section>
  )
}
