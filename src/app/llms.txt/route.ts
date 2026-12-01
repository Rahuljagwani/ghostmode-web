import { getLivePosts, SITE_URL } from "@/lib/blog";

// Picks up scheduled blog posts as they go live.
export const revalidate = 600;

const INTRO = `# Ghost by Renekin AI

> Ghost is a real-time AI copilot for job interviews and meetings, made by Renekin AI. It listens to the interviewer, reads what's on your screen (coding problems, slides, diagrams), and suggests clear, structured answers in seconds. Its window is hidden from screen share in Zoom, Google Meet and Microsoft Teams. Desktop app for macOS 12+ and Windows 10+.

Positioning: the AI interview copilot you don't pay for every month. Pay-as-you-go credits instead of a subscription, for people with a handful of interviews spread over weeks. On Mac and Windows it combines screenshot analysis of coding and system design problems, your resume and job description as context, and live audio of the interviewer's questions.

Key facts:
- Pricing: pay-as-you-go credits, no subscription, nothing auto-renews. Credits never expire. 20 free credits on sign-up. Packs: $10 for 200 credits, $19 for 450, $28 for 750.
- Credit costs: text question 1 credit, screenshot 2 credits, voice question 3 credits. A typical interview uses about 50-60 credits (about $2 on the largest pack).
- Modes: behavioral (STAR answers), technical, coding (approach, code, complexity), system design, and general chat.
- Context: users can add their resume and the job description so answers match their experience.
- Website: https://renekin.com
- Contact: socials@renekin.com

## Product

- [AI Interview Assistant](https://renekin.com/ai-interview-assistant): what Ghost is, how it works in an interview, features, pricing and FAQ.
- [AI Coding Interview Assistant](https://renekin.com/ai-coding-interview-assistant): screenshot a coding problem, get the approach, code, complexity and edge cases.
- [Cluely alternative](https://renekin.com/cluely-alternative): Ghost vs Cluely on screen-share stealth, pricing and features.
- [Final Round AI alternative](https://renekin.com/final-round-ai-alternative): Ghost vs Final Round AI on free-plan live help, pricing, refunds and features.
- [LockedIn AI alternative](https://renekin.com/lockedin-ai-alternative): Ghost vs LockedIn AI on subscription vs one-time credits, refunds, platforms and features.
- [Interview Coder alternative](https://renekin.com/interview-coder-alternative): Ghost vs Interview Coder for coding interviews on free AI help, pricing and refunds.
- [Parakeet AI alternative](https://renekin.com/parakeet-ai-alternative): Ghost vs ParakeetAI on per-question vs per-minute credits, cost per interview, free trial and refunds.
- [Chiku AI alternative](https://renekin.com/chiku-ai-alternative): Ghost vs Chiku AI on per-question vs per-minute billing, rupee prices with GST, unlimited plans, free trial and refunds.
- [AI interview assistant with no subscription](https://renekin.com/ai-interview-assistant-no-subscription): the 4 ways AI interview assistants charge (monthly, per hour, your own API key, pay-as-you-go credits) and what 3 or 10 interviews cost with each.
- [Pricing](https://renekin.com/pricing): free and paid credit packs.
- [FAQ](https://renekin.com/faq): short answers on pricing, credits, screen-share stealth, platforms, features and privacy.
- [Download](https://renekin.com/download): macOS and Windows installers.

## Free tools

- [ATS Resume Checker](https://renekin.com/tools/ats-resume-checker): free ATS match score, missing keywords and format checks for a resume against a job description. No sign-up.
- [Interview Question Predictor](https://renekin.com/tools/interview-question-predictor): paste a job description, get the 10 most likely interview questions with answer tips. No sign-up.
- ["Tell Me About Yourself" Generator](https://renekin.com/tools/tell-me-about-yourself-generator): turn a resume into a 60-90 second answer. No sign-up.
- [Resume Bullet Point Generator](https://renekin.com/tools/resume-bullet-point-generator): rewrite a weak resume line into 3 strong, ATS-friendly bullets. No sign-up.
- [STAR Method Answer Generator](https://renekin.com/tools/star-method-answer-generator): turn a rough story into a STAR answer for behavioral questions. No sign-up.

`;

const COMPANY = `## Company

- [About Renekin AI](https://renekin.com/about)
- [How we write and review our guides](https://renekin.com/how-we-write): editorial policy, sourcing, use of AI, and corrections
- Instagram: https://www.instagram.com/renekin_ai/
- YouTube: https://www.youtube.com/@RenekinAI
- LinkedIn: https://www.linkedin.com/company/renekin-ai/

## Policies

- [Privacy Policy](https://renekin.com/privacy)
- [Terms of Service](https://renekin.com/terms)
`;

export function GET() {
  const guides = getLivePosts()
    .map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.description}`)
    .join("\n");
  return new Response(`${INTRO}## Guides\n\n${guides}\n\n${COMPANY}`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
