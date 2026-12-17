"""Diagrams for the Dec 17, 2026 to Jan 5, 2027 posts. Run from design/blog: python3 diagrams_2027.py"""

from diagram import Diagram, COLORS
from diagrams_dec1_15 import chain, columns


def bars(d, rows, top, y0=230, gap=120, x0=520, width=880):
    """Horizontal bars: (label, value, text, color)."""
    for i, (label, value, text, color) in enumerate(rows):
        y = y0 + i * gap
        fill, stroke, ink = COLORS[color]
        w = max(8, width * value / top)
        d.note(x0 - 24, y + 45, label, size=26, anchor="end", weight=600)
        d.parts.append(f'<rect x="{x0}" y="{y}" width="{w}" height="70" rx="10" fill="{fill}" stroke="{stroke}" stroke-width="3"/>')
        d.note(x0 + w + 18, y + 45, text, size=26, weight=700, color=ink)


def cols(slug, name, title, sub, items, note=None, size=30):
    d = Diagram(title, sub)
    columns(d, items, size=size)
    if note:
        d.note(80, 690, note, size=26, weight=600)
    d.save(slug, name)


def steps(slug, name, title, sub, items, note=None, **kw):
    d = Diagram(title, sub)
    chain(d, items, **kw)
    if note:
        d.note(80, 610, note, size=26, weight=600)
    d.save(slug, name)


SIX = dict(y=300, w=210, gap=36, size=26)
FOUR = dict(y=300, w=320, gap=53, size=30)

