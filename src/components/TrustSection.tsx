const logos = [
  {
    alt: "Feeld",
    src: "https://adapty.io/assets/uploads/2024/01/logo-feeld-gray.svg",
  },
  {
    alt: "Bumble",
    src: "https://adapty.io/assets/uploads/2024/01/logo-bumble-gray.svg",
  },
  {
    alt: "Weewoo",
    src: "https://adapty.io/assets/uploads/2025/02/weewoo.svg",
  },
  {
    alt: "AppNation",
    src: "https://adapty.io/assets/uploads/2025/02/AppNation.webp",
  },
  {
    alt: "Almus",
    src: "https://adapty.io/assets/uploads/2025/02/almus.svg",
  },
  {
    alt: "Impala Studios",
    src: "https://adapty.io/assets/uploads/2024/01/logo-text-impala-studios-gray.svg",
  },
  {
    alt: "HUBX",
    src: "https://adapty.io/assets/uploads/2024/01/logo-hubx-gray.svg",
  },
];

export default function TrustSection() {
  return (
    <section className="border-t border-gray-100 section-gray py-16">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-12 text-center text-2xl font-semibold text-gray-900 md:text-3xl">
          Trusted by 15,000+ apps and the world's largest app publishers
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
          {logos.map((logo) => (
            <div
              key={logo.alt}
              className="flex items-center justify-center opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0"
            >
              <img
                src={logo.src}
                alt={logo.alt}
                className="h-8 max-w-35 object-contain md:h-10"
                loading="lazy"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
