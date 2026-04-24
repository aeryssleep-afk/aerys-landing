import { useState } from 'react'

const faqs = [
  {
    q: 'Is it safe to use every night?',
    a: 'Yes. SleepPatch uses a medical-grade, pressure-sensitive adhesive — the same class used in clinical transdermal patches worldwide. It is formulated for nightly use and contains no habit-forming compounds. Simply peel it off in the morning.',
  },
  {
    q: 'Will it irritate my skin?',
    a: 'No. SleepPatch is dermatologically tested, latex-free, and free of synthetic fragrances and parabens. The adhesive is hypoallergenic and validated for all skin types, including sensitive skin. Rotate application sites daily as a best practice.',
  },
  {
    q: 'How long until I see results?',
    a: 'Many users notice deeper, more restful sleep on the very first night. Consistent improvements in sleep architecture — longer REM cycles and reduced night waking — are typically measurable within 7–14 nights of continuous use.',
  },
  {
    q: 'Where should I apply the patch?',
    a: 'Apply to clean, dry skin on the inner wrist, upper arm, or shoulder — 30 to 60 minutes before bed. Avoid areas with body hair or active skin conditions. Rotate sites nightly to maintain skin integrity.',
  },
  {
    q: 'Does it contain melatonin?',
    a: 'No. SleepPatch is intentionally melatonin-free. Our formula uses Magnesium L-Threonate, L-Theanine, and 5-HTP to support your body\'s own sleep chemistry — without creating dependency or suppressing natural melatonin production.',
  },
]

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-night-100 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-6 text-left gap-6 group"
        aria-expanded={open}
      >
        <span className="text-night-800 font-medium text-[15px] group-hover:text-night-950 transition-colors leading-snug">
          {q}
        </span>
        <span
          className={`shrink-0 w-6 h-6 rounded-full border border-night-200 flex items-center justify-center
                       text-night-500 transition-transform duration-300 ${open ? 'rotate-45' : ''}`}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M6 2v8M2 6h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-350 ease-in-out ${open ? 'max-h-64 pb-6' : 'max-h-0'}`}
      >
        <p className="text-night-500 font-light leading-relaxed text-[15px]">{a}</p>
      </div>
    </div>
  )
}

export default function FAQSection() {
  return (
    <section id="faq" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto section-padding">
        <div className="grid lg:grid-cols-2 gap-20">

          <div>
            <span className="tag-pill mb-4 inline-flex">FAQ</span>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tightest text-night-950 leading-tight text-balance">
              Questions we
              <br />hear <span className="gradient-text">every night</span>.
            </h2>
            <p className="mt-6 text-night-500 text-lg font-light leading-relaxed max-w-sm">
              Sleep is personal. If your question isn't here, our team responds within a few hours.
            </p>
            <a href="mailto:hello@aerys.com" className="btn-ghost mt-8 inline-flex">
              Contact Support
            </a>
          </div>

          <div>
            {faqs.map((faq) => (
              <FAQItem key={faq.q} {...faq} />
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
