export default function Footer() {
  return (
    <footer className="bg-white border-t border-night-100">
      <div className="max-w-7xl mx-auto section-padding py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">

          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="text-xl font-semibold tracking-[-0.03em] text-night-900">
              AERYS<span className="text-aerys-500 align-super text-xs">™</span>
            </a>
            <p className="mt-4 text-night-500 text-sm font-light leading-relaxed max-w-sm">
              Science-backed transdermal patches for oxygen optimization and deep sleep.
              Manufactured in the USA in an FDA-registered, cGMP-certified facility.
            </p>
            <div className="flex gap-3 mt-6">
              {['Instagram', 'Twitter', 'YouTube'].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-xs text-night-400 hover:text-night-700 transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-night-400 mb-4">Products</h4>
            <ul className="flex flex-col gap-2.5">
              {['OxyPatch', 'SleepPatch', 'Full Stack Bundle', 'Subscriptions', 'Wholesale'].map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-night-600 hover:text-night-900 transition-colors font-light">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-night-400 mb-4">Company</h4>
            <ul className="flex flex-col gap-2.5">
              {['About AERYS', 'Research', 'Careers', 'Press', 'Contact'].map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-night-600 hover:text-night-900 transition-colors font-light">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-night-100 pt-8 flex flex-col sm:flex-row justify-between gap-4">
          <p className="text-xs text-night-400 font-light">
            © {new Date().getFullYear()} AERYS Inc. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Use', 'Cookie Settings'].map((l) => (
              <a key={l} href="#" className="text-xs text-night-400 hover:text-night-600 transition-colors">{l}</a>
            ))}
          </div>
        </div>

        <p className="mt-6 text-[10px] text-night-300 font-light leading-relaxed max-w-3xl">
          * These statements have not been evaluated by the Food and Drug Administration. AERYS™ products are not intended to diagnose, treat, cure, or prevent any disease. Individual results may vary. Clinical trial data is from third-party studies and may not reflect typical consumer results.
        </p>
      </div>
    </footer>
  )
}
