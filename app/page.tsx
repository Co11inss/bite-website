import Link from 'next/link';
import {
  Sparkles, ScanBarcode, BookOpen, ShoppingCart,
  TrendingUp, MessageCircle, ChevronRight, Check,
} from 'lucide-react';

const PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.nutriflex.systems.app';
const TESTFLIGHT = 'https://testflight.apple.com/join/ZdXsPeSp';

const FEATURES = [
  {
    icon: Sparkles,
    title: 'AI Meal Planning',
    description:
      'Generate a personalised 7-day meal plan in seconds — calibrated to your calorie targets, macros, dietary preferences, and cooking style.',
  },
  {
    icon: MessageCircle,
    title: 'Mr. Bite',
    description:
      'Your smart nutrition assistant. Ask anything, get meal ideas, adjust targets, and build habits that stick. Mr. Bite remembers your preferences so you never repeat yourself.',
  },
  {
    icon: ScanBarcode,
    title: 'Barcode Scanner',
    description:
      'Scan any food product for instant nutrition data. Access millions of products worldwide and keep your diary effortlessly accurate.',
  },
  {
    icon: BookOpen,
    title: 'Recipe Library',
    description:
      'Browse recipes filtered to your macros, allergies, and budget. Save favourites, customise servings, and build a library that\'s yours.',
  },
  {
    icon: ShoppingCart,
    title: 'Smart Shopping List',
    description:
      'Your meal plan becomes a shopping list automatically. Check off items as you go, add extras, and never forget a thing.',
  },
  {
    icon: TrendingUp,
    title: 'Progress Tracking',
    description:
      'Log your weight, take transformation photos, and watch your nutrition habits improve over time with clear, honest analytics.',
  },
];

const STEPS = [
  {
    step: '01',
    title: 'Set your goals',
    body: 'Tell BITE what you want to achieve — fat loss, muscle gain, or maintenance. It handles the maths.',
  },
  {
    step: '02',
    title: 'Get your plan',
    body: 'AI generates your personalised meal plan, recipe picks, and shopping list in one tap.',
  },
  {
    step: '03',
    title: 'Track and adapt',
    body: 'Log meals, scan food, and chat with Mr. Bite whenever your needs, schedule, or goals change.',
  },
];

