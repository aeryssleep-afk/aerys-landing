const reviews = [
  {
    id: 1,
    image: "/images/product-woman.png",
    avatar: "/images/review-human-1.jpg",
    name: "Jessica W.",
    location: "Austin, TX",
    stars: 5,
    quote: "Zero skin irritation after 60 nights. This is the only tape I trust.",
    verified: true,
  },
  {
    id: 2,
    image: "/images/review-2.jpg",
    avatar: "/images/review-2.jpg",
    name: "Robert D.",
    location: "Portland, OR",
    stars: 5,
    quote: "My partner can finally sleep. No more snoring, no more residue nightmares.",
    verified: true,
  },
  {
    id: 3,
    image: "/images/review-3.webp",
    avatar: "/images/review-3.webp",
    name: "Ashley K.",
    location: "Denver, CO",
    stars: 5,
    quote: "The only tape I've ever used without a single reaction.",
    body: "Finally found a mouth tape that actually works! AERYS stays put all night but peels off gently in the morning. Best sleep in years!",
    verified: true,
  },
]

function Stars({ count = 5 }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(count)].map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 12 12" fill="#f59e0b">
          <path d="M6 1l1.3 2.6L10 4l-2 1.9.5 2.6L6 7.2 3.5 8.5 4 5.9 2 4l2.7-.4L6 1z" />
        </svg>
      ))}
    </div>
  )
}

export default function VisualReviews() {
  return (
    <section className="py-24 bg-night-50/60">
      <div className="max-w-7xl mx-auto section-padding">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="tag-pill mb-4 inline-flex mx-auto">Verified Customer Photos</span>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tightest text-night-950 leading-tight">
            They sent us photos.
            <br />
            <span className="gradient-text">Results speak louder.</span>
          </h2>
        </div>

        {/* Review cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div
              key={r.id}
              className="bg-white rounded-3xl border border-night-100 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-night-950/8 transition-all duration-300 flex flex-col"
            >
              {/* Large review photo */}
              <div className="relative w-full bg-night-100" style={{ aspectRatio: "4/3" }}>
                <img
                  src={r.image}
                  alt={"Review photo by " + r.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                {r.verified && (
                  <span className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/90 text-white text-[10px] font-semibold shadow">
                    <svg width="9" height="9" viewBox="0 0 9 9" fill="currentColor">
                      <path d="M4.5 0a4.5 4.5 0 100 9 4.5 4.5 0 000-9zm2 3.6L4.2 6.3a.4.4 0 01-.6 0L2.5 5.1a.4.4 0 01.5-.6l.9 1 2-2.5a.4.4 0 01.6.6z" />
                    </svg>
                    Verified
                  </span>
                )}
              </div>

              {/* Card content */}
              <div className="p-6 flex flex-col gap-3 flex-1">
                <Stars count={r.stars} />

                <p className="text-night-700 text-sm font-light leading-relaxed flex-1">
                  "{r.body != null ? r.body : r.quote}"
                </p>

                {r.body != null && (
                  <p className="text-night-900 text-xs font-semibold tracking-wide">
                    "{r.quote}"
                  </p>
                )}

                {/* Avatar + name row */}
                <div className="flex items-center gap-2 pt-2 border-t border-night-100 mt-auto">
                  <img
                    src={r.avatar}
                    alt={r.name}
                    className="rounded-full shrink-0 object-cover"
                    style={{ width: 28, height: 28, aspectRatio: "1/1", objectFit: "cover" }}
                    loading="lazy"
                    decoding="async"
                  />
                  <div>
                    <p className="text-night-800 text-xs font-semibold leading-none">{r.name}</p>
                    <p className="text-night-400 text-[10px] mt-0.5">{r.location}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust line */}
        <div className="mt-10 flex items-center justify-center gap-3">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <svg key={i} width="16" height="16" viewBox="0 0 12 12" fill="#f59e0b">
                <path d="M6 1l1.3 2.6L10 4l-2 1.9.5 2.6L6 7.2 3.5 8.5 4 5.9 2 4l2.7-.4L6 1z" />
              </svg>
            ))}
          </div>
          <p className="text-night-500 text-sm font-light">
            <span className="text-night-900 font-semibold">4.9 / 5</span> from 2,847 verified buyers
          </p>
        </div>

      </div>
    </section>
  )
}
