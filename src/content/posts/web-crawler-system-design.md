---
slug: web-crawler-system-design
date: "2026-12-13"
title: "Web crawler system design: politeness, the URL frontier and deduplication (interview answer)"
seoTitle: "Web Crawler System Design: Interview Guide"
description: "Design a web crawler for a system design interview: requirements and estimates, the URL frontier with per-host queues, politeness and robots.txt, fetching, parsing, URL and content deduplication, crawler traps, recrawling and scaling."
excerpt: "\"Design a web crawler\" tests queues, politeness, deduplication and scale in one problem. Here's a clear answer, from the URL frontier to crawler traps."
tag: "Backend"
tool: "/tools/interview-question-predictor"
keywords:
  - web crawler system design
  - design a web crawler
  - url frontier
  - crawler politeness robots.txt
  - distributed crawler
  - system design interview questions
tldr:
  - "A crawler is a loop: take a URL from the frontier, fetch it politely, parse text and links, store the content, and add unseen links back to the frontier."
  - "The frontier does two jobs: prioritise important pages, and keep one queue per host so no site is hit too often. Respect robots.txt and per-host rate limits."
  - "Deduplicate URLs (normalise, then check a seen set or Bloom filter) and content (hashes or near-duplicate fingerprints), and defend against crawler traps with depth and per-site limits."
faqs:
  - q: "How does a web crawler work?"
    a: "It starts from seed URLs, fetches each page, extracts the links, and adds the ones it hasn't seen to a queue called the frontier. It repeats this loop continuously, while respecting each site's robots.txt rules and rate limits, and storing the pages it fetches."
  - q: "What is the URL frontier?"
    a: "The data structure that holds URLs waiting to be crawled. It prioritises which URLs to fetch first and enforces politeness by grouping URLs by host, so each website is only fetched at a limited rate."
  - q: "How do you avoid crawling the same page twice?"
    a: "Normalise URLs (lowercase host, remove fragments, sort or drop tracking parameters) and check them against a set of seen URLs, often with a Bloom filter in front. Also hash page content to detect the same page under different URLs, and use near-duplicate fingerprints like SimHash for pages that differ slightly."
  - q: "What is a crawler trap?"
    a: "A site structure that generates endless unique URLs, such as an infinite calendar, session IDs in links or endlessly nested paths. Defences include limits on URL length, path depth and pages per site, and detecting repeating patterns."
---

"Design a web crawler" is a classic system design question. It looks simple (fetch pages, follow links) but it tests queues, rate limiting, deduplication, failure handling and scale in one problem.

<!-- cta -->

## Step 1: Requirements and estimates

**Functional:**
- Start from seed URLs, fetch pages, extract links, keep going.
- Store page content for a search index (or another use, such as training data or monitoring).
- Recrawl pages periodically to keep them fresh.

**Non-functional:**
- **Polite:** never overload a website; respect robots.txt.
- **Scalable:** say 1 billion pages a month.
- **Robust:** handle bad HTML, timeouts, traps and huge pages.

**Estimate:** 1 billion pages / 30 days ≈ **385 pages per second** on average, so plan for about 1,000 at peak. At around 100 KB per page, that's about **100 TB a month** of raw HTML before compression.

## Step 2: High-level design

![Seed URLs feed the URL frontier, which sends URLs to fetchers that respect robots.txt and per-host rates; the parser extracts content to the content store and sends new links through a URL-seen check back to the frontier](/blog-images/web-crawler-system-design/architecture.png "A loop: take, fetch politely, parse, keep new links")

1. **URL frontier:** queue of URLs to crawl, with priorities and per-host ordering.
2. **Fetchers:** download pages, respecting robots.txt and rate limits; cache DNS lookups.
3. **Parser:** extracts text, metadata and links; handles broken HTML.
4. **Content store:** pages and their hashes (object storage plus metadata in a database).
5. **URL-seen check:** normalise and deduplicate links before they go back into the frontier.

## Step 3: The URL frontier (the heart of the design)

The frontier has two jobs:

**Priority.** Not all pages matter equally. Score URLs by things like site importance, how often the page changes, and depth from the homepage. Higher-priority URLs go into higher-priority queues.

**Politeness.** Never send many requests at once to the same host. A classic design (from the Mercator crawler) uses:

- **Front queues** by priority.
- **Back queues**, **one per host**, each holding URLs for a single website.
- A **heap of hosts** ordered by the next time each may be contacted. A fetcher takes the host whose time has come, fetches one URL, then schedules the next allowed time (for example a few seconds later, or based on robots.txt `Crawl-delay` and the site's response times).

This guarantees that even with thousands of fetchers, each site sees only a gentle stream of requests.

## Step 4: Fetching

- **robots.txt:** fetch it per host, cache it (for example for a day), and skip disallowed paths.
- **DNS cache:** DNS lookups add latency at this scale; cache results locally.
- **Timeouts and size limits:** cap download size and time so one slow or huge page can't block a fetcher.
- **Retries with backoff** for temporary errors; give up after a few attempts.
- **Identify your crawler** with a clear User-Agent and a page explaining what it does.

## Step 5: Deduplication

**URL deduplication.** The same page appears under many URLs. First **normalise**: lowercase the host, remove `#fragments`, remove default ports, drop known tracking parameters, resolve relative links. Then check a **seen set**. At billions of URLs, put a [Bloom filter](/blog/bloom-filter-explained) in front of the full store: "definitely not seen" skips the expensive lookup.

**Content deduplication.** Different URLs can serve the same page. Hash the content to catch exact copies, and use near-duplicate fingerprints (such as SimHash) for pages that differ only in ads or timestamps.

## Step 6: Crawler traps

Some sites generate endless URLs: infinite calendars, session IDs in every link, `/a/b/a/b/a/b/...` paths. Defences:

- Maximum **URL length** and **path depth**.
- Maximum **pages per host** per crawl cycle.
- Detecting **repeating path segments**.
- Lower priority for URLs with many query parameters.

## Step 7: Recrawling

Pages change at different rates: news homepages every few minutes, old blog posts rarely. Track how often each page changed when you recrawled it, and schedule the next crawl accordingly. Use `ETag` and `Last-Modified` headers to fetch only when something changed.

## Step 8: Scaling

- **Partition the frontier by host** (hash of the hostname), so each worker owns a set of sites and politeness stays local, without coordination.
- **Stateless fetchers and parsers** scale horizontally; connect them with queues.
- **Persist the frontier** so a crash doesn't lose millions of queued URLs.
- **Store content** in object storage; keep metadata (URL, hash, fetch time, status) in a scalable database.

## Follow-ups

- **"How would you crawl JavaScript-heavy sites?"** Render a sample of pages in a headless browser, at a much lower rate and higher cost; most pages don't need it.
- **"How do you prioritise a brand-new site?"** By signals like links from important pages and its sitemap.
- **"Legal and ethical concerns?"** Respect robots.txt and site terms, rate limits, and personal data rules; stop crawling a site that asks you to.

Related: [load balancing algorithms](/blog/load-balancing-algorithms), [consistent hashing](/blog/consistent-hashing-explained) and [Kafka vs RabbitMQ vs SQS](/blog/kafka-vs-rabbitmq-vs-sqs).
