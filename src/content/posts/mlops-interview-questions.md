---
slug: mlops-interview-questions
date: "2026-12-05"
title: "MLOps interview questions (2026): pipelines, deployment, monitoring and drift"
seoTitle: "MLOps Interview Questions and Answers (2026)"
description: "MLOps interview questions with clear answers: the ML lifecycle, reproducibility, experiment tracking, feature stores, training-serving skew, model registry, CI/CD for ML, canary and shadow deployments, monitoring, data and concept drift, and retraining."
excerpt: "MLOps interviews test whether your model survives contact with production. Here are the questions on pipelines, deployment, monitoring and drift, with answers."
tag: "AI engineer"
tool: "/tools/interview-question-predictor"
keywords:
  - mlops interview questions
  - ml engineer interview questions
  - model monitoring
  - data drift vs concept drift
  - training serving skew
  - model deployment strategies
tldr:
  - "MLOps is about making models reproducible, deployable and monitored, and about closing the loop so production data improves the next version."
  - "Expect questions on experiment tracking, model registries, CI/CD for ML, deployment strategies (canary, shadow, A/B), and training-serving skew."
  - "Monitoring is the favourite topic: data drift, concept drift, prediction quality without labels, and when to retrain."
faqs:
  - q: "What is MLOps?"
    a: "MLOps is the set of practices for taking machine learning models from experiments to reliable production systems: versioning data and models, automating training and testing, deploying safely, and monitoring models so problems are caught and models are retrained."
  - q: "What is the difference between data drift and concept drift?"
    a: "Data drift means the input data changes, for example users from a new country with different behaviour. Concept drift means the relationship between inputs and the right answer changes, for example fraud patterns evolving so the same features now mean something different."
  - q: "What is training-serving skew?"
    a: "A difference between how features are computed during training and in production, which makes a model perform worse live than in testing. Common causes are separate code paths for training and serving, or data that is available at training time but not at prediction time."
  - q: "How do you deploy a new model safely?"
    a: "Run it in shadow mode first (receiving real traffic without affecting users), then release it to a small share of traffic as a canary while comparing metrics with the current model, and roll forward or back based on those metrics."
---

Building a good model is half the job. MLOps interviews check the other half: can you get it into production, keep it working, and know when it stops working? Here are the questions that come up most for ML engineer, MLOps and applied AI roles.

<!-- cta -->

## The lifecycle

### 1. Describe the ML lifecycle.

![Data, train, evaluate, register, deploy, monitor, then retrain on new data](/blog-images/mlops-interview-questions/loop.png "Monitoring feeds the next round of training")

Data collection and validation, training, evaluation, registration of the approved model, deployment, and monitoring, which feeds new data and problems back into the next round. The key word is **loop**: a model is never finished.

### 2. How do you make training reproducible?

Version **code** (git), **data** (snapshots or tools like DVC, or dated tables), **configuration and hyperparameters**, and the **environment** (container images, pinned dependencies). Log random seeds. Anyone should be able to recreate a model from its recorded run.

### 3. What is experiment tracking?

Recording every training run's parameters, data version, metrics and artifacts so you can compare runs and reproduce the best one. Tools: MLflow, Weights & Biases and similar.

## Features and data

### 4. What is training-serving skew, and how do you prevent it?

The model sees different feature values in production than in training. Causes: separate feature code for training and serving, time leakage (using data that wasn't available at prediction time), different preprocessing. Fixes: **one shared feature pipeline**, a **feature store** that serves the same definitions to both, and checking live feature distributions against training.

### 5. What is a feature store?

A system that stores feature definitions and values, provides **point-in-time correct** data for training (no leakage from the future) and low-latency lookups for serving. It's worth it when many models share features; overkill for one model.

### 6. How do you validate data before training?

Automated checks on schema, missing values, ranges and distributions, plus checks that labels are present and sensible. A pipeline that silently trains on broken data is worse than one that fails loudly.

## Deployment

### 7. Batch vs real-time inference?

**Batch:** predictions computed on a schedule and stored (daily recommendations, risk scores). Cheap and simple. **Real-time:** predictions on request through an API (fraud check at payment time). Needs low latency and high availability. Choose based on how fresh predictions must be.

### 8. What is a model registry?

A versioned store of trained models with metadata (data version, metrics, who approved it) and stages such as staging and production. Deployment pulls a specific registered version, so you always know what's running and can roll back.

### 9. How do you deploy a new model safely?

- **Shadow:** the new model receives real traffic and its predictions are logged, but users still get the old model's output. Catches errors and latency issues with zero risk.
- **Canary:** send a small share of traffic (say 5%) to the new model, compare key metrics, then increase.
- **A/B test:** split users randomly to measure business impact with statistical confidence.
- **Rollback:** always one command or config change away.

### 10. What does CI/CD look like for ML?

Code tests and data validation on every change; an automated training pipeline; evaluation against a fixed test set and the current production model; gates that block a model that's worse on key metrics or slices; then automated deployment through shadow or canary.

## Monitoring

### 11. What do you monitor for a model in production?

- **System metrics:** latency, error rate, throughput, cost.
- **Input data:** feature distributions compared with training (data drift).
- **Predictions:** distribution of outputs, confidence.
- **Quality:** real accuracy once labels arrive, overall and per segment.
- **Business metrics:** conversions, fraud losses, whatever the model is for.

### 12. Data drift vs concept drift?

**Data drift:** inputs change (new user types, a new device). **Concept drift:** the meaning changes; the same inputs now lead to different correct answers (fraudsters change tactics). Data drift can be detected from inputs alone; concept drift usually needs labels.

### 13. How do you detect drift?

Compare live feature distributions with training using statistics such as the population stability index (PSI) or the Kolmogorov-Smirnov test, with alert thresholds per feature. Watch prediction distributions too. When labels arrive, track accuracy over time and by segment.

### 14. Labels arrive weeks later. How do you monitor quality now?

Use proxies: prediction distribution shifts, drift in key features, business metrics, and a small sample labelled quickly by humans. Then confirm with real labels when they arrive.

### 15. When should you retrain?

On a schedule (if data changes steadily), on a trigger (drift or quality drop past a threshold), or both. Always evaluate the retrained model against the current one before replacing it; newer isn't automatically better.

## LLM-era questions

Many teams now run LLM features, so expect: how do you version prompts, evaluate LLM outputs, and monitor cost and quality? Our posts on [LLM evals in CI](/blog/llm-evals-catch-regressions), [prompt engineering interview questions](/blog/prompt-engineering-interview-questions) and [reducing LLM latency and cost](/blog/reduce-llm-latency-and-cost) cover those. For the bigger picture, see [AI engineer interview questions](/blog/ai-engineer-interview-questions).
