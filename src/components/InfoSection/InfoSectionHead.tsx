const InfoSectionHead = () => {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 pb-12">
      {/* CONTENT */}
      <div>
        <h3 className="mb-4 text-2xl font-semibold text-gray-900">
          Increase subscription revenue without app releases
        </h3>

        <p className="mb-6 text-lg text-gray-600">
          Manage, target, localize and personalize paywalls without leaving your
          browser.
        </p>

        <a
          href="https://adapty.io/paywall-ab-testing/"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-900 hover:underline"
        >
          Increase app revenue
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

          <img
            src="https://adapty.io/assets/uploads/2024/03/logo-smartist-black@2x.png"
            alt="Smartist"
            className="mb-4 h-8 w-auto"
          />

          <p className="mb-6 text-gray-700">
            “Whether it's A/B testing paywalls, predicting LTV, or analyzing
            subscription metrics, Adapty is the ultimate toolkit for app
            success.”
          </p>

          <div className="flex items-center gap-4">
            <img
              src="https://adapty.io/assets/uploads/2024/02/Ilgar-Tali-Smartist@2x.webp"
              alt="Ilgar Tali"
              className="h-12 w-12 rounded-full object-cover"
            />

            <div>
              <div className="text-sm font-semibold text-gray-900">
                Ilgar Tali
              </div>
              <div className="text-sm text-gray-500">
                Founder & Chief Vision Officer
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[rgb(39,97,80)] rounded-2xl">
        <img
          src="https://adapty.io/assets/uploads/2025/05/paywall-ab-testing@2x.webp"
          alt="Paywall A/B testing"
          className="w-full rounded-2xl"
        />
      </div>
    </div>
  );
};

export default InfoSectionHead;
