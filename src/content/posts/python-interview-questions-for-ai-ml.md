---
slug: python-interview-questions-for-ai-ml
date: "2026-12-14"
title: "Python interview questions for AI and ML roles (with answers and code)"
seoTitle: "Python Interview Questions for AI and ML Roles (2026)"
description: "Python interview questions for AI engineer, ML engineer and data scientist roles: core Python, generators, the GIL and async, NumPy vectorisation and broadcasting, pandas, scikit-learn data leakage, PyTorch basics and LLM API code, with short answers."
excerpt: "AI and ML interviews still test Python, but with a twist: vectorisation, pandas, data leakage and async API calls. Here are the questions that come up, with code."
tag: "AI engineer"
tool: "/tools/interview-question-predictor"
keywords:
  - python interview questions for data science
  - python interview questions for machine learning
  - python for ai engineer interview
  - numpy pandas interview questions
  - python async interview questions
  - ml interview questions
tldr:
  - "Expect core Python (data structures, generators, mutable defaults), concurrency (the GIL, threads vs processes, asyncio), NumPy and pandas, ML hygiene (data leakage, train/test splits) and, for AI engineers, async LLM API code."
  - "Vectorise instead of looping over rows, know broadcasting rules, and know when pandas copies data."
  - "Many interviews include a hands-on task: clean a DataFrame, write a function, or speed up slow code."
faqs:
  - q: "What Python questions are asked in machine learning interviews?"
    a: "Core Python (lists, dicts, generators, mutable default arguments), NumPy vectorisation and broadcasting, pandas groupby and merges, avoiding data leakage with scikit-learn pipelines, basic PyTorch training loops, and for AI engineers, async calls to LLM APIs with retries and validation."
  - q: "Why is vectorised NumPy code faster than a Python loop?"
    a: "Vectorised operations run in optimised compiled code over whole arrays, instead of executing Python bytecode for each element. That avoids per-element interpreter overhead and often uses CPU features that process several numbers at once."
  - q: "Does the GIL matter for machine learning code?"
    a: "Less than people think. Libraries like NumPy and PyTorch release the GIL during heavy computation, and I/O-bound work like API calls can use threads or asyncio. For CPU-heavy pure Python code, use multiprocessing. Python 3.13 also introduced an optional free-threaded build without the GIL, still experimental."
  - q: "What is data leakage?"
    a: "When information from outside the training data, such as the test set or the future, leaks into training. A common example is fitting a scaler on the whole dataset before splitting. Leakage makes offline results look better than real performance."
---

AI and ML interviews still test Python, but not the way a backend interview does. Expect questions on **vectorisation, pandas, data leakage and async API calls**, often with a short hands-on task. Here are the ones that come up most.

<!-- cta -->

## What gets tested

![Core Python, NumPy and pandas, ML libraries, LLM tooling](/blog-images/python-interview-questions-for-ai-ml/areas.png "Most questions come from four areas")

## Core Python

### 1. List vs tuple vs set vs dict?

List: ordered, changeable. Tuple: ordered, unchangeable, can be a dict key. Set: unique items, fast membership checks. Dict: key-value lookups in O(1) on average. For "have I seen this?" in a loop, use a set, not a list.

### 2. What's wrong with this function?

```python
def add_feature(name, features=[]):
    features.append(name)
    return features
```

The default list is created once and shared across calls. Use `features=None` and create a new list inside.

### 3. What is a generator and why use one for data?

A function with `yield` that produces values one at a time. Useful for streaming large files or datasets without loading everything into memory:

```python
def read_jsonl(path):
    with open(path) as f:
        for line in f:
            yield json.loads(line)
```

### 4. What do `*args` and `**kwargs` do?

Collect extra positional arguments into a tuple and extra keyword arguments into a dict. Common in wrappers and decorators.

## Concurrency

### 5. What is the GIL and does it matter here?

In standard CPython, only one thread runs Python bytecode at a time. But NumPy and PyTorch release the GIL during heavy work, and I/O (network, disk) doesn't hold it. So: **threads or asyncio for I/O**, **multiprocessing for CPU-heavy pure Python**, and libraries for numerical work. Python 3.13 added an optional, experimental build without the GIL.

### 6. Call an LLM API for 1,000 prompts efficiently.

Use async with a concurrency limit, retries with backoff, and timeouts:

```python
import asyncio

sem = asyncio.Semaphore(10)

async def ask(client, prompt):
    async with sem:
        for attempt in range(3):
            try:
                return await asyncio.wait_for(client.complete(prompt), timeout=30)
            except Exception:
                await asyncio.sleep(2 ** attempt)
        return None

results = await asyncio.gather(*(ask(client, p) for p in prompts))
```

Mention rate limits, logging failures, and validating outputs (for example with pydantic).

## NumPy

### 7. Why vectorise?

Python loops execute bytecode per element; NumPy runs one optimised operation over the whole array. `x * 2` on a million numbers is typically far faster than a loop.

### 8. Explain broadcasting.

NumPy can combine arrays of different shapes by stretching dimensions of size 1. Shapes are compared from the right; each pair must be equal or one of them must be 1.

```python
X = np.random.rand(1000, 3)      # 1000 rows, 3 features
mean = X.mean(axis=0)            # shape (3,)
X_centered = X - mean            # (1000, 3) - (3,) works by broadcasting
```

### 9. Cosine similarity between a query and 10,000 embeddings, without a loop?

```python
E = embeddings / np.linalg.norm(embeddings, axis=1, keepdims=True)
q = query / np.linalg.norm(query)
scores = E @ q
top5 = np.argsort(-scores)[:5]
```

## pandas

### 10. Average order value per customer, and the top 10?

```python
top = (df.groupby("customer_id")["amount"]
         .mean()
         .sort_values(ascending=False)
         .head(10))
```

### 11. Why avoid `df.apply` with a Python function on large data?

It runs Python per row and is slow. Prefer vectorised column operations (`df["a"] * df["b"]`), `np.where`, or built-in string and date methods.

### 12. What's the `SettingWithCopyWarning`?

You modified something that might be a copy of a slice, so the original may not change. Use `.loc` for assignments, or call `.copy()` explicitly when you want a separate DataFrame.

### 13. Merge two DataFrames and check you didn't duplicate rows.

Use `validate`:

```python
merged = orders.merge(customers, on="customer_id", how="left", validate="many_to_one")
```

It raises an error if `customers` has duplicate IDs that would multiply your rows.

## ML hygiene

### 14. What's wrong here?

```python
X_scaled = StandardScaler().fit_transform(X)
X_train, X_test, y_train, y_test = train_test_split(X_scaled, y)
```

**Data leakage:** the scaler learned the test set's mean and variance. Split first, fit on training data only. Better, use a `Pipeline` so it happens correctly inside cross-validation.

### 15. What are the steps of a PyTorch training loop?

For each batch: forward pass, compute loss, `optimizer.zero_grad()`, `loss.backward()`, `optimizer.step()`. For evaluation: `model.eval()` and `torch.no_grad()`, then back to `model.train()`.

## Hands-on tasks you might get

- Clean a messy CSV: missing values, wrong types, duplicates.
- Write a function to chunk documents for retrieval with overlap.
- Speed up a slow loop with NumPy or pandas.
- Parse and validate JSON from an LLM response.

For the bigger picture, see [AI engineer vs ML engineer vs data scientist](/blog/ai-engineer-vs-ml-engineer-vs-data-scientist), [MLOps interview questions](/blog/mlops-interview-questions) and [AI engineer interview questions](/blog/ai-engineer-interview-questions).
