import { useRef, useState } from "react"

const testimonials = [
  {
    id: 1,
    type: "video",
    src: "/videos/review-video-1.mp4",
    name: "James R.",
    location: "Austin, TX",
    quote: "No more snoring — ever.",
    body: "Two weeks in and my wife is sleeping through the night. AERYS is the real deal.",
    stars: 5,
  },
  {
    id: 2,
    type: "video",
    src: "/videos/review-video-2.mp4",
    name: "Robert D.",
    location: "Portland, OR",
    quote: "Best sleep of my life.",
    body: "I wake up rested for the first time in years. This tiny strip changed everything.",
    stars: 5,
  },
  {
    id: 3,
    type: "video",
    src: "/videos/review-video-3.mp4",
    name: "Michael B.",
    location: "Chicago, IL",
    quote: "Game changer.",
    body: "Mouth breathing was killing my sleep. AERYS fixed it overnight.",
    stars: 5,
  },
  {
    id: 4,
    type: "video",
    src: "/videos/review-video-4.mp4",
    name: "David K.",
    location: "Miami, FL",
    quote: "Skin-safe. Period.",
    body: "Super sensitive skin here — zero reactions in 60 nights. Nothing else comes close.",
    stars: 5,
  },
  {
    id: 5,
    type: "video",
    src: "/videos/review-video-5.mp4",
    name: "Chris P.",
    location: "Denver, CO",
    quote: "No more mouth breathing.",
    body: "My HRV jumped 18 points in 3 weeks. The nasal breathing effect is real.",
    stars: 5,
  },
  {
    id: 6,
    type: "photo",
    src: "/images/review-carousel-1.jpg",
    name: "Elena R.",
    location: "San Diego, CA",
    quote: "Skin-safe all night.",
    body: "Rosacea-prone skin and zero flare-ups in 60 nights. The only tape I trust.",
    stars: 5,
  },
]

function StarRow({ count = 5 }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(count)].map((_, i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill="#f59e0b">
          <path d="M6 1l1.3 2.6L10 4l-2 1.9.5 2.6L6 7.2 3.5 8.5 4 5.9 2 4l2.7-.4L6 1z" />
        </svg>
      ))}
    </div>
  )
}

function BottomOverlay({ t }) {
  return (
    <>
      {/* Gradient fade */}
      <div className="absolute bottom-0 inset-x-0 h-36 bg-gradient-to-t from-night-950 to-transparent z-10" />

      {/* Info */}
      <div className="absolute bottom-0 inset-x-0 p-5 z-20 flex flex-col gap-2">
        <StarRow count={t.stars} />
        <p className="text-white text-[13px] font-light leading-snug line-clamp-2 opacity-90">
          "{t.body}"
        </p>
        <div className="flex items-center justify-between mt-1">
          <div>
            <p className="text-white text-xs font-semibold">{t.name}</p>
            <p className="text-white/50 text-[10px]">{t.location}</p>
          </div>
          <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[10px] font-medium">
            <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor">
              <path d="M4 0a4 4 0 100 8A4 4 0 004 0zm1.7 3.2L3.8 5.1a.4.4 0 01-.6 0L2.3 4.2a.4.4 0 01.6-.5l.6.7 1.6-1.7a.4.4 0 01.6.5z" />
            </svg>
            Verified Buyer
          </span>
        </div>
      </div>
    </>
  )
}

