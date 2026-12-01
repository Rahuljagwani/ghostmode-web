import { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import FaqSection, { type Faq } from "@/components/FaqSection";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";

const URL = "https://renekin.com/chiku-ai-alternative";

// Chiku AI prices, plans, refund terms and features read from chiku-ai.in (pricing page tabs: Credit Packs, Unlimited,
// Lifetime; homepage; /refunds) on Dec 1, 2026. A 50% promo (code NEWYEAR50) was applied by default, shown as ending in
// about 30 days. Promo prices: Standard 3 h ₹1,199, Pro 7 h ₹1,999, Pro Max 12 h ₹2,999, monthly unlimited ₹3,499,
// quarterly ₹2,333/month (₹6,999 billed), lifetime ₹24,999. Regular prices: ₹2,500, ₹4,000, ₹6,000, ₹7,000/month,
// ₹5,000/month, ₹50,000. All plus 18% GST. Refunds only within 7 days and only if no paid minutes were used.
// The site says there are free minutes to test, but not how many. Recheck before editing, especially after the promo ends.
// Ghost rupee amounts: Razorpay charges USD price x live USD->INR rate (ghostmode-server payments.py); at 92.4 on
// Dec 1, 2026: $10 ≈ ₹925, $19 ≈ ₹1,755, $28 ≈ ₹2,590. A typical interview uses 50 to 60 credits (pricing page FAQ).
export const metadata: Metadata = {
  title: { absolute: "Chiku AI Alternative (2026): Ghost vs Chiku AI" },
  description:
    "Ghost is a Chiku AI alternative that charges per question, not per minute: about ₹175 to ₹280 for a typical interview, with 20 free credits and credits that never expire.",
  keywords: [
    "Chiku AI alternative",
    "Chiku AI alternatives",
    "Ghost vs Chiku AI",
    "Chiku AI pricing",
    "cheaper Chiku AI alternative",
    "AI interview assistant India",
    "AI interview assistant",
  ],
  alternates: { canonical: URL },
  openGraph: {
    url: URL,
    title: "Chiku AI Alternative (2026): Ghost vs Chiku AI",
    description: "Pay per question, not per minute. Compare Ghost and Chiku AI on price per interview, free trial and refunds.",
    images: ["/opengraph-image"],
  },
};

const rows: [string, string, string][] = [
  ["How you pay", "Per question: 1 credit for text, 2 for a screenshot, 3 for voice", "Per minute of AI time, or an unlimited plan"],
  [
    "Cost of a typical 1-hour interview",
    "About ₹175 to ₹280 (50 to 60 credits)",
    "₹250 to ₹400 an hour + 18% GST with the current 50% promo; ₹500 to ₹833 + GST at regular prices",
  ],
  [
    "Smallest purchase",
    "$10 (about ₹925) for 200 credits, about 3 to 4 interviews",
    "3 hours for ₹1,199 + GST with the promo (₹2,500 + GST regular)",
  ],
  ["Unlimited plan", "No: one-time credit packs only", "₹3,499 a month + GST with the promo (₹7,000 regular); quarterly and lifetime plans too"],
  ["Free trial", "20 credits with every feature unlocked", "Free minutes to test (the number isn't shown on the pricing page)"],
  ["Credits expire", "Never", "Never"],
  ["Refunds", "Credits are non-refundable, but every feature can be tried free first", "Within 7 days, only if none of the paid minutes were used"],
  ["Hidden from screen share", "Yes, on every plan including free", "Yes, says it's undetectable on Zoom, Meet and Teams"],
  ["Languages", "Answers in the language of the question, or one you choose", "Real-time transcription in 52+ languages"],
  ["Extras", "Uses your resume and job description; free prep tools on the website", "Diagram answers (Glance), select-a-region answers, \"Desi Mode\" tone, resume builder, job suggestions"],
  ["Payment", "UPI and cards in rupees (Razorpay); PayPal and cards outside India", "Cards, UPI and net banking, in rupees plus 18% GST"],
];

const faqs: Faq[] = [
  {
    q: "What is the best Chiku AI alternative?",
    a: "If you want to pay per question instead of per minute, Ghost by Renekin AI is a strong Chiku AI alternative. A typical interview costs about ₹175 to ₹280 in credits, you start with 20 free credits with every feature unlocked, and credits never expire. It runs as a desktop app on macOS and Windows and stays hidden from screen share.",
  },
  {
    q: "How much does Chiku AI cost?",
    a: "As listed on chiku-ai.in on December 1, 2026, with a 50% promo applied: 3 hours for ₹1,199, 7 hours for ₹1,999 and 12 hours for ₹2,999, plus 18% GST. Regular prices are ₹2,500, ₹4,000 and ₹6,000. Unlimited plans start at ₹3,499 a month with the promo (₹7,000 regular). Check chiku-ai.in for current prices.",
  },
  {
    q: "Is Ghost cheaper than Chiku AI?",
    a: "For most interviews, yes. Chiku AI charges for every minute of AI time, which works out to ₹250 to ₹400 an hour plus GST with its current promo and ₹500 to ₹833 plus GST at regular prices. Ghost charges only when you ask something; a typical interview uses 50 to 60 credits, about ₹175 to ₹280.",
  },
  {
    q: "Why pay per question instead of per minute?",
    a: "Interviews include introductions, your own answers and the interviewer explaining the role. Per-minute billing charges for all of that time. Per-question billing only charges when you actually need help, so quiet stretches cost nothing.",
  },
  {
    q: "Can I pay for Ghost with UPI?",
    a: "Yes. In India, Ghost takes payment in rupees through Razorpay, with UPI, debit cards and credit cards. Outside India, you can pay with PayPal or a card.",
  },
  {
    q: "When is Chiku AI a better choice than Ghost?",
    a: "If you want an unlimited plan for heavy daily use, answers drawn as diagrams, a resume builder, a casual Indian-English answer style, or a refund window for unused minutes, Chiku AI offers those. If you want to pay only for the questions you ask, Ghost is the better fit.",
  },
];

const link = "text-sky-600 underline underline-offset-2 hover:text-sky-700";

export default function ChikuAiAlternativePage() {
  return (
    <div className="-mt-16">
      {/* Hero */}
      <section className="bg-gradient-to-b from-sky-400 via-sky-300 to-sky-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-32 sm:pt-40 pb-12 sm:pb-16 text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-white/85 mb-4">Chiku AI alternative</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.1] drop-shadow-sm text-balance">
            Pay per question, not per minute.
          </h1>
          <p className="mt-5 sm:mt-6 text-base sm:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            Ghost by Renekin AI is a Chiku AI alternative that only charges when you ask for help, so a typical interview
            costs about ₹175 to ₹280. Pay with UPI. Credits never expire.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/download"
              className="inline-flex items-center gap-2 bg-white text-gray-800 px-7 py-3.5 rounded-full font-semibold text-base sm:text-lg shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all"
            >
              Try Ghost free
              <Icon icon={ArrowRight02Icon} size={20} />
            </Link>
            <Link href="/pricing" className="text-white/90 hover:text-white font-medium transition-colors">
              See pricing
            </Link>
          </div>
          <p className="mt-5 text-sm font-medium text-white/85">20 free credits · macOS &amp; Windows · UPI accepted · No subscription</p>
        </div>
      </section>

      {/* Short answer */}
      <section className="bg-gradient-to-b from-sky-100 to-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16">
          <div className="rounded-2xl border border-sky-200 bg-white p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">The short answer</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Chiku AI and Ghost both sell credits that never expire, but they count differently. Chiku AI charges for
              every minute of AI time: <strong className="text-gray-900">₹250 to ₹400 an hour plus GST</strong> with its
              current 50% promo, and double that at regular prices. Ghost charges per question, so a typical interview
              costs <strong className="text-gray-900">about ₹175 to ₹280</strong>. If you want to pay only for the help
              you use, Ghost is cheaper. If you want an unlimited plan, diagram answers or a resume builder, Chiku AI
              covers more.
            </p>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">Ghost vs Chiku AI</h2>
          <div className="-mx-4 sm:mx-0 overflow-x-auto">
            <table className="w-full border-collapse text-left text-[13px] sm:text-base">
              <thead>
                <tr className="border-b-2 border-gray-200 text-gray-900">
                  <th className="py-3 pl-4 pr-2 font-semibold w-[28%]" />
                  <th className="py-3 px-3 font-semibold bg-sky-50 text-sky-800">Ghost</th>
                  <th className="py-3 pl-3 pr-4 font-semibold">Chiku AI</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([label, ghost, chiku]) => (
                  <tr key={label} className="border-t border-gray-100 align-top">
                    <td className="py-3 pl-4 pr-3 font-semibold text-gray-900">{label}</td>
                    <td className="py-3 px-3 bg-sky-50/60 text-gray-800">{ghost}</td>
                    <td className="py-3 pl-3 pr-4 text-gray-600">{chiku}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-gray-500">
            Chiku AI prices, plans, refund terms and features are from{" "}
            <a href="https://www.chiku-ai.in/pricing" target="_blank" rel="nofollow noopener noreferrer" className="underline">
              Chiku AI&apos;s website
            </a>{" "}
            as of December 1, 2026, when a 50% promo was running, and may change. Ghost is priced in US dollars and
            charged in rupees at the current exchange rate, so rupee amounts are approximate. Ghost&apos;s
            per-interview cost assumes a typical interview uses 50 to 60 credits.
          </p>
        </div>
      </section>

      {/* Why switch */}
      <section className="bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Why people look for a Chiku AI alternative</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Paying for minutes, not answers</h3>
              <p className="text-gray-600 leading-relaxed">
                In a one-hour interview, much of the time is introductions, your own answers and the interviewer
                explaining the role. Per-minute billing charges for all of it. Ghost only charges when you ask it
                something, so the quiet stretches cost nothing.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">A smaller first purchase</h3>
              <p className="text-gray-600 leading-relaxed">
                Ghost&apos;s smallest pack is about ₹925 for 200 credits, enough for 3 to 4 interviews, and you can try
                every feature with 20 free credits before paying anything.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Answers built from your own background</h3>
              <p className="text-gray-600 leading-relaxed">
                Ghost uses your resume and the job description in every answer, has answer styles for behavioral (STAR),
                technical and coding rounds, and reads coding problems straight from a screenshot. It also answers
                questions on any topic, from system design to finance or healthcare.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cost example */}
      <section className="bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-5">What 5 one-hour interviews cost</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-gray-200 p-6">
              <p className="text-sm font-semibold text-gray-500 mb-1">Chiku AI, regular price</p>
              <p className="text-4xl font-bold text-gray-900">₹4,720</p>
              <p className="text-sm text-gray-500 mt-2">Pro pack, 7 hours: ₹4,000 + GST</p>
            </div>
            <div className="rounded-2xl border border-gray-200 p-6">
              <p className="text-sm font-semibold text-gray-500 mb-1">Chiku AI, with the 50% promo</p>
              <p className="text-4xl font-bold text-gray-900">₹2,359</p>
              <p className="text-sm text-gray-500 mt-2">Pro pack, 7 hours: ₹1,999 + GST</p>
            </div>
            <div className="rounded-2xl border-2 border-sky-400 bg-sky-50 p-6">
              <p className="text-sm font-semibold text-sky-700 mb-1">Ghost</p>
              <p className="text-4xl font-bold text-gray-900">≈ ₹1,755</p>
              <p className="text-sm text-gray-600 mt-2">$19 pack: 450 credits, enough for about 7 interviews</p>
            </div>
          </div>
          <p className="mt-6 text-gray-600 leading-relaxed">
            Comparing more tools? See our{" "}
            <Link href="/blog/ai-interview-copilot-pricing" className={link}>
              AI interview copilot pricing comparison
            </Link>{" "}
            and the{" "}
            <Link href="/parakeet-ai-alternative" className={link}>Parakeet AI</Link>,{" "}
            <Link href="/final-round-ai-alternative" className={link}>Final Round AI</Link>,{" "}
            <Link href="/lockedin-ai-alternative" className={link}>LockedIn AI</Link>,{" "}
            <Link href="/interview-coder-alternative" className={link}>Interview Coder</Link> and{" "}
            <Link href="/cluely-alternative" className={link}>Cluely</Link> alternative pages.
          </p>
        </div>
      </section>

      {/* When Chiku fits */}
      <section className="bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">When Chiku AI might suit you better</h2>
          <p className="text-gray-600 leading-relaxed">
            Chiku AI has unlimited monthly, quarterly and lifetime plans, which can work out cheaper if you use it for
            many hours every week. It also draws answers as diagrams, lets you select one part of the screen to answer,
            offers a casual Indian-English answer style, includes a resume builder, and refunds purchases within 7 days
            if no paid minutes were used. If those matter most, it may suit you better. Ghost doesn&apos;t have an
            unlimited plan or a resume builder; you can prepare with our{" "}
            <Link href="/tools" className={link}>
              free interview tools
            </Link>{" "}
            instead. If you want to pay only for the questions you ask, Ghost is built for that.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-4 sm:px-6 pb-16 sm:pb-20 pt-2">
        <FaqSection faqs={faqs} />
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-sky-400 to-sky-500">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Switch from Chiku AI in 2 minutes</h2>
          <p className="text-white/85 mb-8 max-w-lg mx-auto">
            Download Ghost, sign in, add your resume, and you&apos;re ready. 20 free credits, no card needed.
          </p>
          <Link
            href="/download"
            className="inline-flex items-center gap-2 bg-white text-gray-800 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full font-semibold text-base sm:text-lg shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all"
          >
            Download Ghost
            <Icon icon={ArrowRight02Icon} size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
