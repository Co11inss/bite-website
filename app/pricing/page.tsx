import type { Metadata } from 'next';
import { Check, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Start free, upgrade when you\'re ready. Simple, transparent pricing for BITE.',
};

const FREE_FEATURES = [
  'Barcode scanning & food logging',
  'Manual meal entry',
  'Daily calorie & macro tracking',
  'Progress charts',
  'Recipe browsing (limited)',
  'Mr. Bite (limited messages/day)',
];

const PRO_FEATURES = [
  'Everything in Free',
  'Unlimited AI meal plan generation',
  'Unlimited Mr. Bite conversations',
  'Full recipe library access',
  'Smart shopping list',
  'Meal-prep planning mode',
  'Advanced nutrition breakdowns',
  'Priority support',
];

const PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.nutriflex.systems.app';
const TESTFLIGHT = 'https://testflight.apple.com/join/ZdXsPeSp';

const FAQS = [
  {
    q: 'Is BITE really free to start?',
    a: 'Yes. Download the app and start logging, scanning, and tracking at no cost. Free accounts have a generous daily limit on Mr. Bite messages and can browse a selection of recipes.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept all major credit and debit cards, Apple Pay, and Google Pay through our secure payment provider.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Absolutely. Cancel from inside the app or your account settings at any time. You keep Pro access until the end of the billing period.',
  },
  {
    q: 'Is there a family or team plan?',
    a: "Not yet, but it's on our roadmap. If you're interested, let us know via the Contact page — it helps us prioritise.",
  },
  {
    q: 'Do you offer refunds?',
    a: 'If you run into any issues within 7 days of subscribing, get in touch and we\'ll make it right.',
  },
];

export default function PricingPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-50 to-white pt-20 pb-16 text-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="section-label mb-4">Pricing</p>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 leading-tight">
            Simple, honest pricing
          </h1>
          <p className="mt-5 text-lg text-slate-600">
            Start free. No credit card required. Upgrade when you want the full experience.
          </p>
        </div>
      </section>

      {/* Cards */}
      <section className="pb-24 pt-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">

            {/* Free */}
            <div className="card flex flex-col">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-slate-900">Free</h2>
                <div className="mt-3 flex items-end gap-1">
                  <span className="text-5xl font-black text-slate-900">£0</span>
                  <span className="text-slate-500 mb-1.5">/mo</span>
                </div>
                <p className="mt-2 text-sm text-slate-500">Forever free — no time limit.</p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {FREE_FEATURES.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check size={16} className="shrink-0 mt-0.5 text-slate-400" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-3">
                <a href={PLAY_STORE} target="_blank" rel="noopener noreferrer" className="btn-outline text-center">
                  Download on Android
                </a>
                <a href={TESTFLIGHT} target="_blank" rel="noopener noreferrer" className="btn-outline text-center">
                  iOS Beta (TestFlight)
                </a>
              </div>
            </div>

            {/* Pro */}
            <div className="relative rounded-2xl bg-slate-900 text-white p-6 shadow-xl flex flex-col">
              <div className="absolute -top-3 left-6">
                <span className="inline-flex items-center gap-1.5 bg-bite-400 text-white text-xs font-bold px-3 py-1 rounded-full">
                  <Sparkles size={11} />
                  Most popular
                </span>
              </div>

              <div className="mb-6 mt-3">
                <h2 className="text-xl font-bold">Pro</h2>
                <div className="mt-3 flex items-end gap-1">
                  <span className="text-5xl font-black">£4.99</span>
                  <span className="text-slate-400 mb-1.5">/mo</span>
                </div>
                <p className="mt-2 text-sm text-slate-400">Billed monthly. Cancel anytime.</p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {PRO_FEATURES.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check size={16} className="shrink-0 mt-0.5 text-bite-400" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-3">
                <a href={PLAY_STORE} target="_blank" rel="noopener noreferrer" className="btn-primary text-center">
                  Get Pro on Android
                </a>
                <a href={TESTFLIGHT} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 border-2 border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors duration-150 cursor-pointer text-center">
                  iOS Beta (TestFlight)
                </a>
              </div>
            </div>
          </div>

          <p className="mt-8 text-center text-xs text-slate-400">
            Prices shown in GBP. Local pricing may apply based on your region.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-black text-slate-900 text-center mb-12">Frequently asked questions</h2>
          <dl className="space-y-8">
            {FAQS.map(({ q, a }) => (
              <div key={q}>
                <dt className="font-semibold text-slate-900 mb-2">{q}</dt>
                <dd className="text-sm text-slate-600 leading-relaxed">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}
