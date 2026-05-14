import Link from 'next/link';

const PLAY_STORE  = 'https://play.google.com/store/apps/details?id=com.nutriflex.systems.app';
const TESTFLIGHT  = 'https://testflight.apple.com/join/ZdXsPeSp';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <span className="text-2xl font-black text-bite-400 tracking-tight">BITE</span>
            <p className="mt-3 text-sm leading-relaxed max-w-xs">
              Make food feel less like admin. AI-powered nutrition tracking and meal planning built for real life.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href={PLAY_STORE}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-slate-800 hover:bg-slate-700 transition-colors rounded-xl px-4 py-3"
              >
                <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="currentColor">
                  <path d="M3.18 23.76a2 2 0 0 0 2.05-.18l12.07-6.97-2.93-2.93-11.19 10.08zM.5 1.4A2 2 0 0 0 0 2.74v18.52c0 .5.18.95.5 1.34l.07.07 10.38-10.38v-.24L.57 1.33.5 1.4zM20.85 10.3l-2.96-1.71-3.27 3.27 3.27 3.27 2.97-1.71a2.03 2.03 0 0 0 0-3.12zM3.18.24l12.07 6.97-2.93 2.93L1.13.06A2.02 2.02 0 0 1 3.18.24z"/>
                </svg>
                <div className="text-left">
                  <div className="text-[10px] leading-none text-slate-400">Get it on</div>
                  <div className="text-sm font-semibold text-white mt-0.5">Google Play</div>
                </div>
              </a>
              <a
                href={TESTFLIGHT}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-slate-800 hover:bg-slate-700 transition-colors rounded-xl px-4 py-3"
              >
                <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98l-.09.06c-.22.15-2.19 1.3-2.16 3.87.03 3.02 2.63 4.03 2.66 4.04l-.05.21zM13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                <div className="text-left">
                  <div className="text-[10px] leading-none text-slate-400">Beta on</div>
                  <div className="text-sm font-semibold text-white mt-0.5">TestFlight</div>
                </div>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Product</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/features" className="hover:text-white transition-colors">Features</Link></li>
              <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li>
                <a href={PLAY_STORE} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Android App
                </a>
              </li>
              <li>
                <a href={TESTFLIGHT} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  iOS Beta
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 text-xs text-slate-500">
          © {year} BITE. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
