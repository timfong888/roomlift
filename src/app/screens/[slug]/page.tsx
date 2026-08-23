import Link from "next/link";
import { notFound } from "next/navigation";

const SCREEN_MAP: Record<string, { num: string; title: string; svgFile: string }> = {
  "welcome-onboarding":        { num: "01", title: "Welcome / Onboarding",          svgFile: "01-welcome-onboarding.svg" },
  "home-dashboard":            { num: "02", title: "Home Dashboard",                 svgFile: "02-home-dashboard.svg" },
  "room-capture":              { num: "03", title: "Room Capture",                   svgFile: "03-room-capture.svg" },
  "voice-goals":               { num: "04", title: "Voice Goals",                    svgFile: "04-voice-goals.svg" },
  "processing":                { num: "05", title: "AI Processing",                  svgFile: "05-processing.svg" },
  "design-results":            { num: "06", title: "Design Results (Before/After)", svgFile: "06-design-results.svg" },
  "product-recommendations":   { num: "07", title: "Product Recommendations",        svgFile: "07-product-recommendations.svg" },
  "refine-feedback":           { num: "08", title: "Refine & Feedback",              svgFile: "08-refine-feedback.svg" },
  "option-selection":          { num: "09", title: "Option Selection",               svgFile: "09-option-selection.svg" },
  "share-reveal-card":         { num: "11", title: "Share / Reveal Card",            svgFile: "11-share-reveal-card.svg" },
  "pricing-room-packs":        { num: "12", title: "Pricing / Room Packs",           svgFile: "12-pricing-room-packs.svg" },
  "storyboard":                { num: "00", title: "Storyboard Flow",                svgFile: "00-storyboard-flow.svg" },
};

export function generateStaticParams() {
  return Object.keys(SCREEN_MAP).map((slug) => ({ slug }));
}

export default async function ScreenPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const screen = SCREEN_MAP[slug];
  if (!screen) notFound();

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-3xl mx-auto flex items-center gap-4">
          <Link href="/" className="text-sm text-blue-600 hover:underline">
            ← All screens
          </Link>
          <span className="text-gray-300">|</span>
          <span className="text-xs font-mono text-gray-400">{screen.num}</span>
          <h1 className="text-base font-semibold text-gray-800">
            {screen.title}
          </h1>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-6 py-8 flex justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/roomlift-screens/${screen.svgFile}`}
          alt={screen.title}
          width={390}
          className="rounded-2xl shadow-lg border border-gray-200 max-w-full"
        />
      </div>
    </main>
  );
}
