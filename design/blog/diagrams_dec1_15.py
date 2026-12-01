"""Diagrams for the Dec 1-15, 2026 posts. Run from design/blog: python3 diagrams_dec1_15.py"""

from diagram import Diagram, COLORS


def chain(d, items, y=300, w=250, h=190, gap=40, x0=80, size=28):
    """Boxes left to right with arrows between them."""
    x = x0
    for i, (label, sub, color) in enumerate(items):
        d.box(x, y, w, h, label, sub, color, size=size)
        if i < len(items) - 1:
            d.arrow(x + w + 2, y + h / 2, x + w + gap - 4, y + h / 2)
        x += w + gap


def columns(d, items, y=230, h=380, size=30):
    n = len(items)
    gap = 30
    w = (1440 - gap * (n - 1)) / n
    x = 80
    for label, sub, color in items:
        d.box(x, y, w, h, label, sub, color, size=size)
        x += w + gap


def cap():
    d = Diagram("CAP: what happens during a network partition", "The link between two replicas breaks. A client writes to one side. What does the other side answer?")
    d.box(120, 260, 340, 160, "Replica A", ["gets the new write"], "sky", size=32)
    d.box(1140, 260, 340, 160, "Replica B", ["still has old data"], "sky", size=32)
    d.parts.append('<line x1="470" y1="340" x2="1130" y2="340" stroke="#dc2626" stroke-width="4" stroke-dasharray="14 10"/>')
    d.text(800, 325, "partition: A and B can't talk", size=24, weight=700, color="#dc2626")
    d.box(200, 520, 560, 200, "Choose consistency (CP)", ["B refuses reads and writes", "until it can sync.", "Correct, but unavailable."], "violet", size=30)
    d.box(840, 520, 560, 200, "Choose availability (AP)", ["B answers with old data.", "Always up, but", "briefly inconsistent."], "green", size=30)
    d.note(200, 790, "PACELC adds: even with no partition, you trade latency (L) against consistency (C).", size=24, weight=600)
    d.save("cap-theorem-explained", "partition")


def attention():
    d = Diagram("Self-attention in one picture", "Every token looks at every other token and takes a weighted mix of their values")
    chain(d, [("Tokens", ["\"the cat sat\"", "as embeddings"], "gray"),
              ("Q, K, V", ["three learned", "projections"], "sky"),
              ("Scores", ["Q x K^T / sqrt(d)", "then softmax"], "amber"),
              ("Weighted sum", ["weights x V", "per token"], "violet"),
              ("Output", ["context-aware", "token vectors"], "green")], w=250, gap=47, size=28)
    d.note(80, 600, "Multi-head: run this several times in parallel with different projections, then combine.", size=26, weight=600)
    d.note(80, 650, "Cost grows with the square of the sequence length, which is why long context is expensive.", size=26)
    d.save("transformer-interview-questions", "self-attention")


def online_setup():
    d = Diagram("Online interview setup checklist", "Fix these the day before, not five minutes before")
    columns(d, [("Camera", ["at eye level", "face lit from the", "front, not behind"], "sky"),
                ("Audio", ["headphones or", "earphones with mic", "no echo, no fan"], "violet"),
                ("Network", ["cable or close", "to the router", "phone hotspot ready"], "amber"),
                ("Screen", ["close extra tabs", "and notifications", "share one window"], "green")])
    d.note(80, 690, "Do a 2-minute test call on the same app (Zoom, Meet or Teams) you'll use in the interview.", size=26, weight=600)
    d.save("online-interview-tips", "checklist")


def ride_hailing():
    d = Diagram("Ride-hailing: high-level design", "Drivers stream locations; matching searches nearby cells; the trip service owns the ride")
    d.box(60, 220, 260, 120, "Driver app", ["location every", "few seconds"], "gray", size=28)
    d.box(60, 520, 260, 120, "Rider app", ["request a ride"], "gray", size=28)
    d.box(440, 220, 320, 130, "Location service", ["latest position", "by geo cell"], "sky", size=28)
    d.box(440, 520, 320, 130, "Matching service", ["nearby drivers,", "rank, offer"], "violet", size=28)
    d.box(900, 520, 300, 130, "Trip service", ["state machine,", "pricing"], "amber", size=28)
    d.box(1280, 520, 260, 130, "Trip DB", ["trips, payments"], "green", size=28)
    d.box(900, 220, 300, 130, "Geo index", ["in-memory,", "geohash / H3"], "green", size=28)
    d.arrow(322, 280, 436, 285)
    d.arrow(762, 285, 896, 285)
    d.arrow(322, 580, 436, 585)
    d.arrow(600, 516, 600, 354, "nearby?", label_dx=60, label_dy=0)
    d.arrow(762, 585, 896, 585, "accepted")
    d.arrow(1202, 585, 1276, 585)
    d.note(60, 760, "Most traffic is location writes. Keep them in memory with a short TTL, not in the trip database.", size=24, weight=600)
    d.save("ride-hailing-system-design", "architecture")


