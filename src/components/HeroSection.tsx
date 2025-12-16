export default function HeroSection() {
  return (
    <section className="relative overflow-hidden section-gray">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:grid lg:grid-cols-2 lg:gap-16 lg:py-28">
        {/* LEFT */}
        <div className="flex flex-col justify-center">
          {/* Promo banner */}
          <a
            href="https://adapty.io/ebooks/100k-app-playbook/"
            target="_blank"
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-100 transition"
          >
            <span className="rounded-full bg-black px-2 py-0.5 text-xs text-white">
              Ebook
            </span>
            <span>$100K playbook | download</span>
            <svg width="8" height="12" viewBox="0 0 8 12" fill="none">
              <path
                d="M1.54 11.74L0.12 10.34L4.24 6.21L0.15 2.11L1.54 0.72L7.05 6.23L1.54 11.74Z"
                fill="currentColor"
              />
            </svg>
          </a>

          {/* Title */}
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Revenue management for{" "}
            <span className="bg-linear-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
              in-app purchases
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mb-10 max-w-xl text-lg text-gray-600">
            Save months on integrating subscriptions and double your app revenue
            with paywall management.
          </p>

          {/* Actions */}
          <div className="flex flex-col gap-4 sm:flex-row">
            <form className="flex w-full max-w-md overflow-hidden rounded-xl border border-gray-300">
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 px-4 py-3 text-sm outline-none"
              />
              <button
                type="submit"
                className="bg-black px-6 text-sm font-semibold text-white hover:bg-gray-900 transition"
              >
                Start for free
              </button>
            </form>

            <a
              href="https://adapty.io/schedule-demo/"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 px-6 py-3 text-sm font-medium text-gray-900 hover:bg-gray-100 transition"
            >
              Book a demo
              <svg width="8" height="12" viewBox="0 0 8 12" fill="none">
                <path
                  d="M1.54 11.74L0.12 10.34L4.24 6.21L0.15 2.11L1.54 0.72L7.05 6.23L1.54 11.74Z"
                  fill="currentColor"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative mt-16 lg:mt-0">
          <img
            src="https://adapty.io/assets/uploads/2025/02/adapty-paywall-demo-preview@2x.webp"
            alt="Adapty Paywall Demo"
            className="relative z-10 mx-auto w-72 rounded-2xl shadow-xl"
          />
          <img
            src="https://adapty.io/assets/uploads/2025/02/adapty-overview@2x.webp"
            alt="Adapty Overview"
            className="absolute right-0 top-1/2 hidden w-150 -translate-y-1/2 rounded-2xl shadow-2xl lg:block"
          />
        </div>
      </div>
    </section>
  );
}
