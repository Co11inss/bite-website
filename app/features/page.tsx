import type { Metadata } from 'next';
import {
  Sparkles,
  ScanBarcode,
  MessageCircle,
  BookOpen,
  ShoppingCart,
  TrendingUp,
  Target,
  Zap,
  RefreshCw,
  ChefHat,
  Apple,
  BarChart3,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Features',
  description: 'Every tool you need to take control of your nutrition — AI meal planning, barcode scanning, Mr. Bite, and more.',
};

const FEATURES = [
  {
    icon: Sparkles,
    title: 'AI Meal Planning',
    tag: 'Smart Planning',
    description:
      'Generate a full week of personalised meals in seconds. Tell BITE your goals, dietary preferences, and how many people you\'re cooking for — and get a complete plan with macros, ready to shop.',
    bullets: [
      'Personalised to your calorie and macro targets',
      'Respects allergies, intolerances, and dislikes',
      'One-tap regeneration if you want different ideas',
      'Meal-prep mode: batch-cook once or twice a week',
    ],
    accent: 'from-violet-500/10 to-purple-500/10',
    iconColor: 'text-violet-500',
  },
  {
    icon: MessageCircle,
    title: 'Mr. Bite',
    tag: 'AI Assistant',
    description:
      'Your personal nutrition assistant, available 24/7 inside the app. Ask anything — "what can I eat with 400 calories left?", "plan my meals for tomorrow", or "am I getting enough protein?" — and get an intelligent, context-aware answer.',
    bullets: [
      'Remembers your goals, preferences, and diary',
      'Helps you log meals conversationally',
      'Answers nutrition questions with depth',
      'Asks about meal prep before building your plan',
    ],
    accent: 'from-bite-400/10 to-orange-400/10',
    iconColor: 'text-bite-400',
  },
  {
    icon: ScanBarcode,
    title: 'Instant Barcode Scanning',
    tag: 'Effortless Logging',
    description:
      'Point your camera at any packaged food and BITE pulls in the full nutrition label instantly. No typing, no searching. Works on millions of products worldwide.',
    bullets: [
      'Works offline for recently scanned products',
      'Auto-fills serving size from the packet',
      'Nutrition verified against official labels',
      'Fallback manual search for unrecognised barcodes',
    ],
    accent: 'from-cyan-500/10 to-blue-500/10',
    iconColor: 'text-cyan-500',
  },
  {
    icon: BookOpen,
    title: 'Recipe Library',
    tag: 'Discover & Save',
    description:
      'Browse thousands of recipes filtered by your macros, prep time, and ingredients you already have. Save favourites and log an entire meal with one tap.',
    bullets: [
      'Filter by calories, protein, prep time, and more',
      'Step-by-step cooking instructions',
      'Adjust servings and macros recalculate automatically',
      'Save to your personal cookbook',
    ],
    accent: 'from-emerald-500/10 to-teal-500/10',
    iconColor: 'text-emerald-500',
  },
  {
    icon: ShoppingCart,
    title: 'Smart Shopping List',
    tag: 'Less Waste',
    description:
      'Your weekly meal plan automatically generates a consolidated shopping list. Tick items off as you shop and BITE keeps track of what\'s left.',
    bullets: [
      'Auto-generated from your meal plan',
      'Grouped by supermarket aisle',
      'Shared lists for households and couples',
      'Carryover unchecked items to next week',
    ],
    accent: 'from-amber-500/10 to-yellow-500/10',
    iconColor: 'text-amber-500',
  },
  {
    icon: TrendingUp,
    title: 'Progress Tracking',
    tag: 'Stay on Track',
    description:
      'Visual charts and weekly summaries that show exactly how you\'re tracking against your goals. See calorie trends, macro splits, and streaks to stay motivated.',
    bullets: [
      'Daily and weekly macro breakdowns',
      'Calorie trend charts over time',
      'Streak tracking for consistency',
      'Goal adjustments as your body changes',
    ],
    accent: 'from-rose-500/10 to-pink-500/10',
    iconColor: 'text-rose-500',
  },
];

const QUICK_WINS = [
  { icon: Zap, text: 'Log a meal in under 10 seconds with barcode scan' },
  { icon: Target, text: 'Macros auto-calculated for every recipe and plan' },
  { icon: RefreshCw, text: 'Regenerate any meal you don\'t like instantly' },
  { icon: ChefHat, text: 'Chef-quality recipes scaled to your serving size' },
  { icon: Apple, text: 'Whole foods and packaged products in one database' },
  { icon: BarChart3, text: 'Weekly nutrition reports sent to your profile' },
];

const PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.nutriflex.systems.app';
const TESTFLIGHT = 'https://testflight.apple.com/join/ZdXsPeSp';

export default function FeaturesPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-50 to-white pt-20 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="section-label mb-4">Features</p>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 leading-tight">
            Everything you need to eat well — nothing you don&apos;t
          </h1>
          <p className="mt-6 text-lg text-slate-600 leading-relaxed">
            BITE combines AI, a huge food database, and genuinely smart planning tools into one app that fits around your life.
          </p>
        </div>
      </section>

      {/* Quick wins */}
      <section className="py-10 border-y border-slate-100 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {QUICK_WINS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <span className="shrink-0 w-8 h-8 rounded-lg bg-bite-400/10 flex items-center justify-center">
                  <Icon size={16} className="text-bite-400" />
                </span>
                <span className="text-sm text-slate-700">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Feature deep-dives */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {FEATURES.map(({ icon: Icon, title, tag, description, bullets, accent, iconColor }, i) => (
            <div
              key={title}
              className={`flex flex-col ${i % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}
            >
              {/* Visual card */}
              <div className={`w-full lg:w-1/2 rounded-3xl bg-gradient-to-br ${accent} p-10 flex items-center justify-center min-h-[260px]`}>
                <Icon size={80} className={`${iconColor} opacity-80`} strokeWidth={1.25} />
              </div>

              {/* Text */}
              <div className="w-full lg:w-1/2">
                <p className="section-label mb-3">{tag}</p>
                <h2 className="text-3xl font-black text-slate-900 mb-4">{title}</h2>
                <p className="text-slate-600 leading-relaxed mb-6">{description}</p>
                <ul className="space-y-2">
                  {bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-slate-700">
                      <span className="shrink-0 mt-0.5 w-5 h-5 rounded-full bg-bite-400/15 flex items-center justify-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-bite-400" />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black mb-4">Ready to try it?</h2>
          <p className="text-slate-400 mb-8">Download BITE free — no subscription needed to get started.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={PLAY_STORE} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Get on Google Play
            </a>
            <a href={TESTFLIGHT} target="_blank" rel="noopener noreferrer" className="btn-white">
              iOS TestFlight Beta
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
