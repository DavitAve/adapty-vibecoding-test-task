export default function InfoSectionNoCodePaywallBuilder() {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 py-12">
      {/* MEDIA */}
      <div>
        <img
          src="https://adapty.io/assets/uploads/2024/01/no-code-paywall-builder@2x.webp"
          alt="No Code Paywall Builder"
          className="w-full rounded-2xl"
        />
      </div>

      {/* CONTENT */}
      <div>
        <h3 className="mb-4 text-2xl font-semibold text-gray-900">
          No-code paywall builder
        </h3>

        <p className="mb-6 text-lg text-gray-600">
          Build beautiful native paywalls for iOS, Android, Flutter, and React
          Native without a dev team.
        </p>

        <a
          href="https://adapty.io/paywall-builder/"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-900 hover:underline"
        >
          Create paywalls within minutes
          <svg width="13" height="12" viewBox="0 0 13 12" fill="none">
            <path
              d="M6.88104 11.9205L5.71058 10.7614L9.21626 7.25568H0.699219V5.5625H9.21626L5.71058 2.0625L6.88104 0.897727L12.3924 6.40909L6.88104 11.9205Z"
              fill="currentColor"
            />
          </svg>
        </a>

        {/* Divider */}
        <div className="my-8 h-px w-full bg-gray-200" />

        {/* Quote */}
        <div>
          <img
            src="https://adapty.io/assets/uploads/2024/08/quotes-white.svg"
            alt=""
            className="mb-4 h-6 w-6"
          />

          {/* App */}
          <div className="mb-4 flex items-center gap-3">
            <img
              src="https://adapty.io/assets/uploads/2024/02/app-icon-cat.png"
              alt="Moodworks Inc"
              className="h-10 w-10 rounded-lg object-cover"
            />
            <div>
              <div className="text-sm font-semibold text-gray-900">
                Moodworks Inc
              </div>
              <div className="text-sm text-gray-500">Mental health apps</div>
            </div>
          </div>

          {/* Message */}
          <p className="mb-6 text-gray-700">
            “Adapty’s Paywall Builder and A/B testing tools paired together are
            a game changer for anyone trying to do high-velocity testing and
            find quick wins.”
          </p>

          {/* Author */}
          <div className="flex items-center gap-4">
            <img
              src="https://adapty.io/assets/uploads/2024/02/Mike-McSweeney-Moodworks-inc@2x.webp"
              alt="Mike McSweeney"
              className="h-12 w-12 rounded-full object-cover"
            />

            <div>
              <div className="text-sm font-semibold text-gray-900">
                Mike McSweeney
              </div>
              <div className="text-sm text-gray-500">Chief Product Officer</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
