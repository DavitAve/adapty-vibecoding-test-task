const options = [
  {
    name: "Airbridge",
    src: "https://adapty.io/assets/uploads/2024/02/logo-airbridge.svg",
  },
  {
    name: "Adjust",
    src: "https://adapty.io/assets/uploads/2024/02/logo-adjust.svg",
  },
  {
    name: "Amplitude",
    src: "https://adapty.io/assets/uploads/2024/02/logo-amplitude.svg",
  },
  {
    name: "AppFlyer",
    src: "https://adapty.io/assets/uploads/2024/02/logo-appsflyer.svg",
  },
  {
    name: "Braze",
    src: "https://adapty.io/assets/uploads/2024/02/logo-braze.svg",
  },
  {
    name: "Firebase",
    src: "https://adapty.io/assets/uploads/2024/02/logo-firebase-and-ga.svg",
  },
  {
    name: "Mixpanel",
    src: "https://adapty.io/assets/uploads/2024/02/logo-mixpanel.svg",
  },
  {
    name: "OneSignal",
    src: "https://adapty.io/assets/uploads/2024/02/logo-onesignal.svg",
  },
  {
    name: "Stripe",
    src: "https://adapty.io/assets/uploads/2024/04/icon-stripe-logo.svg",
  },
  {
    name: "Singular",
    src: "https://adapty.io/assets/uploads/2025/04/singular-logo-block.svg",
  },
  {
    name: "Tenjin",
    src: "https://adapty.io/assets/uploads/2025/02/tenjin_logo_color.svg",
  },
  {
    name: "PostHog",
    src: "https://adapty.io/assets/uploads/2025/02/posthog-logo-colorfull.svg",
  },
];

export default function InfoSectionIntegrations() {
  return (
    <div className="py-12">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        {/* MEDIA */}
        <div className="rounded-2xl bg-[rgb(74,163,181)] p-6 text-white">
          <div className="mb-4 text-sm font-medium opacity-80">
            In-app-purchase events
          </div>

          <div className="mb-6 flex items-center justify-center">
            <img
              src="https://adapty.io/assets/uploads/2023/12/adapty-logo-white.svg"
              alt="Adapty"
              className="h-8"
            />
          </div>

          <div className="grid grid-cols-3 gap-4 sm:grid-cols-4">
            {options.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-center rounded-lg bg-white p-3"
              >
                <img
                  src={item.src}
                  alt={item.name}
                  className="h-6 object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* CONTENT */}
        <div>
          <h3 className="mb-4 text-2xl font-semibold text-gray-900">
            Sync purchase data with other services
          </h3>

          <p className="mb-6 text-lg text-gray-600">
            Forward subscription events to analytics and attribution services
            without coding.
          </p>

          <a
            href="https://adapty.io/integrations/"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-900 hover:underline"
          >
            Explore integrations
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

            <div className="mb-4">
              <img
                src="https://adapty.io/assets/uploads/2023/12/logo-bickster.png"
                alt="Bickster"
                className="h-8"
              />
            </div>

            <p className="mb-6 text-gray-700">
              “They have a great external API that makes it easy to pass related
              events to other analytics tools such as Amplitude and Mixpanel.”
            </p>

            <div className="flex items-center gap-4">
              <img
                src="https://adapty.io/assets/uploads/2024/01/avatar-chris-bick.webp"
                alt="Chris Bick"
                className="h-12 w-12 rounded-full object-cover"
              />

              <div>
                <div className="text-sm font-semibold text-gray-900">
                  Chris Bick
                </div>
                <div className="text-sm text-gray-500">Founder and CEO</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
