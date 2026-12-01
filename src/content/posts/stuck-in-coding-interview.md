---
slug: stuck-in-coding-interview
date: "2026-12-12"
title: "Stuck in a coding interview? A step-by-step way to get unstuck (out loud)"
seoTitle: "Stuck in a Coding Interview? What to Do, Step by Step"
description: "What to do when you get stuck in a coding interview: restate the problem, work an example by hand, start with brute force, find the bottleneck, try common patterns, use hints well, and test your code. With phrases to keep talking."
excerpt: "Everyone gets stuck in coding interviews. The ones who pass keep a visible process going. Here's the step-by-step routine and what to say while you think."
tag: "Interview tips"
tool: "/tools/interview-question-predictor"
keywords:
  - stuck in coding interview
  - coding interview tips
  - what to do when stuck in coding interview
  - how to think out loud in coding interview
  - leetcode interview tips
tldr:
  - "Getting stuck is normal. Going silent is the real problem: interviewers score your process, not just the final answer."
  - "Follow a routine out loud: restate the problem, work an example by hand, state a brute force, find what repeats, try a common pattern, then code and test."
  - "Take hints gracefully and use them. Recovering well with a hint scores better than freezing."
faqs:
  - q: "What should I do if I get stuck in a coding interview?"
    a: "Keep talking and follow a process: restate the problem and constraints, work through a small example by hand, describe a brute-force solution and its complexity, look for what's repeated or slow, try common patterns like a hash map, two pointers or sorting, and ask a focused question if you're still stuck."
  - q: "Is it okay to start with a brute-force solution?"
    a: "Yes. Stating a correct brute-force solution and its complexity shows you understand the problem and gives you a baseline to improve. Many interviewers expect it before the optimised version."
  - q: "Does taking a hint mean I failed the interview?"
    a: "No. Many candidates who pass take a hint. What matters is how quickly you understand and use it, and how well you explain the rest."
  - q: "How do I think out loud without rambling?"
    a: "Say what you're trying and why, in short sentences: \"I'm checking whether sorting helps, because then equal elements would be next to each other.\" Summarise decisions, not every passing thought."
---

Every engineer gets stuck in a coding interview at some point. The difference between candidates who pass and those who don't is rarely the moment of being stuck. It's what happens next: **silence and panic, or a visible, calm process.**

Interviewers score how you think. Here's a routine to follow, out loud, every time.

<!-- cta -->

## The routine

![Restate, example, brute force, bottleneck, optimise, test](/blog-images/stuck-in-coding-interview/steps.png "Say each step out loud")

### 1. Restate the problem

Repeat it in your own words and confirm: inputs, outputs, constraints, edge cases.

> "So I get an array of integers, possibly with negatives, and I return the length of the longest subarray that sums to k. Can the array be empty? How large can it be?"

Constraints often reveal the expected complexity. Up to 10⁵ elements usually means O(n log n) or better.

### 2. Work an example by hand

Take a small input and solve it on paper or in comments, slowly. Notice **what you did**: what you compared, what you remembered. That's often the algorithm.

### 3. State a brute force

> "The simplest approach is to try every subarray: that's O(n²) subarrays, O(n³) if I re-sum each one, O(n²) with running sums."

Say it even if you know it's too slow. It proves you understand the problem, and it gives you something to optimise. If time is short, coding a correct brute force is far better than nothing.

### 4. Find the bottleneck

Ask: **what is repeated work?** What am I recomputing? What would I need to remember to avoid that?

> "For each end index I'm recomputing sums from scratch. If I keep prefix sums, a subarray sum is just a difference of two prefix sums."

### 5. Try the common patterns

Run through the usual tools:

- **Hash map / set:** "have I seen this value, or its complement, before?"
- **Two pointers:** sorted arrays, pairs, palindromes.
- **Sliding window:** contiguous subarrays with a condition.
- **Sorting:** brings related elements together.
- **Prefix sums:** range sums.
- **Stack:** next greater element, matching brackets.
- **BFS/DFS:** grids, graphs, trees.
- **Heap:** top k, merging sorted lists.
- **Binary search:** sorted data, or searching on the answer.
- **Dynamic programming:** overlapping subproblems ("the best answer up to i").

> "Prefix sums plus a hash map: store the first index where each prefix sum appears, and for each position check whether prefix minus k was seen."

### 6. Code it, then test it

Write clean code, naming things clearly. Then **walk through your example** line by line, and check edge cases: empty input, one element, all negative, duplicates. Finding your own bug scores well.

## Phrases that keep the conversation going

- "Let me take a moment to think through an example."
- "My first idea is X, but it fails when Y. Let me try something else."
- "I'm considering a hash map here because I need fast lookups of previous values."
- "I think the brute force is O(n²). I'll write that first, then optimise."
- "Can I check one assumption: is the input sorted?"

## Using hints well

If the interviewer gives a hint, **take it immediately and build on it**. "That's helpful. If I keep a running count, then..." Arguing or ignoring the hint is worse than needing it.

If you've been stuck a while with no hint, you can ask a focused question: "I'm stuck between sorting and a hash map. Is it worth optimising for space here?"

## What not to do

- **Go silent for minutes.**
- **Start coding before you have a plan.** You'll get lost halfway.
- **Pretend you know a solution you don't.**
- **Give up out loud** ("I don't know"). Say what you'd try instead.

## Practise the routine, not just problems

When you practise, say the six steps out loud, time yourself, and do a few problems with a friend acting as the interviewer. For other rounds, see [how to explain your project](/blog/how-to-explain-your-project-in-interview), [online interview setup](/blog/online-interview-tips) and our free [interview question predictor](/tools/interview-question-predictor).
