export default function InfoSectionWebFunnels() {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 py-12">
      {/* CONTENT */}
      <div>
        <h3 className="mb-4 text-2xl font-semibold text-gray-900">
          Boost app revenue fast with web funnels
        </h3>

        <p className="mb-6 text-lg text-gray-600">
          Build and launch web-to-app funnels, integrate payments, optimize with
          A/B testing and scale globally — all in one platform, no coding
          needed.
        </p>

        <a
          href="https://funnelfox.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-900 hover:underline"
        >
          Explore FunnelFox
          <svg width="13" height="12" viewBox="0 0 13 12" fill="none">
            <path
              d="M6.88104 11.9205L5.71058 10.7614L9.21626 7.25568H0.699219V5.5625H9.21626L5.71058 2.0625L6.88104 0.897727L12.3924 6.40909L6.88104 11.9205Z"
              fill="currentColor"
            />
          </svg>
        </a>
      </div>

      {/* MEDIA */}
      <div>
        <img
          src="https://adapty.io/assets/uploads/2025/04/funnelfox-feature@2x-768x631.webp"
          alt="FunnelFox"
          className="w-full rounded-2xl"
        />
      </div>
    </div>
  );
}