def mlops():
    d = Diagram("The MLOps loop", "A model is never done: monitoring feeds the next round of data and training")
    items = [("Data", ["versioned,", "validated"], "gray"), ("Train", ["tracked runs,", "same code"], "sky"),
             ("Evaluate", ["offline metrics,", "slices"], "amber"), ("Register", ["versioned", "model"], "violet"),
             ("Deploy", ["canary or", "shadow first"], "green"), ("Monitor", ["drift, quality,", "latency"], "red")]
    chain(d, items, y=300, w=210, gap=36, size=26)
    d.path("M 1450 495 C 1450 640 160 640 160 495", "retrain on new data", at=(800, 640))
    d.save("mlops-interview-questions", "loop")


def explain_project():
    d = Diagram("How to explain a project in 2 minutes", "Interviewers care most about your decisions, not the full feature list")
    chain(d, [("Context", ["what and", "for whom"], "gray"), ("Problem", ["why it", "mattered"], "sky"),
              ("Your role", ["what you", "owned"], "violet"), ("Decisions", ["trade-offs", "you made"], "amber"),
              ("Result", ["numbers,", "impact"], "green"), ("Learned", ["what you'd", "change"], "red")],
          y=300, w=210, gap=36, size=28)
    d.note(80, 600, "Spend the most time on Decisions: the options you considered and why you chose one.", size=26, weight=600)
    d.save("how-to-explain-your-project-in-interview", "structure")


def load_balancing():
    d = Diagram("Load balancing algorithms", "Pick based on how even your requests are, and whether a user must stick to one server")
    columns(d, [("Round robin", ["next server", "in turn", "", "simple; fine when", "requests are similar"], "gray"),
                ("Least connections", ["fewest active", "requests", "", "good for uneven or", "long requests"], "sky"),
                ("Power of two", ["pick 2 at random,", "use the less busy", "", "near-optimal,", "cheap at scale"], "violet"),
                ("Consistent hash", ["same key, same", "server", "", "caches and", "sticky sessions"], "green")], size=28)
    d.note(80, 690, "Add health checks either way: send nothing to a server that fails them.", size=26, weight=600)
    d.save("load-balancing-algorithms", "algorithms")


def roles():
    d = Diagram("AI engineer vs ML engineer vs data scientist", "Overlapping roles, different daily work")
    columns(d, [("AI engineer", ["builds products on", "LLMs and APIs", "", "RAG, agents, evals,", "prompts, latency"], "sky"),
                ("ML engineer", ["trains and serves", "models in production", "", "pipelines, MLOps,", "scaling, monitoring"], "violet"),
                ("Data scientist", ["answers business", "questions with data", "", "analysis, experiments,", "statistics, models"], "amber")], size=30)
    d.note(80, 690, "Interviews follow the work: system design and evals; ML systems and pipelines; stats, SQL and case studies.", size=24, weight=600)
    d.save("ai-engineer-vs-ml-engineer-vs-data-scientist", "roles")


def follow_up():
    d = Diagram("When to send what after an interview", "Short, specific and polite every time")
    chain(d, [("Same day", ["thank-you email,", "one specific detail"], "green"),
              ("After the date", ["they gave you, or", "5-7 working days"], "sky"),
              ("One more", ["about a week later,", "then stop"], "amber"),
              ("Any outcome", ["reply graciously,", "keep the door open"], "violet")], y=300, w=320, gap=53, size=30)
    d.save("follow-up-email-after-interview", "timeline")


def bloom():
    d = Diagram("Bloom filter: a tiny set that never misses", "k hash functions set k bits; a lookup checks the same bits")
    n = 16
    x0, y0, cell = 180, 330, 78
    on = {1, 4, 7, 10, 13}
    for i in range(n):
        fill, stroke, ink = COLORS["green"] if i in on else COLORS["gray"]
        d.parts.append(f'<rect x="{x0 + i * cell}" y="{y0}" width="{cell - 8}" height="{cell - 8}" rx="8" fill="{fill}" stroke="{stroke}" stroke-width="3"/>')
        d.text(x0 + i * cell + 35, y0 + 48, "1" if i in on else "0", size=28, weight=700, color=ink)
    d.text(180, 290, "add(\"alice\") sets bits 1, 7, 13", size=24, anchor="start", mono=True)
    d.text(180, 480, "check(\"bob\") reads bits 4, 7, 10: all 1, so \"maybe\" (could be a false positive)", size=24, anchor="start", mono=True)
    d.text(180, 530, "check(\"carol\") reads bits 2, 7, 13: bit 2 is 0, so \"definitely not\"", size=24, anchor="start", mono=True)
    d.note(180, 640, "No false negatives. False positives fall as you add bits; deleting needs a counting variant.", size=26, weight=600)
    d.save("bloom-filter-explained", "bits")


