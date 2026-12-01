---
slug: cap-theorem-explained
date: "2026-12-01"
title: "CAP theorem explained simply (and PACELC, which interviewers like even more)"
seoTitle: "CAP Theorem Explained Simply, With PACELC and Examples"
description: "The CAP theorem in plain English: what consistency, availability and partition tolerance mean, why you really choose between C and A during a partition, real database examples, PACELC, and how to use it in a system design interview."
excerpt: "\"Pick two of three\" is the most misquoted line in system design. Here's what CAP really says, what PACELC adds, and how to use both in an interview."
tag: "Backend"
tool: "/tools/interview-question-predictor"
keywords:
  - cap theorem
  - cap theorem explained
  - pacelc
  - consistency vs availability
  - cp vs ap database
  - system design interview questions
tldr:
  - "CAP says that when a network partition splits your replicas, each side must either refuse requests (stay consistent) or answer with possibly stale data (stay available). You can't have both during the partition."
  - "Partitions will happen in any distributed system, so the real choice is CP or AP, and you can make it per operation, not just per database."
  - "PACELC adds the everyday trade-off: even with no partition, stronger consistency costs latency. Interviewers like candidates who mention it."
faqs:
  - q: "What is the CAP theorem in simple terms?"
    a: "In a distributed system, if the network splits the replicas into groups that can't talk, each group must choose: refuse requests until it can sync (consistent but not available) or keep answering with data that may be out of date (available but not consistent)."
  - q: "Is it true that you pick two out of three?"
    a: "Not really. You can't opt out of network partitions in a distributed system, so P isn't optional. The real choice is what happens during a partition: consistency or availability. When the network is healthy, you can have both."
  - q: "Is Cassandra CP or AP?"
    a: "Cassandra is usually described as AP: it keeps accepting reads and writes during a partition and reconciles later. It has tunable consistency, so with quorum reads and writes it behaves much closer to CP for those operations, at the cost of availability and latency."
  - q: "What is PACELC?"
    a: "An extension of CAP by Daniel Abadi: if there is a Partition, choose Availability or Consistency; Else, when the system runs normally, choose Latency or Consistency. It captures the everyday cost of strong consistency, not just the rare partition case."
---

The CAP theorem shows up in almost every system design interview, usually as "pick two of consistency, availability and partition tolerance." That summary is catchy and misleading. Here's what CAP actually says, the version interviewers like better (PACELC), and how to use both without sounding like a textbook.

<!-- cta -->

## The three letters

- **Consistency (C):** every read sees the most recent write. (This is linearizability, a stricter meaning than the C in ACID.)
- **Availability (A):** every request to a working node gets a response, without errors or waiting forever.
- **Partition tolerance (P):** the system keeps working even when the network drops or delays messages between nodes.

CAP was proposed by Eric Brewer in 2000 and proved by Seth Gilbert and Nancy Lynch in 2002.

## What CAP really says

![Two replicas lose their connection; replica A gets a new write; replica B must either refuse requests (CP) or answer with old data (AP)](/blog-images/cap-theorem-explained/partition.png "During a partition you choose: refuse, or answer with possibly old data")

Picture two replicas of your data in different data centres. The link between them fails. A user writes to replica A. Another user reads from replica B, which hasn't seen the write.

Replica B has two options:

1. **Refuse the request** (or wait) until it can confirm it has the latest data. The system stays **consistent** but isn't **available**.
2. **Answer with what it has.** The system stays **available** but the answer may be **stale**.

There's no third option. That's the whole theorem.

## Why "pick two" is misleading

In any system that spans more than one machine, network partitions **will** happen: a switch fails, a cable is cut, a cloud zone has trouble. You can't choose to give up P. So the real question is:

**"When a partition happens, does this operation favour consistency or availability?"**

And when there's no partition, you can have both C and A. CAP only bites during the failure.

## Real examples

| System | Usual label | What it does during a partition |
|---|---|---|
| ZooKeeper, etcd | CP | The minority side stops accepting writes; only the side with a majority keeps working |
| HBase | CP | Regions on unreachable servers become unavailable until reassigned |
| Cassandra | AP (tunable) | Keeps accepting reads and writes; replicas reconcile later. Quorum settings move it towards CP |
| DynamoDB | AP by default | Eventually consistent reads by default; strongly consistent reads are optional and can fail in some failures |
| A single PostgreSQL server | Not distributed | CAP doesn't really apply; with synchronous replicas it leans CP |

Labels are simplifications. Many databases let you choose **per request**, which is a great point to make in an interview.

## Choosing per feature

Good answers apply CAP to the product, not just the database:

- **Bank balance, inventory for the last item, booking a seat:** favour **consistency**. Showing an error is better than double-selling.
- **Social feed, like counts, "last seen", product reviews:** favour **availability**. Slightly stale data is fine; an error page isn't.
- **Shopping cart:** often **availability**, merging conflicting versions later (Amazon's Dynamo paper famously did this).

One system can mix both: the checkout path is CP, the recommendations panel is AP.

## PACELC: the everyday trade-off

CAP only talks about partitions, which are rare. **PACELC**, proposed by Daniel Abadi, adds what happens the rest of the time:

- **If Partition:** choose **A**vailability or **C**onsistency.
- **Else** (normal operation): choose **L**atency or **C**onsistency.

Why? Strong consistency usually means waiting for other replicas to confirm a write, sometimes across regions. That costs latency on **every** request, not just during failures.

- **PA/EL** systems (like default Cassandra or DynamoDB) favour availability and low latency.
- **PC/EC** systems (like ZooKeeper, or Google Spanner) favour consistency in both cases and accept the latency.

Mentioning PACELC shows you understand that consistency has a cost even on a good day.

## How to use CAP in a system design interview

1. **Identify the data with a correctness requirement.** "Payments and seat bookings must never be double-counted."
2. **Choose per feature.** "Those use a strongly consistent store. The feed and counters are eventually consistent."
3. **Name the cost.** "Strong consistency adds latency for cross-region writes, so I'd keep those writes in one region."
4. **Explain the failure behaviour.** "During a partition, booking requests on the minority side return a retryable error; the feed keeps serving cached data."

That's far stronger than "I'd pick CP."

## Related topics

- [SQL vs NoSQL in system design](/blog/sql-vs-nosql-system-design)
- [How to scale a database](/blog/how-to-scale-a-database)
- [Consistent hashing explained](/blog/consistent-hashing-explained)
- [Distributed locks and fencing tokens](/blog/distributed-locks-explained)
