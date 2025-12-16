import { useState } from "react";

const tabs = [
  {
    label: "Swift",
    code: `import Adapty

do {
  try await Adapty.activate("PUBLIC_SDK_KEY")

  // Make a purchase, Adapty handles the rest
  let purchaseResult = try await Adapty.makePurchase(product)
  // successful purchase
} catch {
  // handle the error
}`,
    github: "https://github.com/adaptyteam/AdaptySDK-iOS",
  },
  {
    label: "Kotlin",
    code: `Adapty.activate(this, AdaptyConfig.Builder("YOUR_APP_KEY").build())

// Make a purchase, Adapty handles the rest
Adapty.makePurchase(activity, product) { result ->
  when (result) {
    is AdaptyResult.Success -> {
      // successful purchase
    }
    is AdaptyResult.Error -> {
      // handle the error
    }
  }
}`,
    github: "https://github.com/adaptyteam/AdaptySDK-Android",
  },
  {
    label: "React Native",
    code: `import { adapty } from 'react-native-adapty';

await adapty.activate('YOUR_APP_KEY');

// Make a purchase
const profile = await adapty.makePurchase(product);`,
    github: "https://github.com/adaptyteam/AdaptySDK-React-Native",
  },
];

export default function CodeSection() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="bg-black py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        {/* Title */}
        <h2 className="mb-12 text-center text-3xl font-semibold md:text-4xl">
          Integrate in-app purchases with a few lines of code
        </h2>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left */}
          <div>
            <p className="mb-6 text-lg text-gray-300">
              Integrate IAPs within a few hours without server coding. Adapty
              handles the correct subscription state, from free trials to
              refunds, in a developer-friendly SDK.
            </p>

            <a
              href="https://adapty.io/sdk/"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3 text-sm font-medium hover:bg-white hover:text-black transition"
            >
              Make subscriptions easy →
            </a>

            {/* Quote */}
            <div className="mt-10 rounded-xl bg-white/5 p-6">
              <p className="mb-4 text-gray-200">
                “Adapty SDK made integrating in-app purchases a walk in the
                park. With just a few lines of code, I was able to implement
                subscriptions seamlessly.”
              </p>
              <div className="text-sm text-gray-400">
                Magnús Ólafsson · CTO at Smitten
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="rounded-2xl bg-[#1f1f1f] p-6">
            {/* Tabs */}
            <div className="mb-4 flex gap-4 border-b border-white/10">
              {tabs.map((tab, index) => (
                <button
                  key={tab.label}
                  onClick={() => setActiveTab(index)}
                  className={`pb-2 text-sm font-medium transition ${
                    activeTab === index
                      ? "border-b-2 border-white text-white"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Code */}
            <pre className="overflow-x-auto rounded-lg bg-[#212121] p-4 text-sm text-gray-100">
              <code>{tabs[activeTab].code}</code>
            </pre>

            {/* Footer */}
            <div className="mt-4 flex items-center justify-between text-sm text-gray-400">
              <span>100% Open Source</span>
              <a
                href={tabs[activeTab].github}
                target="_blank"
                className="text-white hover:underline"
              >
                Go to GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