function CarouselCard({ t }) {
  const videoRef = useRef(null)
  const [paused, setPaused] = useState(false)

  const toggle = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      v.play().catch(() => {})
      setPaused(false)
    } else {
      v.pause()
      setPaused(true)
    }
  }

  const cardClass =
    "relative shrink-0 w-[260px] sm:w-[280px] rounded-3xl overflow-hidden bg-night-950 shadow-xl shadow-night-950/20 group"

  /* ── PHOTO CARD ── */
  if (t.type === "photo") {
    return (
      <div className={cardClass} style={{ scrollSnapAlign: "start" }}>
        <div className="relative w-full" style={{ paddingBottom: "177.78%" }}>
          <img
            src={t.src}
            alt={"Review by " + t.name}
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
            decoding="async"
          />

          {/* Quote pill */}
          <div className="absolute top-4 left-4 right-4 z-20">
            <span className="inline-block px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-sm text-white text-xs font-semibold leading-tight">
              "{t.quote}"
            </span>
          </div>

          <BottomOverlay t={t} />
        </div>
      </div>
    )
  }

  /* ── VIDEO CARD ── */
  return (
    <div
      className={cardClass + " cursor-pointer"}
      style={{ scrollSnapAlign: "start" }}
      onClick={toggle}
    >
      <div className="relative w-full" style={{ paddingBottom: "177.78%" }}>
        <video
          ref={videoRef}
          src={t.src}
          autoPlay
          muted
          loop
          playsInline
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Quote pill */}
        <div className="absolute top-4 left-4 right-4 z-20">
          <span className="inline-block px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-sm text-white text-xs font-semibold leading-tight">
            "{t.quote}"
          </span>
        </div>

        {/* Play/pause button — visible when paused, fades on hover when playing */}
        <div
          className={
            "absolute inset-0 flex items-center justify-center z-10 transition-opacity duration-200 " +
            (paused ? "opacity-100" : "opacity-0 group-hover:opacity-100")
          }
        >
          <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30 shadow-lg">
            {paused ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="white" style={{ marginLeft: "2px" }}>
                <path d="M6 4l12 6-12 6V4z" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="white">
                <rect x="5" y="4" width="3.5" height="12" rx="1" />
                <rect x="11.5" y="4" width="3.5" height="12" rx="1" />
              </svg>
            )}
          </div>
        </div>

        <BottomOverlay t={t} />
      </div>
    </div>
  )
}

export default function VideoSocialProof() {
  const scrollRef = useRef(null)

  const scroll = (dir) => {
    const el = scrollRef.current
    if (!el) return
    el.scrollBy({ left: dir * 300, behavior: "smooth" })
  }

  return (
    <section className="py-24 bg-night-950 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="section-padding mb-10 flex items-end justify-between gap-6 flex-wrap">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="16" height="16" viewBox="0 0 12 12" fill="#f59e0b">
                    <path d="M6 1l1.3 2.6L10 4l-2 1.9.5 2.6L6 7.2 3.5 8.5 4 5.9 2 4l2.7-.4L6 1z" />
                  </svg>
                ))}
              </div>
              <span className="text-white/60 text-sm font-light">4.9 / 5 — from 2,847 verified buyers</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tightest text-white leading-tight">
              Real people.
              <br />
              <span className="text-aerys-400">Real results.</span>
            </h2>
          </div>

          {/* Desktop nav arrows */}
          <div className="hidden md:flex gap-3">
            <button
              onClick={() => scroll(-1)}
              className="w-10 h-10 rounded-full border border-white/15 bg-white/5 text-white/60 hover:bg-white/10 hover:text-white transition-all duration-200 flex items-center justify-center"
              aria-label="Scroll left"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M10 4L6 8l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              onClick={() => scroll(1)}
              className="w-10 h-10 rounded-full border border-white/15 bg-white/5 text-white/60 hover:bg-white/10 hover:text-white transition-all duration-200 flex items-center justify-center"
              aria-label="Scroll right"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-4 section-padding"
          style={{
            scrollSnapType: "x mandatory",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {testimonials.map((t) => (
            <CarouselCard key={t.id} t={t} />
          ))}
          <div className="shrink-0 w-6" />
        </div>

        {/* Mobile hint */}
        <p className="text-center text-white/30 text-xs mt-6 md:hidden">
          Swipe to see more →
        </p>

      </div>
    </section>
  )
}
