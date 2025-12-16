export default function InfoSectionRefundSaver() {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 py-12">
      {/* MEDIA */}
      <div>
        <img
          src="https://adapty.io/assets/uploads/2025/05/refund-rate@2x-768x576.webp"
          alt="Refund Rate"
          className="w-full rounded-2xl"
        />
      </div>

      {/* CONTENT */}
      <div>
        <h3 className="mb-4 text-2xl font-semibold text-gray-900">
          Cut refund rate by 40%
        </h3>

        <p className="mb-6 text-lg text-gray-600">
          Stop losing revenue on refunds – Adapty automatically shares user
          activity data with Apple for refund requests and reduces it.
        </p>

        <a
          href="https://adapty.io/refund-saver/"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-900 hover:underline"
        >
          Set up Refund Saver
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
              src="https://adapty.io/assets/uploads/2024/12/app-icon-fotorama-original.webp"
              alt="Fotorama"
              className="h-10 w-10 rounded-lg object-cover"
            />
            <div>
              <div className="text-sm font-semibold text-gray-900">
                Fotorama
              </div>
              <div className="text-sm text-gray-500">Photo and video</div>
            </div>
          </div>

          {/* Message */}
          <p className="mb-6 text-gray-700">
            “I never thought that doing something about refunds could make such
            a difference. We just flipped the switch, set it up, and suddenly,
            it felt like we stopped letting money slip away.”
          </p>

          {/* Author */}
          <div className="flex items-center gap-4">
            <img
              src="https://adapty.io/assets/uploads/2024/12/avatar-berk-cagatay-gray@3x.webp"
              alt="Berk Çağatay Albayrak"
              className="h-12 w-12 rounded-full object-cover"
            />

            <div>
              <div className="text-sm font-semibold text-gray-900">
                Berk Çağatay Albayrak
              </div>
              <div className="text-sm text-gray-500">Sr. Product Manager</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