def genai_projects():
    d = Diagram("Generative AI projects by level", "Each step adds one thing employers look for")
    columns(d, [("Starter", ["RAG over your", "own documents", "", "+ citations", "+ simple eval set"], "green"),
                ("Intermediate", ["tool-using assistant", "for one workflow", "", "+ structured output", "+ cost tracking"], "sky"),
                ("Advanced", ["production-style", "LLM service", "", "+ evals in CI, caching,", "+ monitoring, guardrails"], "violet")], size=30)
    d.note(80, 690, "Deploy it, write a short README with numbers, and be ready to explain every trade-off.", size=26, weight=600)
    d.save("generative-ai-projects-for-resume", "levels")


def stuck():
    d = Diagram("Stuck in a coding interview? Follow the steps out loud", "Silence is the real problem; a visible process earns credit even before the answer")
    chain(d, [("Restate", ["inputs, outputs,", "edge cases"], "gray"), ("Example", ["work one by", "hand"], "sky"),
              ("Brute force", ["say it and its", "complexity"], "amber"), ("Bottleneck", ["what repeats?", "what to store?"], "violet"),
              ("Optimise", ["hash map, two", "pointers, sort..."], "green"), ("Test", ["walk through", "your example"], "red")],
          y=300, w=210, gap=36, size=27)
    d.save("stuck-in-coding-interview", "steps")


def crawler():
    d = Diagram("Web crawler: high-level design", "A loop: take a URL, fetch politely, parse, keep new links, repeat")
    d.box(60, 400, 220, 120, "Seed URLs", [], "gray", size=28)
    d.box(360, 380, 300, 160, "URL frontier", ["priority + one", "queue per host"], "sky", size=28)
    d.box(740, 380, 260, 160, "Fetchers", ["robots.txt,", "rate per host"], "amber", size=28)
    d.box(1080, 380, 260, 160, "Parser", ["extract text", "and links"], "violet", size=28)
    d.box(1080, 640, 260, 130, "Content store", ["pages, hashes"], "green", size=28)
    d.box(560, 640, 340, 130, "URL seen?", ["normalise + dedup", "(Bloom filter / DB)"], "red", size=26)
    d.arrow(282, 460, 356, 460)
    d.arrow(662, 460, 736, 460)
    d.arrow(1002, 460, 1076, 460)
    d.arrow(1210, 542, 1210, 636)
    d.path("M 1076 520 C 1000 600 960 690 904 700", "new links", at=(990, 610))
    d.arrow(560, 680, 520, 546, "unseen", label_dx=-60, label_dy=0)
    d.save("web-crawler-system-design", "architecture")


def python_ai():
    d = Diagram("What Python interviews for AI and ML roles cover", "Most questions come from four areas")
    columns(d, [("Core Python", ["data structures,", "generators, typing,", "async, GIL"], "gray"),
                ("NumPy & pandas", ["vectorisation,", "broadcasting,", "groupby, joins"], "sky"),
                ("ML libraries", ["scikit-learn API,", "PyTorch basics,", "train/val split"], "violet"),
                ("LLM tooling", ["API clients, retries,", "async batching,", "pydantic schemas"], "green")], size=28)
    d.note(80, 690, "Expect at least one hands-on task: clean a DataFrame, write a function, or fix slow code.", size=26, weight=600)
    d.save("python-interview-questions-for-ai-ml", "areas")


def hr_freshers():
    d = Diagram("\"Tell me about yourself\" for freshers", "Present, past, future: about 60 seconds")
    chain(d, [("Present", ["degree, college,", "graduation year"], "sky"),
              ("Past", ["best project or", "internship, with", "one result"], "violet"),
              ("Skills", ["2-3 skills that", "match the role"], "amber"),
              ("Future", ["why this role", "and company"], "green")], y=300, w=320, gap=53, size=30)
    d.note(80, 620, "Skip personal details like hometown and family unless asked. Keep it about work and learning.", size=26, weight=600)
    d.save("hr-interview-questions-for-freshers", "tell-me-about-yourself")


if __name__ == "__main__":
    for f in (cap, attention, online_setup, ride_hailing, mlops, explain_project, load_balancing, roles, follow_up,
              bloom, genai_projects, stuck, crawler, python_ai, hr_freshers):
        f()
    print("done")
