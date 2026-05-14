import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'The terms that govern your use of the BITE app and website.',
};

export default function TermsPage() {
  return (
    <div className="bg-white">
      <section className="pt-16 pb-4">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="section-label mb-3">Legal</p>
          <h1 className="text-4xl font-black text-slate-900">Terms of Service</h1>
          <p className="mt-3 text-sm text-slate-500">Last updated: 14 May 2026</p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 prose-policy">

          <p>
            These Terms of Service ("Terms") govern your access to and use of the BITE mobile application and
            website (collectively, the "Service") operated by Nutriflex Systems ("we", "us", or "our"). By
            creating an account or using the Service, you agree to these Terms. If you do not agree, do not
            use the Service.
          </p>

          <h2>1. Eligibility</h2>
          <p>
            You must be at least 13 years old to use BITE. By using the Service, you represent that you meet
            this requirement. If you are under 18, you confirm that your parent or guardian has consented to
            these Terms on your behalf.
          </p>

          <h2>2. Account</h2>
          <p>
            You are responsible for maintaining the confidentiality of your account credentials and for all
            activity that occurs under your account. Notify us immediately at{' '}
            <a href="mailto:nutriflex.systems@gmail.com">nutriflex.systems@gmail.com</a> if you suspect unauthorised
            access. We reserve the right to suspend or terminate accounts that violate these Terms.
          </p>

          <h2>3. Subscriptions and billing</h2>
          <p>
            BITE offers a free tier and a paid Pro subscription. By subscribing to Pro, you authorise us to
            charge the applicable fee to your chosen payment method on a recurring basis until you cancel.
            Prices are shown in GBP and may include applicable taxes. We may change prices with 30 days&apos;
            notice; continued use after a price change constitutes acceptance.
          </p>
          <p>
            You may cancel your subscription at any time through the app or your account settings. Cancellation
            takes effect at the end of the current billing period and you retain Pro access until then. We do
            not provide refunds for partial periods except where required by law or at our sole discretion.
          </p>

          <h2>4. Acceptable use</h2>
          <p>You agree not to:</p>
          <ul>
            <li>Use the Service for any unlawful purpose or in violation of any applicable law</li>
            <li>Attempt to gain unauthorised access to any part of the Service or its infrastructure</li>
            <li>Reverse-engineer, decompile, or extract source code from the app</li>
            <li>Use automated tools to scrape, crawl, or excessively load our systems</li>
            <li>Upload or transmit malicious code, viruses, or any content that is harmful or offensive</li>
            <li>Misrepresent your identity or impersonate another person</li>
            <li>Resell or commercialise any part of the Service without our written permission</li>
          </ul>

          <h2>5. AI-generated content and Mr. Bite</h2>
          <p>
            BITE uses artificial intelligence to generate meal plans, recipe suggestions, and responses through
            Mr. Bite. AI-generated content is provided for informational purposes only. It is not a substitute
            for professional medical, dietary, or nutritional advice. Always consult a qualified healthcare
            professional before making significant changes to your diet, especially if you have a medical
            condition.
          </p>
          <p>
            We do not guarantee the accuracy, completeness, or suitability of any AI-generated content for your
            individual circumstances. You use AI-generated content at your own risk.
          </p>

          <h2>6. Intellectual property</h2>
          <p>
            All content, design, code, and trademarks in the Service — including the BITE name and logo — are
            owned by Nutriflex Systems or our licensors and are protected by intellectual property law. You
            may not copy, distribute, or create derivative works without our express written consent.
          </p>
          <p>
            You retain ownership of any content you create or upload (e.g. custom recipes, diary entries). By
            submitting such content, you grant us a limited, non-exclusive licence to store and process it
            solely for the purpose of delivering the Service to you.
          </p>

          <h2>7. Third-party services</h2>
          <p>
            The Service integrates with third-party services including Clerk (authentication), Supabase
            (database), Stripe (payments), Anthropic and DeepSeek (AI), Edamam and Spoonacular (food data),
            and Sentry (error monitoring). Your use of those services is governed by their respective terms
            and privacy policies. We are not responsible for the availability or conduct of third-party services.
          </p>

          <h2>8. Disclaimers</h2>
          <p>
            THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR
            IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR
            PURPOSE, OR NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED,
            ERROR-FREE, OR FREE OF HARMFUL COMPONENTS.
          </p>

          <h2>9. Limitation of liability</h2>
          <p>
            TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW, NUTRIFLEX SYSTEMS SHALL NOT BE LIABLE FOR ANY
            INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM YOUR USE OF OR
            INABILITY TO USE THE SERVICE, EVEN IF WE HAVE BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
            OUR TOTAL LIABILITY TO YOU FOR ANY CLAIM ARISING FROM OR RELATED TO THE SERVICE SHALL NOT EXCEED
            THE AMOUNTS YOU PAID US IN THE 12 MONTHS PRECEDING THE CLAIM.
          </p>
          <p>
            Nothing in these Terms limits our liability for death or personal injury caused by our negligence,
            fraud or fraudulent misrepresentation, or any liability that cannot be excluded by law.
          </p>

          <h2>10. Indemnification</h2>
          <p>
            You agree to indemnify and hold harmless Nutriflex Systems and its officers, directors, employees,
            and agents from any claims, losses, damages, and expenses (including legal fees) arising from your
            use of the Service or violation of these Terms.
          </p>

          <h2>11. Changes to the Service and Terms</h2>
          <p>
            We may modify or discontinue any part of the Service at any time without notice. We may update
            these Terms from time to time. When we make material changes, we will notify you via the app or
            email. Your continued use after the effective date constitutes acceptance of the updated Terms.
          </p>

          <h2>12. Termination</h2>
          <p>
            You may stop using the Service and delete your account at any time. We may suspend or terminate
            your access immediately if you breach these Terms or if we are required to do so by law. Upon
            termination, your right to use the Service ceases and we may delete your data subject to our
            Privacy Policy.
          </p>

          <h2>13. Governing law and disputes</h2>
          <p>
            These Terms are governed by and construed in accordance with the laws of England and Wales. Any
            dispute arising from these Terms or your use of the Service shall be subject to the exclusive
            jurisdiction of the courts of England and Wales, except where mandatory consumer protection laws
            in your jurisdiction provide otherwise.
          </p>

          <h2>14. Contact</h2>
          <p>
            For questions about these Terms:{' '}
            <a href="mailto:nutriflex.systems@gmail.com">nutriflex.systems@gmail.com</a>
          </p>
        </div>
      </section>
    </div>
  );
}
