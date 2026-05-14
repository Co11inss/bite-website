import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How BITE collects, uses, and protects your personal data.',
};

export default function PrivacyPage() {
  return (
    <div className="bg-white">
      <section className="pt-16 pb-4">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="section-label mb-3">Legal</p>
          <h1 className="text-4xl font-black text-slate-900">Privacy Policy</h1>
          <p className="mt-3 text-sm text-slate-500">Last updated: 14 May 2026</p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 prose-policy">

          <p>
            BITE ("we", "our", or "us") is operated by Nutriflex Systems. This Privacy Policy explains what
            personal data we collect when you use the BITE mobile application and this website, how we use it,
            and the choices you have. Please read it carefully before using our services.
          </p>

          <h2>1. Who we are</h2>
          <p>
            We are Nutriflex Systems, the developer of the BITE nutrition app. If you have any questions about
            this policy, you can contact us at{' '}
            <a href="mailto:nutriflex.systems@gmail.com">nutriflex.systems@gmail.com</a>.
          </p>

          <h2>2. Data we collect</h2>

          <h3>Account and identity data</h3>
          <p>
            We use <strong>Clerk</strong> for authentication. When you sign up or log in, Clerk collects your
            email address, name (optional), and any OAuth profile data from providers you choose (e.g. Google,
            Apple). Clerk processes this data in accordance with{' '}
            <a href="https://clerk.com/legal/privacy" target="_blank" rel="noopener noreferrer">
              Clerk&apos;s Privacy Policy
            </a>.
          </p>

          <h3>Profile and nutrition data</h3>
          <p>
            To personalise your meal plans and track your progress, we store the following in our database
            (hosted on <strong>Supabase</strong>, a managed PostgreSQL platform):
          </p>
          <ul>
            <li>Your nutrition goals (calories, macros)</li>
            <li>Dietary preferences, allergies, and intolerances</li>
            <li>Food diary entries and logged meals</li>
            <li>Generated meal plans and saved recipes</li>
            <li>Shopping list items</li>
            <li>Planning preferences (e.g. meal-prep days)</li>
            <li>Mr. Bite conversation history</li>
          </ul>

          <h3>Camera and barcode data</h3>
          <p>
            When you use the barcode scanner, your device camera captures an image locally. The barcode value
            is extracted on-device and sent to our food database APIs (<strong>Edamam</strong> and{' '}
            <strong>Spoonacular</strong>) to retrieve nutrition information. No camera images are stored or
            transmitted to our servers.
          </p>

          <h3>Payment data</h3>
          <p>
            Subscription payments are processed by <strong>Stripe</strong>. We never see or store your full
            card details. Stripe processes payment data under{' '}
            <a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer">
              Stripe&apos;s Privacy Policy
            </a>. We retain a Stripe customer ID and subscription status to manage your account.
          </p>

          <h3>AI conversation data</h3>
          <p>
            Mr. Bite is powered by large language models. Your messages and relevant context (goals, recent
            diary entries) are sent to our AI providers (<strong>Anthropic</strong> and/or{' '}
            <strong>DeepSeek</strong>) to generate responses. These providers may process data in accordance
            with their respective privacy policies. We do not sell conversation data, and our AI providers
            contractually commit to not using your data to train their models without consent.
          </p>

          <h3>Crash and performance data</h3>
          <p>
            We use <strong>Sentry</strong> to collect crash reports and performance traces. Sentry may capture
            device information (OS version, device model), error stack traces, and limited user identifiers to
            help us diagnose bugs. Data is processed under{' '}
            <a href="https://sentry.io/privacy/" target="_blank" rel="noopener noreferrer">
              Sentry&apos;s Privacy Policy
            </a>.
          </p>

          <h3>Usage analytics</h3>
          <p>
            We collect anonymised in-app event data (e.g. screens visited, features used) to understand how
            people use BITE and where we can improve it. This data does not identify you personally.
          </p>

          <h2>3. How we use your data</h2>
          <ul>
            <li>To provide, maintain, and improve the BITE app and website</li>
            <li>To personalise your meal plans, recommendations, and Mr. Bite responses</li>
            <li>To process your subscription and manage billing</li>
            <li>To send you transactional emails (account confirmation, password reset)</li>
            <li>To detect and fix bugs and security issues</li>
            <li>To comply with legal obligations</li>
          </ul>
          <p>We do not sell your personal data to third parties.</p>

          <h2>4. Legal bases for processing (UK/EEA users)</h2>
          <ul>
            <li><strong>Contract performance</strong> — to deliver the service you signed up for</li>
            <li><strong>Legitimate interests</strong> — to improve our product and ensure security</li>
            <li><strong>Consent</strong> — for any optional communications you opt into</li>
            <li><strong>Legal obligation</strong> — where required by law</li>
          </ul>

          <h2>5. Data sharing</h2>
          <p>
            We share your data only with the sub-processors necessary to deliver our service:
          </p>
          <ul>
            <li><strong>Clerk</strong> — authentication</li>
            <li><strong>Supabase</strong> — database and edge functions (hosted on AWS EU infrastructure)</li>
            <li><strong>Stripe</strong> — payment processing</li>
            <li><strong>Anthropic / DeepSeek</strong> — AI responses</li>
            <li><strong>Edamam / Spoonacular</strong> — food and recipe data</li>
            <li><strong>Sentry</strong> — error monitoring</li>
          </ul>
          <p>
            All sub-processors are bound by data processing agreements and are prohibited from using your data
            for their own purposes.
          </p>

          <h2>6. Data retention</h2>
          <p>
            We retain your account and nutrition data for as long as your account is active. If you delete your
            account, we remove your personal data within 30 days, except where we are required to retain it for
            legal or financial compliance (e.g. Stripe transaction records for up to 7 years).
          </p>

          <h2>7. Your rights</h2>
          <p>Depending on where you live, you may have the right to:</p>
          <ul>
            <li>Access the personal data we hold about you</li>
            <li>Correct inaccurate data</li>
            <li>Request deletion of your data ("right to be forgotten")</li>
            <li>Export your data in a portable format</li>
            <li>Object to or restrict certain types of processing</li>
            <li>Withdraw consent where processing is based on consent</li>
          </ul>
          <p>
            To exercise any of these rights, email us at{' '}
            <a href="mailto:nutriflex.systems@gmail.com">nutriflex.systems@gmail.com</a>. We will respond within 30
            days.
          </p>

          <h2>8. International transfers</h2>
          <p>
            Some of our sub-processors are based in the United States. Where data is transferred outside the
            UK or EEA, we ensure appropriate safeguards are in place, such as Standard Contractual Clauses or
            equivalent mechanisms.
          </p>

          <h2>9. Children</h2>
          <p>
            BITE is not directed at children under 13. We do not knowingly collect personal data from anyone
            under 13. If you believe a child has provided us with personal data, please contact us and we will
            delete it promptly.
          </p>

          <h2>10. Security</h2>
          <p>
            We take reasonable technical and organisational measures to protect your data, including encrypted
            connections (TLS), row-level security on our database, and restricted access to production systems.
            No system is 100% secure — if you discover a security issue, please disclose it responsibly to{' '}
            <a href="mailto:nutriflex.systems@gmail.com">nutriflex.systems@gmail.com</a>.
          </p>

          <h2>11. Cookies</h2>
          <p>
            This website uses only essential cookies required for navigation and session management. We do not
            use advertising or tracking cookies. You can disable cookies in your browser settings, though some
            site functionality may be affected.
          </p>

          <h2>12. Changes to this policy</h2>
          <p>
            We may update this Privacy Policy from time to time. When we make material changes, we will notify
            you via the app or email. Continued use of BITE after an update constitutes acceptance of the
            revised policy.
          </p>

          <h2>13. Contact</h2>
          <p>
            Questions, complaints, or requests:{' '}
            <a href="mailto:nutriflex.systems@gmail.com">nutriflex.systems@gmail.com</a>
          </p>
        </div>
      </section>
    </div>
  );
}
