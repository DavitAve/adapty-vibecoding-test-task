type Card = {
  title: string;
  href: string;
  image: string;
  features: string[];
};

const cards: Card[] = [
  {
    title: "For developers",
    href: "https://adapty.io/for-developers/",
    image:
      "https://adapty.io/assets/uploads/2025/02/img-card-cover-sdk-install@2x.webp",
    features: [
      "Subscriptions SDK",
      "Refund Saver",
      "Remote config",
      "Fallback paywalls",
    ],
  },
  {
    title: "For app owners",
    href: "https://adapty.io/for-app-owners/",
    image:
      "https://adapty.io/assets/uploads/2025/02/img-card-cover-charts@2x.webp",
    features: [
      "Revenue analytics",
      "LTV analytics",
      "AI LTV and revenue predictions",
    ],
  },
  {
    title: "For marketers",
    href: "https://adapty.io/for-marketers/",
    image:
      "https://adapty.io/assets/uploads/2025/02/img-card-cover-paywalls@2x.webp",
    features: ["A/B testing", "No-code Builder", "Localizations", "Targeting"],
  },
];

export default function HelpSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Title */}
        <h2 className="mb-14 text-center text-3xl font-semibold text-gray-900 md:text-4xl">
          Help your team run the mobile subscription business.
          <br className="hidden md:block" />
          Faster and cheaper.
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {cards.map((card) => (
            <a
              key={card.title}
              href={card.href}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white transition hover:border-gray-300 hover:shadow-xl"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="flex items-center justify-between px-6 pt-6">
                <span className="text-sm font-semibold text-gray-900">
                  {card.title}
                </span>

                <svg
                  className="h-4 w-4 text-pink-500 transition-transform group-hover:translate-x-1"
                  viewBox="0 0 8 12"
                  fill="none"
                >
                  <path
                    d="M1.54 11.74L0.12 10.34L4.24 6.21L0.15 2.11L1.54 0.72L7.05 6.23L1.54 11.74Z"
                    fill="currentColor"
                  />
                </svg>
              </div>

              <div className="flex flex-col gap-2 px-6 pb-8 pt-4 text-sm text-gray-600">
                {card.features.map((feature) => (
                  <span key={feature}>{feature}</span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
