---
slug: context-engineering-vs-prompt-engineering
date: "2026-12-20"
title: "Context engineering vs prompt engineering: the difference, with an example"
seoTitle: "Context Engineering vs Prompt Engineering, Explained"
description: "Context engineering vs prompt engineering explained simply: definitions, a comparison table, a worked support-bot example, the main techniques and how to answer it in an interview."
excerpt: "Prompt engineering is how you write the instructions. Context engineering is deciding everything the model sees. Here's the difference, with a worked example."
tag: "AI engineer"
tool: "/tools/interview-question-predictor"
keywords:
  - "context engineering vs prompt engineering"
  - "context engineering"
  - "what is context engineering"
  - "context engineering for ai agents"
  - "context engineering interview questions"
  - "context rot"
tldr:
  - "Prompt engineering is writing clear instructions. Context engineering is choosing everything the model sees: instructions, documents, history, tool definitions and tool results."
  - "It matters most for agents, because each step adds more text to a limited context window."
  - "The main techniques are retrieving just in time, summarising old steps, keeping notes outside the context, and splitting work between sub-agents."
faqs:
  - q: "What is context engineering?"
    a: "Choosing and maintaining the best set of information for a model at each step. That includes the instructions, retrieved documents, chat history, tool definitions and tool results."
  - q: "Is context engineering replacing prompt engineering?"
    a: "No. Prompt writing is one part of it. Clear instructions still matter, but in agents most failures come from missing, outdated or excessive context."
  - q: "Is RAG context engineering?"
    a: "RAG is one technique within it. It decides which documents to add. Context engineering also covers history, memory, tools and what to remove."
  - q: "What is context rot?"
    a: "The drop in a model's ability to use information accurately as its context gets longer. It's why adding more text can make answers worse."
---

**Short answer:** prompt engineering asks "how should I word this?" Context engineering asks "what should the model see right now?" Anthropic describes context engineering as the [natural progression of prompt engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents).

| | Prompt engineering | Context engineering |
|---|---|---|
| **Question** | How do I phrase the instructions? | What information belongs here? |
| **Covers** | System prompt, examples, output format | All of that plus documents, history, tools and memory |
| **Best for** | One-step tasks | Agents and long conversations |
| **Typical failure** | Vague instructions | Missing, outdated or too much information |
| **How you improve it** | Rewrite and test | Change what's added, removed or summarised, then test |

![The context window holds instructions, tools, retrieved documents, history and the user's message](/blog-images/context-engineering-vs-prompt-engineering/context-window.png "The prompt is only one part of what the model sees")

<!-- cta -->

## An example

A support bot gets: *"Where's my refund?"*

**Prompt engineering** improves the instructions: "Be polite, quote the policy, answer in three sentences."

**Context engineering** makes sure the right facts are there: this customer's order, the refund's status, the current policy, and not the 40 messages from last month.

With a perfect prompt and no order data, the bot can only guess.

## Why more context isn't always better

Models have a limited attention budget. As the context grows, they get worse at finding the detail that matters. Long contexts also cost more and respond more slowly. Aim for the smallest set of information that gets the job done.

## Four techniques to know

1. **Just-in-time retrieval.** Give the agent file names or IDs and let it load details when needed.
2. **Compaction.** Summarise older steps, keeping decisions and open problems.
3. **Notes outside the context.** Save progress to a file or database and read it back later.
4. **Sub-agents.** Let a separate agent explore, then return only a short summary.

Clearing old tool results is often the easiest first win.

## How to debug a bad answer

Read exactly what the model was sent, then ask:

1. Was the needed fact there? If not, fix retrieval.
2. Was it there but buried? Trim or reorder.
3. Did two parts disagree? Remove the outdated one.
4. Was everything right? Now work on the prompt.

## How to answer it in an interview

> "Prompt engineering is how I write the instructions. Context engineering is how I decide what the model sees at each step: instructions, retrieved data, history and tools. In an agent I keep that small with just-in-time retrieval and summaries, and I check changes with an eval set."

Then give one example from your own work.

Related: [prompt engineering questions](/blog/prompt-engineering-interview-questions), [chatbot memory](/blog/llm-chatbot-memory) and [debugging a RAG system](/blog/debug-rag-system).
