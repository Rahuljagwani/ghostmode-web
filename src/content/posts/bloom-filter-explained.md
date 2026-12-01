---
slug: bloom-filter-explained
date: "2026-12-10"
title: "Bloom filters explained: how they work, the maths in one line, and where they're used"
seoTitle: "Bloom Filter Explained: How It Works and When to Use It"
description: "Bloom filters explained simply: how adding and checking work, why there are no false negatives, how to size one for a target false positive rate, real uses in databases, caches and crawlers, and the limits interviewers ask about."
excerpt: "A Bloom filter answers \"have I seen this before?\" using a tiny amount of memory. It can say \"maybe\" when the answer is no, but never \"no\" when the answer is yes."
tag: "Backend"
tool: "/tools/interview-question-predictor"
keywords:
  - bloom filter
  - bloom filter explained
  - bloom filter false positive
  - probabilistic data structures
  - bloom filter use cases
  - system design interview questions
tldr:
  - "A Bloom filter is a bit array plus k hash functions. Adding an item sets k bits; checking reads the same k bits. If any is 0, the item is definitely not there; if all are 1, it's probably there."
  - "No false negatives, some false positives. About 10 bits per item gives roughly a 1% false positive rate."
  - "Used to skip expensive lookups: databases checking whether a key might be in a file on disk, crawlers checking seen URLs, caches avoiding one-hit items."
faqs:
  - q: "What is a Bloom filter?"
    a: "A space-efficient data structure that tells you whether an item is definitely not in a set or possibly in it. It uses a bit array and several hash functions, and it can give false positives but never false negatives."
  - q: "Can a Bloom filter have false negatives?"
    a: "No. If an item was added, all of its bits were set to 1, and bits are never set back to 0 in a standard Bloom filter, so a check for that item always finds all its bits set."
  - q: "How many bits does a Bloom filter need?"
    a: "For a 1% false positive rate, about 9.6 bits per item with about 7 hash functions. Each additional ~4.8 bits per item cuts the false positive rate by roughly ten times."
  - q: "Can you delete from a Bloom filter?"
    a: "Not from a standard one, because a bit may be shared by several items. A counting Bloom filter stores small counters instead of bits to support deletion, and cuckoo filters are another option that supports deletion."
---

Some questions are expensive to answer: "Is this key in that file on disk?", "Have we crawled this URL before?", "Is this password in the breached list?" A **Bloom filter** answers them in memory, with very little space, and a small, controllable chance of a false "maybe".

<!-- cta -->

## How it works

![A 16-bit array: adding alice sets bits 1, 7 and 13; checking bob finds bits 4, 7 and 10 all set, so maybe; checking carol finds bit 2 is 0, so definitely not](/blog-images/bloom-filter-explained/bits.png "Any 0 means definitely not; all 1s means maybe")

A Bloom filter is:

- a **bit array** of size m, all zeros at the start, and
- **k hash functions**, each mapping an item to a position in the array.

**Add an item:** hash it k times and set those k bits to 1.

**Check an item:** hash it k times and look at those bits.
- If **any bit is 0:** the item was **definitely never added**.
- If **all bits are 1:** the item was **probably added**. Other items may have set those same bits, so this can be a false positive.

That's the whole data structure.

## Why no false negatives?

When an item is added, its bits become 1, and a standard Bloom filter never sets bits back to 0. So checking an item you added always finds all its bits set. The answer "no" is always correct.

## Sizing: the one formula worth remembering

With n items, m bits and k hash functions, the false positive rate is about:

```text
p ≈ (1 - e^(-k·n/m))^k
```

The best k is about `(m/n) · ln 2`. In practice:

| Bits per item (m/n) | Best k | False positive rate |
|---|---|---|
| ~4.8 | 3 | ~10% |
| ~9.6 | 7 | ~1% |
| ~14.4 | 10 | ~0.1% |

So **about 10 bits per item gives roughly 1%**. For 100 million URLs at 1%, that's about 120 MB, far less than storing the URLs themselves.

## Where Bloom filters are used

- **Databases with files on disk** (Cassandra, HBase, RocksDB and other LSM-tree stores): each data file has a Bloom filter of its keys. A read checks the filter first and skips files that definitely don't contain the key, saving disk reads.
- **Web crawlers:** "have we seen this URL?" before adding it to the queue. A false positive means skipping a page occasionally, usually acceptable. See [web crawler system design](/blog/web-crawler-system-design).
- **CDNs and caches:** avoid caching "one-hit wonders" by only caching an object on its second request; a Bloom filter remembers which objects were seen once.
- **Security checks:** quickly test whether a password or URL might be in a large list, then confirm with the full list only on a "maybe".

The pattern is always the same: **a cheap check that avoids an expensive one** most of the time.

## Limits interviewers ask about

1. **No deletion** in the standard version: clearing a bit could affect other items. **Counting Bloom filters** use small counters instead of bits. **Cuckoo filters** support deletion and are often more space-efficient at low false positive rates.
2. **Fixed capacity:** if you add many more items than planned, the false positive rate climbs. **Scalable Bloom filters** add new layers as they fill.
3. **You can't list the items.** It only answers membership checks.
4. **Hash quality matters.** In practice you use two good hashes and combine them to simulate k hashes (the "double hashing" technique).

## Interview answer template

*"Before hitting the database, I'd check a Bloom filter sized for about 1% false positives, roughly 10 bits per key. If it says no, we skip the lookup entirely; if it says maybe, we do the real lookup. False positives only cost an extra read, never a wrong answer. If keys get deleted often, I'd use a counting Bloom filter or a cuckoo filter instead."*

Related: [hot key problem in Redis](/blog/hot-key-problem-redis), [caching strategies](/blog/caching-strategies-system-design) and [database indexing interview questions](/blog/database-indexing-interview-questions).
