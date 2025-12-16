import React from "react";

type SDKItem = {
  label: string;
  href: string;
  icon: string;
  aria: string;
  desktopTitle?: string;
  mobileTitle?: string;
};

const sdks: SDKItem[] = [
  {
    label: "Swift SDK",
    aria: "Swift SDK",
    href: "https://adapty.io/sdk/ios/",
    icon: "https://adapty.io/assets/uploads/2024/01/icon-swift-64x64-1.svg",
  },
  {
    label: "Kotlin SDK",
    aria: "Kotlin SDK",
    href: "https://adapty.io/sdk/android/",
    icon: "https://adapty.io/assets/uploads/2024/01/icon-kotlin-64x64-1.svg",
  },
  {
    label: "React Native SDK",
    aria: "React Native SDK",
    href: "https://adapty.io/sdk/react-native/",
    icon: "https://adapty.io/assets/uploads/2024/01/icon-react-native-64x64-1.svg",
  },
  {
    label: "Unity SDK",
    aria: "Unity SDK",
    href: "https://adapty.io/sdk/unity/",
    icon: "https://adapty.io/assets/uploads/2024/01/icon-unity-white-64x64-1.svg",
  },
  {
    label: "Flutter SDK",
    aria: "Flutter SDK",
    href: "https://adapty.io/sdk/flutter/",
    icon: "https://adapty.io/assets/uploads/2024/01/icon-flutter-64x64-1.svg",
  },
  {
    label: "Capacitor SDK",
    aria: "Capacitor SDK",
    href: "https://adapty.io/sdk/capacitor/",
    icon: "https://adapty.io/assets/uploads/2025/10/capacitor-logo.svg",
  },
  {
    label: "Kotlin Multiplatform",
    aria: "Kotlin Multiplatform (KMP) SDK",
    href: "https://adapty.io/sdk/kmp/",
    icon: "https://adapty.io/assets/uploads/2025/10/kmp-logo.svg",
    desktopTitle: "Kotlin Multiplatform",
    mobileTitle: "KMP SDK",
  },
  {
    label: "FlutterFlow",
    aria: "FlutterFlow",
    href: "https://adapty.io/sdk/flutterflow/",
    icon: "https://adapty.io/assets/uploads/2024/09/icon-flutterflow-64x64-1.svg",
  },
  {
    label: "Web API",
    aria: "Web API",
    href: "https://adapty.io/sdk/web/",
    icon: "https://adapty.io/assets/uploads/2024/01/icon-web-64x64-1.svg",
  },
  {
    label: "Stripe",
    aria: "Stripe Integrations",
    href: "https://adapty.io/integrations/stripe/",
    icon: "https://adapty.io/assets/uploads/2024/02/icon-stripe-64x64-1.svg",
  },
];

export default function SDKSection() {
  return (
    <section className="bg-black py-16">
      <div className="mx-auto max-w-7xl px-6">
        {/* Title */}
        <h2 className="mb-10 text-center text-3xl font-semibold text-white md:text-4xl">
          Get the SDK for your platform
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {sdks.map((sdk) => (
            <a
              key={sdk.label}
              href={sdk.href}
              aria-label={sdk.aria}
              className="group flex flex-col items-center justify-center gap-4 rounded-2xl border border-white/10 bg-[#111] px-4 py-6 transition hover:border-violet-400 hover:bg-[#151515]"
            >
              {/* Icon */}
              <img
                src={sdk.icon}
                alt={sdk.label}
                aria-hidden
                className="h-12 w-12 object-contain"
                loading="eager"
              />

              {/* Label */}
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-medium text-white text-center">
                  {sdk.desktopTitle ? (
                    <>
                      <span className="hidden md:inline">
                        {sdk.desktopTitle}
                      </span>
                      <span className="md:hidden">{sdk.mobileTitle}</span>
                    </>
                  ) : (
                    sdk.label
                  )}
                </h3>

                <img
                  src="https://adapty.io/assets/uploads/2024/08/arrow-right-small-violet-400__16x16-size.svg"
                  alt=""
                  className="h-4 w-4 opacity-0 transition group-hover:opacity-100"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