const MR_BITE_CHAT = [
  { role: 'user', text: 'Can you plan my meals for the week?' },
  { role: 'assistant', text: 'Do you meal prep — cooking once and eating the same meals across several days?' },
  { role: 'user', text: 'Yes, I prep on Sundays.' },
  { role: 'assistant', text: 'Great. Head to the Plan tab and tap Generate — meal prep is already pre-selected for you.' },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-white pt-20 pb-24 sm:pt-28 sm:pb-32">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full bg-bite-50 blur-3xl opacity-60"
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-bite-50 border border-bite-100 rounded-full px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-bite-400 animate-pulse" />
            <span className="text-xs font-semibold text-bite-500">Now available on Android — iOS beta open</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-slate-900 leading-[1.05]">
            Make food feel<br />
            <span className="text-bite-400">less like admin.</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-slate-500 leading-relaxed">
            BITE is your AI-powered nutrition companion — track meals, scan food, plan your week, and chat with Mr. Bite, your personal nutrition assistant.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={PLAY_STORE}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-slate-900 hover:bg-slate-800 transition-colors text-white rounded-2xl px-5 py-3.5 w-full sm:w-auto justify-center"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="currentColor">
                <path d="M3.18 23.76a2 2 0 0 0 2.05-.18l12.07-6.97-2.93-2.93-11.19 10.08zM.5 1.4A2 2 0 0 0 0 2.74v18.52c0 .5.18.95.5 1.34l.07.07 10.38-10.38v-.24L.57 1.33.5 1.4zM20.85 10.3l-2.96-1.71-3.27 3.27 3.27 3.27 2.97-1.71a2.03 2.03 0 0 0 0-3.12zM3.18.24l12.07 6.97-2.93 2.93L1.13.06A2.02 2.02 0 0 1 3.18.24z"/>
              </svg>
              <div className="text-left">
                <div className="text-[10px] leading-none text-slate-400">Get it on</div>
                <div className="text-sm font-bold mt-0.5">Google Play</div>
              </div>
            </a>
            <a
              href={TESTFLIGHT}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-slate-900 hover:bg-slate-800 transition-colors text-white rounded-2xl px-5 py-3.5 w-full sm:w-auto justify-center"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98l-.09.06c-.22.15-2.19 1.3-2.16 3.87.03 3.02 2.63 4.03 2.66 4.04l-.05.21zM13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <div className="text-left">
                <div className="text-[10px] leading-none text-slate-400">Beta on</div>
                <div className="text-sm font-bold mt-0.5">TestFlight (iOS)</div>
              </div>
            </a>
          </div>
          <p className="mt-4 text-xs text-slate-400">Free to download. No credit card required.</p>
        </div>
      </section>

      {/* ── Trust bar ── */}
      <section className="bg-slate-50 border-y border-slate-100 py-5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-sm font-medium text-slate-500">
            {['Free to download', 'Android & iOS', 'AI meal planning', 'No ads', 'Your data stays yours'].map((t) => (
              <span key={t} className="flex items-center gap-2">
                <Check size={14} className="text-bite-400 shrink-0" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features grid ── */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="section-label mb-3">Everything you need</p>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">
              One app. Your whole nutrition life.
            </h2>
            <p className="mt-4 text-lg text-slate-500 max-w-xl mx-auto">
              BITE brings together every tool you need to eat well — without the complexity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="card group">
                  <div className="w-11 h-11 rounded-2xl bg-bite-50 flex items-center justify-center mb-4 group-hover:bg-bite-100 transition-colors">
                    <Icon size={22} className="text-bite-400" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">{f.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{f.description}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <Link href="/features" className="inline-flex items-center gap-1 text-sm font-semibold text-bite-400 hover:text-bite-500 transition-colors">
              See all features <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Mr. Bite spotlight ── */}
      <section className="bg-slate-900 py-24 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="section-label mb-3">Meet Mr. Bite</p>
              <h2 className="text-4xl font-black text-white tracking-tight leading-tight">
                Your personal <span className="text-bite-400">nutrition co-pilot.</span>
              </h2>
              <p className="mt-5 text-slate-400 leading-relaxed text-lg">
                Mr. Bite is an AI assistant that lives inside the app. Ask about calories, request meal ideas, get your week planned, or just talk through your habits. He learns your preferences so you never repeat yourself.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  'Remembers your allergies, goals, and routines',
                  'Answers nutrition questions in plain language',
                  'Plans meals and builds shopping lists on request',
                  'Helps you adjust targets as your life changes',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-300">
                    <Check size={16} className="text-bite-400 mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Chat mockup */}
            <div className="relative">
              <div className="bg-slate-800 rounded-3xl p-5 shadow-2xl border border-slate-700 max-w-sm mx-auto lg:mx-0 lg:ml-auto">
                <div className="flex items-center gap-3 pb-4 mb-4 border-b border-slate-700">
                  <div className="w-9 h-9 rounded-full bg-bite-400 flex items-center justify-center shrink-0">
                    <span className="text-white text-xs font-black">MB</span>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">Mr. Bite</div>
                    <div className="text-xs text-slate-400">Nutrition Assistant</div>
                  </div>
                  <div className="ml-auto w-2 h-2 rounded-full bg-green-400" />
                </div>
                <div className="space-y-3">
                  {MR_BITE_CHAT.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                          msg.role === 'user'
                            ? 'bg-bite-400 text-white rounded-br-sm'
                            : 'bg-slate-700 text-slate-200 rounded-bl-sm'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-2 bg-slate-700 rounded-xl px-4 py-2.5">
                  <span className="text-slate-500 text-sm flex-1">Ask Mr. Bite anything...</span>
                  <div className="w-7 h-7 rounded-lg bg-bite-400 flex items-center justify-center">
                    <ChevronRight size={14} className="text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="section-label mb-3">Simple by design</p>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">How BITE works</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-8 left-[calc(16.67%+1rem)] right-[calc(16.67%+1rem)] h-px bg-slate-100" />
            {STEPS.map((s) => (
              <div key={s.step} className="relative text-center">
                <div className="w-16 h-16 rounded-2xl bg-bite-50 flex items-center justify-center mx-auto mb-5 relative z-10">
                  <span className="text-2xl font-black text-bite-400">{s.step}</span>
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">{s.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing teaser ── */}
      <section className="bg-bite-50 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            Start free. Upgrade when you&apos;re ready.
          </h2>
          <p className="mt-3 text-slate-500 max-w-md mx-auto">
            Core tracking is always free. Unlock unlimited AI generation, full recipe access, and more with BITE Pro.
          </p>
          <Link href="/pricing" className="btn-primary mt-6 inline-flex">
            See pricing <ChevronRight size={16} />
          </Link>
        </div>
      </section>

      {/* ── Download CTA ── */}
      <section className="bg-slate-900 py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
            Ready to eat smarter?
          </h2>
          <p className="mt-4 text-slate-400 text-lg max-w-md mx-auto">
            Download BITE free and start building nutrition habits that actually stick.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={PLAY_STORE}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-white hover:bg-slate-100 transition-colors text-slate-900 rounded-2xl px-5 py-3.5 w-full sm:w-auto justify-center"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="currentColor">
                <path d="M3.18 23.76a2 2 0 0 0 2.05-.18l12.07-6.97-2.93-2.93-11.19 10.08zM.5 1.4A2 2 0 0 0 0 2.74v18.52c0 .5.18.95.5 1.34l.07.07 10.38-10.38v-.24L.57 1.33.5 1.4zM20.85 10.3l-2.96-1.71-3.27 3.27 3.27 3.27 2.97-1.71a2.03 2.03 0 0 0 0-3.12zM3.18.24l12.07 6.97-2.93 2.93L1.13.06A2.02 2.02 0 0 1 3.18.24z"/>
              </svg>
              <div className="text-left">
                <div className="text-[10px] leading-none text-slate-500">Get it on</div>
                <div className="text-sm font-bold mt-0.5">Google Play</div>
              </div>
            </a>
            <a
              href={TESTFLIGHT}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-white hover:bg-slate-100 transition-colors text-slate-900 rounded-2xl px-5 py-3.5 w-full sm:w-auto justify-center"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98l-.09.06c-.22.15-2.19 1.3-2.16 3.87.03 3.02 2.63 4.03 2.66 4.04l-.05.21zM13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <div className="text-left">
                <div className="text-[10px] leading-none text-slate-500">Beta on</div>
                <div className="text-sm font-bold mt-0.5">TestFlight (iOS)</div>
              </div>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
