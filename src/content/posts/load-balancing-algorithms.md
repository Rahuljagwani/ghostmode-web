---
slug: load-balancing-algorithms
date: "2026-12-07"
title: "Load balancing algorithms explained: round robin, least connections, consistent hashing and more"
seoTitle: "Load Balancing Algorithms Explained (System Design Interview)"
description: "Load balancing for system design interviews: L4 vs L7 load balancers, round robin, weighted, least connections, least response time, IP hash, consistent hashing, power of two choices, health checks, sticky sessions and global load balancing."
excerpt: "\"Put a load balancer in front\" is the start of an answer, not the answer. Here's how load balancers choose a server, and which algorithm fits which job."
tag: "Backend"
tool: "/tools/interview-question-predictor"
keywords:
  - load balancing algorithms
  - round robin vs least connections
  - l4 vs l7 load balancer
  - power of two choices
  - sticky sessions
  - system design interview questions
tldr:
  - "Round robin works when requests are similar. Least connections (or least response time) handles uneven or long requests better. Consistent hashing sends the same key to the same server for caches and sessions."
  - "Power of two choices (pick two servers at random, use the less busy one) gets close to the best balance with very little coordination, which is why large systems like it."
  - "Mention health checks, L4 vs L7, sticky sessions and their downsides, and how traffic is spread across regions with DNS or anycast."
faqs:
  - q: "What are the main load balancing algorithms?"
    a: "Round robin (each server in turn), weighted round robin (more traffic to bigger servers), least connections (server with the fewest active requests), least response time, IP or key hashing (same client or key to the same server), consistent hashing, and power of two random choices."
  - q: "What is the difference between L4 and L7 load balancing?"
    a: "An L4 load balancer works at the transport level (TCP or UDP) and routes by IP address and port without reading the request. An L7 load balancer reads HTTP and can route by path, header or cookie, terminate TLS, and retry, at a bit more cost per request."
  - q: "When should I use least connections instead of round robin?"
    a: "When requests take very different amounts of time, such as a mix of quick API calls and slow reports, or long-lived connections like WebSockets. Round robin would keep sending work to a server that's still busy with slow requests."
  - q: "What are sticky sessions and why avoid them?"
    a: "Sticky sessions send all requests from a user to the same server, usually because session data lives in that server's memory. They make scaling and deploys harder and cause uneven load. It's usually better to keep servers stateless and store sessions in a shared store such as Redis."
---

"Add a load balancer" appears in nearly every system design answer. Strong candidates go one step further and explain **how** it decides where each request goes, and what happens when a server is slow or dies.

<!-- cta -->

## L4 vs L7

- **L4 (transport layer):** routes TCP or UDP connections by IP and port, without reading the request. Very fast and cheap. Good for raw TCP, databases, very high throughput.
- **L7 (application layer):** reads HTTP. Can route `/api` and `/images` to different services, use headers or cookies, terminate TLS, add retries and rate limits. Slightly more work per request, far more control.

Most web systems use an L7 load balancer (or an API gateway) in front of services, sometimes behind an L4 layer.

## The algorithms

![Round robin, least connections, power of two choices and consistent hashing, with when to use each](/blog-images/load-balancing-algorithms/algorithms.png "Choose by how uneven requests are and whether keys must stick")

### Round robin

Each new request goes to the next server in the list. Simple, no state needed. Works well **when requests are similar** and servers are equal.

**Weighted round robin** gives bigger servers a larger share, for example during a migration to new instance types.

### Least connections

Send the request to the server with the **fewest active requests**. Better when request times vary a lot (a mix of 10 ms reads and 5 s reports) or for **long-lived connections** like WebSockets, where round robin can pile connections onto one server.

### Least response time

Like least connections, but also considers how fast each server is responding recently. Helps route around a server that's slow because of a noisy neighbour or garbage collection.

### IP hash or key hash

`hash(client IP or user ID) % N` picks the server. The same client keeps going to the same server. Problem: when N changes, most clients move. That's what consistent hashing fixes.

### Consistent hashing

Servers and keys sit on a hash ring; each key goes to the next server clockwise. When a server is added or removed, only about 1/N of keys move. Used for **caches** (so each key's cache lives on one node) and anything that benefits from locality. See [consistent hashing explained](/blog/consistent-hashing-explained).

### Power of two choices

Pick **two servers at random** and send the request to the less busy one. It sounds too simple, but research by Michael Mitzenmacher showed it dramatically reduces the worst-case load compared with picking one at random, and it gets close to least connections without every load balancer needing a perfect, shared view of all servers. Envoy and NGINX both offer variants of it.

## Health checks

Whatever the algorithm, the load balancer must stop sending traffic to broken servers:

- **Active checks:** call `/health` every few seconds; remove a server after a few failures and add it back after a few successes.
- **Passive checks:** watch real traffic; if a server returns many errors or timeouts, eject it for a while (outlier detection).
- Make `/health` meaningful but cheap. It should fail if the server can't do its job, but it shouldn't run expensive queries.

## Sticky sessions

Sticky sessions send a user to the same server every time, usually because their session lives in that server's memory.

**Downsides:** uneven load, harder deploys (draining a server logs users out or breaks their flow), and lost sessions when a server dies.

**Better:** make servers **stateless** and store sessions in a shared store (Redis or a database) or in a signed token. Then any server can handle any request.

## Global load balancing

For users in many regions:

- **DNS-based routing:** return the IP of the nearest or healthiest region (latency-based or geo DNS).
- **Anycast:** the same IP is announced from many locations; the network routes users to the nearest one. Common for CDNs and global edge load balancers.
- **Failover:** if a region is unhealthy, stop sending traffic there. Keep DNS TTLs short enough for this to work quickly.

## Interview answer template

*"I'd put an L7 load balancer in front of stateless API servers, using least connections because some requests are slow reports. Health checks remove failing instances, sessions are in Redis so there's no stickiness, and the cache tier uses consistent hashing so each key lives on one node. For two regions, I'd use latency-based DNS with failover."*

Related: [rate limiter system design](/blog/rate-limiter-system-design), [caching strategies](/blog/caching-strategies-system-design) and [WebSockets vs SSE](/blog/websockets-vs-sse-vs-long-polling) (long-lived connections change how you balance load).
