import type { Metadata } from 'next';
import { Mail, MessageCircle, Bug } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with the BITE team — support, feedback, or just to say hi.',
};

const CHANNELS = [
  {
    icon: MessageCircle,
    title: 'General enquiries',
    description: 'Questions about BITE, feature requests, or partnerships.',
    email: 'nutriflex.systems@gmail.com',
  },
  {
    icon: Bug,
    title: 'Support & bugs',
    description: 'Something not working? We\'ll get it sorted.',
    email: 'nutriflex.systems@gmail.com',
  },
  {
    icon: Mail,
    title: 'Privacy & data',
    description: 'Data requests, account deletion, or privacy concerns.',
    email: 'nutriflex.systems@gmail.com',
  },
];

export default function ContactPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-50 to-white pt-20 pb-16 text-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="section-label mb-4">Contact</p>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 leading-tight">
            We&apos;d love to hear from you
          </h1>
          <p className="mt-5 text-lg text-slate-600">
            A small team means you&apos;re talking to the people who actually built BITE. We read every message.
          </p>
        </div>
      </section>

      {/* Contact channels */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
            {CHANNELS.map(({ icon: Icon, title, description, email }) => (
              <div key={email} className="card text-center">
                <div className="w-10 h-10 rounded-xl bg-bite-400/10 flex items-center justify-center mx-auto mb-4">
                  <Icon size={20} className="text-bite-400" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-1">{title}</h3>
                <p className="text-sm text-slate-500 mb-3">{description}</p>
                <a
                  href={`mailto:${email}`}
                  className="text-sm font-medium text-bite-400 hover:text-bite-500 transition-colors"
                >
                  {email}
                </a>
              </div>
            ))}
          </div>

          {/* Contact form (Netlify Forms) */}
          <div className="max-w-xl mx-auto">
            <h2 className="text-2xl font-black text-slate-900 mb-8 text-center">Send us a message</h2>

            <form
              name="contact"
              method="POST"
              data-netlify="true"
              data-netlify-honeypot="bot-field"
              action="/contact/success"
              className="space-y-5"
            >
              {/* Netlify hidden inputs */}
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden">
                <label>
                  Do not fill this out: <input name="bot-field" />
                </label>
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-bite-400 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-bite-400 focus:border-transparent transition"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-bite-400 focus:border-transparent transition bg-white"
                >
                  <option value="">Select a topic…</option>
                  <option value="general">General question</option>
                  <option value="support">Support / bug report</option>
                  <option value="feature">Feature request</option>
                  <option value="privacy">Privacy or data request</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell us what's on your mind…"
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-bite-400 focus:border-transparent transition resize-none"
                />
              </div>

              <button type="submit" className="btn-primary w-full">
                Send message
              </button>
            </form>

            <p className="mt-4 text-center text-xs text-slate-400">
              We aim to respond within 1–2 business days.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
