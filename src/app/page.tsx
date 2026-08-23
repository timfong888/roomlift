import Link from "next/link";

const SCREENS = [
  { num: "01", title: "Welcome / Onboarding", slug: "welcome-onboarding" },
  { num: "02", title: "Home Dashboard", slug: "home-dashboard" },
  { num: "03", title: "Room Capture", slug: "room-capture" },
  { num: "04", title: "Voice Goals", slug: "voice-goals" },
  { num: "05", title: "AI Processing", slug: "processing" },
  { num: "06", title: "Design Results", slug: "design-results" },
  { num: "07", title: "Product Recommendations", slug: "product-recommendations" },
  { num: "08", title: "Refine & Feedback", slug: "refine-feedback" },
  { num: "09", title: "Option Selection", slug: "option-selection" },
  { num: "10", title: "Accept & Done", slug: "accept-done", implemented: true },
  { num: "11", title: "Share / Reveal Card", slug: "share-reveal-card" },
  { num: "12", title: "Pricing / Room Packs", slug: "pricing-room-packs" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-5">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl font-bold text-gray-900">Roomlift</h1>
          <p className="text-gray-500 text-sm mt-1">
            Transform your space. No designer needed.
          </p>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-1">
            MVP Screen Flow
          </h2>
          <p className="text-sm text-gray-500">
            12 screens covering the full user journey. Click any screen to view
            the mockup.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {SCREENS.map((screen) => (
            <Link
              key={screen.slug}
              href={
                screen.implemented
                  ? `/accept-done`
                  : `/screens/${screen.slug}`
              }
              className="bg-white rounded-xl border border-gray-200 p-4 hover:border-blue-400 hover:shadow-md transition-all group"
            >
              <div className="text-xs font-mono text-gray-400 mb-1">
                {screen.num}
              </div>
              <div className="text-sm font-medium text-gray-800 group-hover:text-blue-600 leading-snug">
                {screen.title}
              </div>
              {screen.implemented && (
                <span className="inline-block mt-2 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                  Interactive
                </span>
              )}
            </Link>
          ))}
        </div>

        <div className="mt-10 border-t border-gray-200 pt-8">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">
            Storyboard Flow
          </h3>
          <Link
            href="/screens/storyboard"
            className="inline-flex items-center gap-2 text-sm text-blue-600 hover:underline"
          >
            View full screen flow diagram →
          </Link>
        </div>
      </div>
    </main>
  );
}