if __name__ == "__main__":
    cols("best-ai-interview-assistant-2027", "pick", "Which AI interview assistant fits you?", "Start from how often you interview",
         [("Ghost", ["a few interviews,", "no subscription", "", "from $10 once"], "green"), ("Final Round AI", ["interviews every", "week for months", "", "$300 a year"], "sky"),
          ("ParakeetAI", ["you want to use", "a phone", "", "free sessions"], "violet"), ("Cluely", ["all meetings,", "not just interviews", "", "free plan, limited"], "amber")],
         "Checked Dec 17, 2026. Always check the company's rules on AI first.", size=28)

    d = Diagram("How MCP fits together", "One client per server, inside the host app")
    d.parts.append('<rect x="80" y="210" width="560" height="500" rx="20" fill="#f8fafc" stroke="#64748b" stroke-width="3"/>')
    d.text(360, 260, "Host: the AI app", size=30, weight=700)
    for i, (srv, sub, c) in enumerate([("Files server", "local, over stdio", "green"), ("Tickets server", "remote, over HTTP", "violet"), ("Database server", "remote, over HTTP", "amber")]):
        y = 300 + i * 135
        d.box(150, y, 420, 100, f"Client {i + 1}", color="sky", size=28)
        d.box(980, y, 520, 100, srv, sub, c, size=28)
        d.arrow(574, y + 50, 974, y + 50, both=True)
    d.text(775, 270, "JSON-RPC requests", size=24, weight=600, color="#475569")
    d.note(80, 780, "Servers expose tools (actions), resources (data) and prompts (templates).", size=26, weight=600)
    d.save("mcp-interview-questions", "architecture")

    cols("companies-that-allow-ai-in-interviews", "policies", "Three kinds of AI policy", "Find out which one applies before the interview",
         [("Bring your own", ["use your normal", "AI tools", "", "example: Canva"], "green"), ("Use ours", ["only the assistant", "in the platform", "", "example: Meta"], "sky"),
          ("No AI", ["live interviews are", "you alone", "", "example: Anthropic"], "red")], "Not written down? Ask the recruiter. It's a normal question.")

    d = Diagram("What the model sees", "Prompt engineering improves one part. Context engineering manages all of it.")
    for i, (l, s, c) in enumerate([("Instructions", "the prompt you write", "sky"), ("Tool definitions", "what the model can call", "violet"), ("Retrieved documents", "facts for this question", "green"),
                                  ("History and notes", "earlier steps, summarised", "amber"), ("User's message", "the question itself", "gray")]):
        y = 200 + i * 105
        fill, stroke, ink = COLORS[c]
        d.parts.append(f'<rect x="80" y="{y}" width="900" height="88" rx="14" fill="{fill}" stroke="{stroke}" stroke-width="3"/>')
        d.text(110, y + 54, l, size=28, weight=700, anchor="start", color=ink)
        d.text(500, y + 54, s, size=24, anchor="start", color=ink)
    d.note(1005, 254, "Prompt engineering", size=27, weight=700, color="#0c4a6e")
    d.parts.append('<path d="M 1280 205 L 1305 205 L 1305 705 L 1280 705" fill="none" stroke="#64748b" stroke-width="3"/>')
    d.note(1330, 440, "Context", size=28, weight=700)
    d.note(1330, 476, "engineering", size=28, weight=700)
    d.note(1330, 516, "covers all of it", size=24)
    d.save("context-engineering-vs-prompt-engineering", "context-window")

    d = Diagram("What Final Round AI costs upfront", "Three months costs almost as much as a full year")
    bars(d, [("1 month", 150, "$150", "sky"), ("3 months", 250, "$250", "amber"), ("12 months", 300, "$300", "green")], 300, gap=130)
    d.note(80, 690, "From finalroundai.com/subscription, December 17, 2026.", size=24)
    d.save("final-round-ai-vs-parakeet-ai", "final-round-cost")

    cols("claude-code-interview-questions", "features", "Which Claude Code feature for which job?", "Five features, five different jobs",
         [("CLAUDE.md", ["guidance and", "conventions"], "sky"), ("Hooks", ["rules that must", "always run"], "red"), ("Skills", ["repeatable", "tasks"], "violet"),
          ("Subagents", ["side work,", "own context"], "amber"), ("MCP", ["outside tools", "and data"], "green")], "CLAUDE.md asks. A hook enforces.", size=28)

    cols("best-ai-mock-interview-tools-2027", "match", "Match the practice to your weak spot", "Pay only when you need something specific",
         [("Voice chatbot", ["behavioral", "questions", "", "free"], "green"), ("Speaking coach", ["pace, filler", "words, delivery", "", "e.g. Yoodli"], "sky"),
          ("Full course", ["first interview", "in years", "", "e.g. Big Interview"], "violet"), ("A real person", ["technical and", "senior rounds"], "amber")], "Always answer out loud. Typing hides rambling.", size=28)

    d = Diagram("US software job postings: recovering, not back yet", "Indeed index, February 2020 = 100")
    bars(d, [("February 2020", 100, "100", "gray"), ("June 2026", 72.5, "about 72.5", "amber"), ("November 2026", 82, "82", "green")], 110, gap=130)
    d.note(80, 690, "Senior roles made up 71% of the growth from May 2025 to May 2026. Source: Indeed Hiring Lab.", size=24)
    d.save("software-engineer-job-market-2027", "market")

    d = Diagram("Cost per interview on the $150 monthly plan", "It only makes sense if you interview a lot that month")
    bars(d, [("2 interviews", 75, "$75 each", "red"), ("5 interviews", 30, "$30 each", "amber"), ("10 interviews", 15, "$15 each", "green")], 80, gap=130)
    d.note(80, 690, "Final Round AI monthly plan, December 17, 2026.", size=24)
    d.save("is-final-round-ai-worth-it", "cost-per-interview")

    steps("ai-engineer-roadmap-2027", "roadmap", "AI engineer roadmap for 2027", "Six months at about 10 hours a week",
          [("1. Software", ["Python, APIs,", "SQL, Git"], "gray"), ("2. LLM APIs", ["prompts,", "valid JSON"], "sky"), ("3. RAG", ["search,", "citations"], "violet"),
           ("4. Evals", ["test sets,", "scores"], "red"), ("5. Agents", ["tools, MCP,", "approvals"], "amber"), ("6. Production", ["cost, speed,", "security"], "green")],
          "Start applying after month 4: two projects and an eval are enough to begin.", **SIX)

    cols("interview-coder-vs-cluely", "choose", "Interview Coder or Cluely?", "Start with what you'll use it for",
         [("Interview Coder", ["coding and system", "design rounds", "", "monthly or lifetime"], "sky"), ("Cluely", ["all meetings,", "notes and calls", "", "hiding costs extra"], "violet"),
          ("Pay per use", ["two or three", "interviews", "", "e.g. Ghost, from $10"], "green")], "Prices differ by country, so check the checkout page.")

    steps("best-free-ats-resume-checker-2027", "use-it", "How to use an ATS checker", "Two rounds of fixes is enough",
          [("Compare", ["with the full", "job description"], "sky"), ("Add", ["missing skills you", "really have"], "green"), ("Fix", ["one column,", "standard headings"], "amber"), ("Stop", ["80 to 95 rarely", "matters"], "gray")],
          "The score finds gaps. It doesn't predict whether you'll be rejected.", **FOUR)

    cols("can-interviewers-tell-if-you-use-ai", "visibility", "What each interview type can see", "The exact list depends on the platform and its settings",
         [("Video call", ["your camera,", "your voice,", "what you share"], "green"), ("Coding platform", ["often typing, pasted", "text and leaving", "the tab"], "amber"),
          ("Proctored test", ["possibly webcam,", "full screen", "and room"], "red")], "In every type, follow-up questions reveal answers you don't understand.")

    steps("ai-coding-interview-2027", "loop", "The AI coding interview loop", "Repeat it for every change, out loud",
          [("Understand", ["read code,", "run tests"], "gray"), ("Plan", ["small steps"], "sky"), ("Ask", ["one change", "at a time"], "violet"), ("Read", ["every line"], "amber"),
           ("Test", ["edge cases", "too"], "red"), ("Explain", ["why you", "trust it"], "green")], "Never accept code you can't explain.", **SIX)

    steps("software-engineer-new-grad-2027", "timeline", "New grad plan, January to June 2027", "Adjust the dates to your graduation",
          [("January", ["fix resume,", "finish one project"], "sky"), ("February-March", ["10-15 applications", "a week, practise"], "violet"), ("April-May", ["interviews, weekly", "mocks, follow-ups"], "amber"), ("June", ["compare offers,", "keep applying"], "green")],
          "No replies after 8 weeks? Change your resume and your targets.", **FOUR)

    steps("tech-interview-prep-plan-2027", "plan", "30-day tech interview plan", "One to two hours a day",
          [("Week 1", ["find your gaps,", "write 6 stories"], "gray"), ("Week 2", ["coding patterns,", "start applying"], "sky"), ("Week 3", ["system design,", "AI-assisted coding"], "violet"), ("Week 4", ["4 full mocks,", "fix weak spots"], "green")],
          "Do a mock on day 1, before you study. It shows what to work on.", **FOUR)

    d = Diagram("How to spend 45 minutes", "System design interview")
    x = 80
    for label, mins, c in [("Requirements", 5, "gray"), ("Scale, API", 5, "sky"), ("Main design", 10, "violet"), ("Deep dives", 20, "amber"), ("Failures", 5, "red")]:
        w = 1440 * mins / 45
        fill, stroke, ink = COLORS[c]
        d.parts.append(f'<rect x="{x + 3}" y="320" width="{w - 6}" height="170" rx="12" fill="{fill}" stroke="{stroke}" stroke-width="3"/>')
        d.text(x + w / 2, 398, label, size=20 if mins == 5 else 30, weight=700, color=ink)
        d.text(x + w / 2, 440, f"{mins} min", size=24, color=ink)
        x += w
    d.note(80, 600, "Deep dives decide your level. Pick two or three hard parts and explain the trade-offs.", size=26, weight=600)
    d.save("system-design-interview-questions-2027", "time")

    d = Diagram("What AI engineer job posts ask for", "Share of 390 job posts that mention each skill, 2026")
    bars(d, [("Evaluation", 56, "56%", "green"), ("Agents", 50, "50%", "sky"), ("RAG experience", 26, "26%", "violet")], 65, gap=130)
    d.note(80, 690, "Source: study reported by KDnuggets, 2026.", size=24)
    d.save("ai-skills-software-engineers-2027", "demand")

    cols("using-work-laptop-for-interview", "risks", "What a company may see on a work device", "It depends on the company, so assume it could be seen",
         [("Websites", ["pages and", "meeting links"], "red"), ("Apps", ["what you install", "and open"], "amber"), ("Accounts", ["work calendar", "and email"], "violet"), ("Network", ["traffic on office", "Wi-Fi or VPN"], "sky")],
         "Private browsing doesn't hide these. Use your own device and your own internet.")

    steps("how-to-prepare-for-interview-in-3-days", "plan", "Prepare for an interview in 3 days", "About three hours a day",
          [("Day 1", ["the job, the company,", "likely questions"], "sky"), ("Day 2", ["your introduction", "and six stories"], "violet"), ("Day 3", ["full rehearsal,", "setup, then rest"], "green")],
          "Say every answer aloud at least twice.", y=300, w=430, gap=75, size=34)
    print("done")
