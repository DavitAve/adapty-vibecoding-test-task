export default function InfoSectionSubscriptionAnalytics() {
  return (
    <div className="py-12">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        {/* CONTENT */}
        <div>
          <h3 className="mb-4 text-2xl font-semibold text-gray-900">
            Know your subscription numbers at any moment
          </h3>

          <p className="mb-6 text-lg text-gray-600">
            Measure your in-app economy from trials to refunds with a
            ready-to-go, real-time subscription BI.
          </p>

          <a
            href="https://adapty.io/ltv-analytics/"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-900 hover:underline"
          >
            See subscription BI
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
                src="https://adapty.io/assets/uploads/2023/12/app_icon_Moonly.svg"
                alt="Moonly"
                className="h-10 w-10 rounded-lg object-cover"
              />
              <div>
                <div className="text-sm font-semibold text-gray-900">
                  Moonly
                </div>
                <div className="text-sm text-gray-500">Moon calendar app</div>
              </div>
            </div>

            {/* Message */}
            <p className="mb-6 text-gray-700">
              “Adapty's analytics provides invaluable insights into our app's
              performance. With detailed real-time metrics like revenue, ARPU,
              and churn rate, we make informed decisions to optimize our
              monetization strategy.”
            </p>

            {/* Author */}
            <div className="flex items-center gap-4">
              <img
                src="https://adapty.io/assets/uploads/2024/02/Nikolay.png"
                alt="Nikolay Chebotarev"
                className="h-12 w-12 rounded-full object-cover"
              />

              <div>
                <div className="text-sm font-semibold text-gray-900">
                  Nikolay Chebotarev
                </div>
                <div className="text-sm text-gray-500">
                  Head of UA at Moonly.app
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MEDIA */}
        <div>
          <img
            src="https://adapty.io/assets/uploads/2024/01/app-monetization-strategies@2x.webp"
            alt="App Monetization Strategies"
            className="w-full rounded-2xl"
          />
        </div>
      </div>
    </div>
  );
}
