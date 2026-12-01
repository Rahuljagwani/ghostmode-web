---
slug: transformer-interview-questions
date: "2026-12-02"
title: "Transformer and attention interview questions, explained simply"
seoTitle: "Transformer and Attention Interview Questions (With Answers)"
description: "Transformer interview questions for AI and ML engineers: self-attention, Q, K and V, scaling, multi-head attention, positional encoding, masking, encoder vs decoder, KV cache, long-context cost and more, with simple answers."
excerpt: "You don't need to derive backprop through attention. You do need to explain Q, K, V, masking and the KV cache clearly. Here are the questions that come up."
tag: "AI engineer"
tool: "/tools/interview-question-predictor"
keywords:
  - transformer interview questions
  - attention mechanism interview questions
  - self attention explained
  - llm interview questions
  - kv cache
  - ai engineer interview questions
tldr:
  - "Self-attention lets every token build its representation from a weighted mix of all the other tokens. The weights come from comparing queries with keys; the mix is of values."
  - "Know the pieces: scaled dot product, softmax, multi-head attention, positional information, causal masking, residual connections and layer norm, and the feed-forward block."
  - "For AI engineers, the practical questions matter most: why long context is expensive, what the KV cache is, and why generation is slower than reading the prompt."
faqs:
  - q: "What is self-attention in simple terms?"
    a: "For each token, the model asks which other tokens matter for understanding it, gives each one a weight, and builds a new representation as the weighted mix of their information. It does this for every token at once."
  - q: "What are Q, K and V in attention?"
    a: "Each token is turned into three vectors by learned projections: a query (what this token is looking for), a key (what this token offers to others) and a value (the information it passes on). Attention weights come from comparing queries with keys, and the output is the weighted sum of values."
  - q: "Why do we divide by the square root of d in attention?"
    a: "Dot products grow with the vector size, so without scaling the scores get very large and the softmax becomes very peaked, which makes gradients tiny. Dividing by the square root of the key dimension keeps the scores in a stable range."
  - q: "What is the KV cache?"
    a: "During generation, the keys and values of earlier tokens don't change, so the model stores them instead of recomputing them for every new token. This makes generation much faster but uses a lot of memory for long contexts."
---

Even if you build with LLM APIs rather than train models, AI engineer interviews often include a few questions on how transformers work. Interviewers don't want equations recited. They want to hear that you understand what attention does, and why it explains real behaviour like cost, speed and context limits.

<!-- cta -->

## The core idea

### 1. What problem did transformers solve?

Earlier models (RNNs, LSTMs) read text one token at a time, which was slow to train and struggled with long-range connections. The transformer, introduced in "Attention Is All You Need" (2017), lets every token look at every other token **directly and in parallel**. That made training much faster on GPUs and handled long-range context better.

### 2. Explain self-attention.

![Tokens become Q, K and V; scores are Q times K-transpose divided by root d, then softmax; the output is the weighted sum of V](/blog-images/transformer-interview-questions/self-attention.png "Every token takes a weighted mix of every other token's values")

In "The animal didn't cross the street because **it** was tired", the model needs to know "it" refers to "animal". Self-attention lets the representation of "it" pull in information from "animal" by giving it a high weight.

### 3. What are Q, K and V?

Each token's vector is multiplied by three learned matrices:

- **Query (Q):** what this token is looking for.
- **Key (K):** what this token offers.
- **Value (V):** the information it passes on.

Scores = Q · Kᵀ (how well each query matches each key), then softmax turns scores into weights, and the output is the weighted sum of V:

```text
Attention(Q, K, V) = softmax(Q Kᵀ / √d_k) V
```

### 4. Why divide by √d_k?

Dot products get larger as vectors get longer. Large scores make softmax very peaked (almost all weight on one token), which leads to tiny gradients and unstable training. Scaling keeps scores in a reasonable range.

### 5. What is multi-head attention?

Running attention several times in parallel with different learned projections, then combining the results. Each head can focus on a different kind of relationship: one on syntax, one on nearby words, one on references back in the text.

## Architecture questions

### 6. How does the model know word order?

Attention alone ignores order: it would treat "dog bites man" and "man bites dog" the same. So position information is added. The original paper used fixed sinusoidal **positional encodings**; many modern LLMs use **rotary position embeddings (RoPE)**, which encode relative positions and help with longer contexts.

### 7. What's in a transformer block besides attention?

Attention, then a **feed-forward network** applied to each token separately, with **residual connections** around both and **layer normalization**. The feed-forward part holds a large share of the parameters. Models stack dozens of these blocks.

### 8. Encoder vs decoder?

- **Encoder** (like BERT): every token sees the whole input. Good for understanding tasks: classification, embeddings, search.
- **Decoder** (like GPT-style LLMs): each token sees only earlier tokens. Good for generating text.
- **Encoder-decoder** (like the original transformer, T5): the encoder reads the input, the decoder generates output while attending to it. Common for translation.

### 9. What is causal masking?

In a decoder, a token must not see future tokens, or training would be cheating. A mask sets the attention scores for future positions to minus infinity before the softmax, so their weights become zero.

## Practical questions for AI engineers

### 10. Why is long context expensive?

Attention compares every token with every other token, so compute and memory grow with the **square** of the sequence length. Doubling the context roughly quadruples the attention work. Techniques like FlashAttention make this much faster in practice, but long prompts still cost more and add latency.

### 11. What is the KV cache?

When generating, each new token needs attention over all earlier tokens. Their keys and values don't change, so they're **cached** instead of recomputed. This makes generation far faster, but the cache grows with context length and batch size and often limits how many requests a GPU can serve. Variants like grouped-query attention share keys and values across heads to shrink it.

### 12. Why is generating output slower than reading the prompt?

The prompt is processed **in parallel** in one pass (the "prefill"). Output is generated **one token at a time**, each step depending on the last. That's why providers price output tokens higher, and why limiting output length reduces latency. See [how to reduce LLM latency and cost](/blog/reduce-llm-latency-and-cost).

### 13. What is tokenization and why does it matter?

Text is split into tokens (often subwords, using methods like byte-pair encoding) before the model sees it. It matters because pricing, context limits and some odd behaviours (counting letters, handling rare words or other languages) depend on tokens, not characters.

### 14. How does sampling work: temperature and top-p?

At each step the model outputs a probability for every token. **Temperature** sharpens or flattens that distribution; **top-p** samples only from the smallest set of tokens whose probabilities add up to p. Low values give consistent output; higher values give more variety.

## How to prepare

Be able to draw the attention diagram, explain Q, K and V with an example sentence, and connect the theory to practice: context length and cost, KV cache and serving, prefill vs generation. For the applied side, see [RAG interview questions](/blog/rag-interview-questions), [LLM system design](/blog/llm-system-design-interview) and [prompt engineering interview questions](/blog/prompt-engineering-interview-questions).
