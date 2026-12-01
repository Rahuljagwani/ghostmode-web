import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Renekin AI privacy policy — how we handle your data, what we collect, and your rights.",
  alternates: { canonical: "https://renekin.com/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-8 md:p-12 shadow-xl">
      <h1 className="text-4xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
      <p className="text-gray-500 text-sm mb-10">Last updated: November 24, 2026</p>

      <div className="prose prose-gray max-w-none space-y-8 text-gray-600 text-sm leading-relaxed [&_h2]:text-gray-900 [&_strong]:text-gray-900 [&_a]:text-sky-600 [&_a]:underline">
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">1. Introduction</h2>
          <p>
            Renekin AI (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) operates the Renekin AI website (renekin.com)
            and the Ghost desktop application. This Privacy Policy explains how we collect, use,
            and protect your information when you use our services.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">2. Information We Collect</h2>
          <h3 className="text-base font-medium text-gray-900 mb-2">Account Information</h3>
          <p>When you create an account, we collect your name, email address, and password (hashed). If you sign in with Google, we receive your name and email from Google.</p>

          <h3 className="text-base font-medium text-gray-900 mb-2 mt-4">How You Found Us</h3>
          <p>
            When you sign up on our website, we record how you first arrived: the campaign tags on the link you
            followed (if any), the name of the site that sent you (for example google.com, not the page or search),
            and the first page you visited. This is kept in your browser until you sign up and is not sent anywhere
            before then. We use it only to learn which channels bring people to Ghost.
          </p>

          <h3 className="text-base font-medium text-gray-900 mb-2 mt-4">Usage Data</h3>
          <p>We collect aggregated usage statistics such as the number of screenshots taken, voice queries, and text queries to display in your dashboard and manage credit balances.</p>

          <h3 className="text-base font-medium text-gray-900 mb-2 mt-4">Query Logs</h3>
          <p>
            For each request we keep a log entry with the time, the type of request, the credits used, and the
            text of your typed question or the transcript of your voice question. We use these logs to operate the
            service, troubleshoot problems, prevent abuse and improve Ghost. Query logs are linked to your account
            and are deleted when you delete your account or ask us to remove them.
          </p>

          <h3 className="text-base font-medium text-gray-900 mb-2 mt-4">Payment Information</h3>
          <p>Payments are processed by PayPal and Razorpay. We do not store your credit card details. We only store transaction records (amount, plan, status).</p>

          <h3 className="text-base font-medium text-gray-900 mb-2 mt-4">Screenshots and Voice Data</h3>
          <p>
            Screenshots and voice recordings are sent to our server solely to process your AI query.
            They are forwarded to the AI provider (Anthropic Claude) for analysis and are
            <strong className="text-gray-900"> not stored on our servers</strong> after the response is generated.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">3. How We Use Your Information</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>To provide and maintain our services</li>
            <li>To manage your account and credit balance</li>
            <li>To process payments</li>
            <li>To process your AI queries (screenshots, voice, text)</li>
            <li>To send important service updates</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">4. Third-Party Services</h2>
          <p>We use the following third-party services:</p>
          <ul className="list-disc list-inside space-y-1">
            <li><strong className="text-gray-900">Anthropic (Claude):</strong> AI processing for queries</li>
            <li><strong className="text-gray-900">Groq:</strong> Speech-to-text transcription</li>
            <li><strong className="text-gray-900">PayPal:</strong> International payment processing</li>
            <li><strong className="text-gray-900">Razorpay:</strong> Payment processing</li>
            <li><strong className="text-gray-900">Google OAuth:</strong> Authentication</li>
            <li>
              <strong className="text-gray-900">Cloudflare Turnstile:</strong> Checks that sign-ups and free-tool
              requests come from a person, not a bot. It reads technical signals from your browser and does not
              use cookies for advertising.
            </li>
          </ul>
          <p className="mt-2">Each provider has their own privacy policy governing how they handle data.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">5. Data Retention</h2>
          <p>
            Account data and query logs are retained as long as your account is active. Screenshots and voice
            recordings are processed in real-time and not persisted. Payment records are retained
            for accounting and legal purposes.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">6. Data Security</h2>
          <p>
            We use industry-standard security measures including encrypted connections (HTTPS/TLS),
            hashed passwords, and secure token-based authentication. However, no method of transmission
            over the internet is 100% secure.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">7. Your Rights</h2>
          <p>You have the right to:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Access the personal data we hold about you</li>
            <li>Request correction of inaccurate data</li>
            <li>Request deletion of your account and associated data</li>
            <li>Export your data</li>
          </ul>
          <p className="mt-2">To exercise any of these rights, contact us at the email below.</p>
        </section>

        <section id="cookies" className="scroll-mt-24">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">8. Cookies &amp; Local Storage</h2>
          <p className="mb-3">
            <strong>Essential (always on):</strong> we use your browser&apos;s local storage to keep you
            signed in, to remember your cookie choice, and, if you arrive through a referral link, to
            remember that referral code for up to 30 days so the right bonus is applied when you sign up, and to
            remember how you first found us for up to 90 days (see &quot;How You Found Us&quot; above).
            The site can&apos;t work properly without these.
          </p>
          <p className="mb-3">
            <strong>Analytics (only with your consent):</strong> if you click &quot;Accept&quot; on the
            cookie banner, we load Google Analytics and PostHog to understand how the site is used, for
            example which pages are visited and whether the demo video is played. These set cookies or
            local storage such as <code>_ga</code> and <code>ph_*</code>. If you click &quot;Reject&quot;,
            neither is loaded.
          </p>
          <p>
            You can change your choice at any time using &quot;Cookie settings&quot; in the website
            footer. Payments are handled by Razorpay, which may set its own cookies when you open checkout.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">9. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify you of any changes
            by posting the new policy on this page and updating the &quot;Last updated&quot; date.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">10. Contact</h2>
          <p>
            If you have any questions about this Privacy Policy, contact us at:{" "}
            <a href="mailto:support@renekin.com" className="text-sky-600 hover:text-sky-700 transition">
              support@renekin.com
            </a>
          </p>
        </section>
      </div>
      </div>
    </div>
  );
}
