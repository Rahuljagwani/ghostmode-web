---
slug: ai-engineer-roadmap-2027
date: "2026-12-26"
title: "AI engineer roadmap 2027: what to learn, in order, in 6 months"
seoTitle: "AI Engineer Roadmap 2027: 6-Month Plan"
description: "A practical AI engineer roadmap for 2027: six monthly stages from Python and APIs to RAG, agents, evals and production, with a project for each, what to skip and free resources."
excerpt: "You don't need a PhD or to train a model. Here's the order to learn AI engineering in 2027, with one project for each month."
tag: "AI engineer"
tool: "/tools/resume-bullet-point-generator"
keywords:
  - "ai engineer roadmap 2027"
  - "how to become an ai engineer in 2027"
  - "ai engineer skills 2027"
  - "ai engineer learning path"
  - "ai engineer projects"
  - "learn ai engineering"
tldr:
  - "The order: software basics, LLM APIs, RAG, evals, agents and MCP, then production. Allow about six months at 10 hours a week."
  - "Learn evals early. In one 2026 analysis of 390 AI engineer job posts, 56% mentioned evaluation and 26% required RAG experience."
  - "Skip training large models and collecting frameworks. Build three projects you can explain."
faqs:
  - q: "How long does it take to become an AI engineer?"
    a: "About six months at 10 hours a week if you already write software. Allow 9 to 12 months if you're new to programming."
  - q: "Do I need a machine learning degree to be an AI engineer?"
    a: "No. Most AI engineer roles build products on existing models. You need solid software skills, plus a working understanding of embeddings, context windows and evaluation."
  - q: "What should an AI engineer learn first in 2027?"
    a: "Python, APIs, Git and SQL, then calling an LLM API with structured output. Add retrieval and evaluation before agents."
  - q: "Which AI engineer projects impress employers?"
    a: "Ones with a real user and measured results: a document assistant with citations and an eval score, a tool-using agent with limits and approvals, and one deployed service with cost and latency tracking."
---

**The short version:** learn to build reliable software around AI models. That's what most AI engineer jobs are. This plan assumes about 10 hours a week and some programming experience.

| Month | Learn | Build |
|---|---|---|
| **1** | Python, APIs, SQL, Git, testing | A small tested API |
| **2** | LLM APIs, prompts, structured output | An extraction tool that returns valid JSON |
| **3** | Embeddings, chunking, search, RAG | A document assistant with citations |
| **4** | Evals and error analysis | A 100-question test set that runs on every change |
| **5** | Tools, agents, MCP, permissions | An agent for one workflow, with approvals |
| **6** | Deployment, cost, latency, security | Your best project, live, with a dashboard |

![Six stages from software basics to production, with evals before agents](/blog-images/ai-engineer-roadmap-2027/roadmap.png "Evals come before agents on purpose")

<!-- cta -->

## Why evals come before agents

Without a test set you can't tell whether a change helped. A [2026 review of 390 AI engineer job posts](https://www.kdnuggets.com/the-ai-skills-that-actually-show-up-in-job-postings-right-now) found 56% mentioned evaluation and 50% mentioned agents. Few beginners have eval work to show, so it helps you stand out.

## Month by month

**Month 1: software basics.** If you already work as a developer, spend a week here and move on.

**Month 2: LLM APIs.** Learn tokens, context windows, streaming, retries and schemas. Handle the case where the model is wrong or slow.

**Month 3: RAG.** Compare keyword, vector and combined search on the same questions. Read our [RAG interview questions](/blog/rag-interview-questions).

**Month 4: evals.** Write questions with known answers, score them, and read every failure. See [evals that catch regressions](/blog/llm-evals-catch-regressions).

**Month 5: agents.** Start with a fixed workflow and add freedom only where it's needed. Learn [MCP](/blog/mcp-interview-questions) and [context engineering](/blog/context-engineering-vs-prompt-engineering).

**Month 6: production.** Add caching, rate limits, logging, cost tracking and protection against prompt injection.

## What to skip at first

- Training a large model from scratch
- Learning five agent frameworks (learn one, and know what it hides)
- Advanced maths beyond vectors, probability and basic statistics
- Certificates with no project behind them

## Showing it on your resume

Write what you measured:

> "Built a document assistant over 1,200 pages. Raised correct answers from 64% to 87% on a 100-question test set by adding combined search and re-ranking."

Use your own real numbers. Our free [bullet point generator](/tools/resume-bullet-point-generator) helps with the wording.

## When to start applying

After month 4, not month 6. You'll have two projects and an eval, and interviews will show you what to study next. Prepare with our [AI engineer interview questions](/blog/ai-engineer-interview-questions) and the free [2027 question list (PDF)](/cheatsheets/ai-engineer-interview-questions-2027.pdf).
