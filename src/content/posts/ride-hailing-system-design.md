---
slug: ride-hailing-system-design
date: "2026-12-04"
title: "Ride-hailing system design: how to design Uber in an interview"
seoTitle: "Ride-Hailing System Design: How to Design Uber (Interview Guide)"
description: "Design a ride-hailing app like Uber or Ola for a system design interview: driver location updates, geospatial indexing with geohash or H3, matching, trip state machine, surge pricing, scaling and failure handling."
excerpt: "\"Design Uber\" is really two problems: tracking millions of moving drivers, and matching each rider with the right one in seconds. Here's a clear answer."
tag: "Backend"
tool: "/tools/interview-question-predictor"
keywords:
  - ride hailing system design
  - design uber
  - uber system design interview
  - geospatial index geohash
  - driver matching system design
  - system design interview questions
tldr:
  - "Drivers send their location every few seconds. Keep the latest positions in an in-memory geospatial index (geohash or H3 cells), not in the main database."
  - "Matching looks up drivers in the rider's cell and neighbouring cells, ranks them by estimated pickup time, and offers the ride to one driver at a time with a short timeout."
  - "A trip service owns each ride as a state machine (requested, matched, arriving, in progress, completed or cancelled) in a durable database, with idempotent state changes."
faqs:
  - q: "How does Uber find nearby drivers?"
    a: "The map is divided into cells using a geospatial index such as geohash or Uber's H3 hexagons. Each driver's latest location is stored under its cell. To find drivers near a rider, the system reads the rider's cell and the cells around it, then ranks those drivers by estimated time to reach the rider."
  - q: "How often do drivers send their location?"
    a: "Typically every few seconds while they're online. At scale that's hundreds of thousands of updates per second, which is why the latest positions are kept in memory with a short expiry rather than written to the main database."
  - q: "How do you prevent two riders from getting the same driver?"
    a: "Offer each ride to one driver at a time and reserve that driver atomically while the offer is open, for example with a conditional update or a short lock with an expiry. If the driver declines or the offer times out, release them and offer the ride to the next one."
  - q: "What database would you use for trips?"
    a: "A durable, strongly consistent store for trips and payments, such as a relational database sharded by city or trip ID. Location data is different: it is high-volume and short-lived, so it belongs in memory."
---

"Design Uber" (or Ola, Lyft, Grab) is a favourite system design question because it combines two hard problems: **tracking millions of moving objects** and **matching** them with riders fast, without double-booking anyone.

Here's a structure that works in a 45-minute interview.

<!-- cta -->

## Step 1: Requirements

**Functional:**
- Riders request a ride from A to B and see a price estimate.
- Nearby drivers get an offer; one accepts.
- Both see each other's live location until pickup and during the trip.
- Trip completes, payment is taken, both can rate.

**Non-functional:**
- **Matching in seconds.**
- **Never assign one driver to two riders.**
- High availability: an outage strands people.
- Scale: say 1 million drivers online at peak, sending a location every 4 seconds.

## Step 2: Estimate

1,000,000 drivers / 4 seconds = **250,000 location updates per second**. Ride requests are far fewer, maybe a few thousand per second at peak. So the design is dominated by **location writes**, not trips. Say this out loud: it shapes everything.

## Step 3: High-level design

![Driver app sends locations to the location service, which updates an in-memory geo index; the rider's request goes to matching, which queries the geo index, then hands the accepted ride to the trip service and trip database](/blog-images/ride-hailing-system-design/architecture.png "Locations in memory, trips in a durable database")

1. **Driver app** sends its position every few seconds to the **location service**.
2. The location service updates the driver's entry in an **in-memory geo index** (with a short expiry, so drivers who go silent disappear).
3. **Rider app** requests a ride. The **matching service** asks the geo index for nearby available drivers, ranks them and sends an offer.
4. When a driver accepts, the **trip service** creates the trip in a durable **trip database** and takes over.

## Step 4: The geospatial index

You can't scan a million drivers for every request. Divide the map into **cells**:

- **Geohash:** encodes latitude and longitude into a string; nearby places share a prefix. Simple, works with any key-value store.
- **H3:** Uber's open-source hexagonal grid. Hexagons have equal distances to all neighbours, which makes "nearby" more even.
- **Quadtree:** splits dense areas into smaller cells, good when density varies a lot.

Store each driver's latest location under its cell, in memory (for example Redis with geo commands, or a custom in-memory service sharded by region). To find nearby drivers: read the rider's cell and its neighbours, filter by availability, then rank.

Why neighbours? A rider near the edge of a cell may be closest to a driver in the next cell.

## Step 5: Matching

1. Get candidate drivers from nearby cells (say the 20 closest available).
2. **Rank by estimated time to pickup**, not straight-line distance. A driver 500 m away across a river may be 15 minutes away. ETA comes from a routing service.
3. **Offer to one driver at a time** with a short timeout (for example 10 to 15 seconds).
4. **Reserve the driver atomically** while the offer is open, so another request can't take them. A conditional update (`status = available` -> `offered`) or a short lock with an expiry works.
5. If they decline or time out, release them and offer to the next.

At very high demand, you can batch: collect requests for a second or two in an area and solve the matching for the whole batch, which gives better overall pickup times than first-come-first-served.

## Step 6: The trip as a state machine

```text
requested -> matched -> driver_arriving -> in_progress -> completed
     \-> cancelled (by rider, driver or timeout)
```

- The **trip service** owns this state in a **strongly consistent database** (relational, sharded by city or trip ID).
- Every state change is **idempotent**: phones retry on bad networks, so "start trip" sent twice must not break anything. See [idempotency keys](/blog/idempotency-keys-explained).
- Payments happen after `completed`, through a payment service with its own retries.

## Step 7: Live location to the rider

Once matched, the rider needs the driver's position every few seconds. The location service publishes updates for active trips, and a push channel delivers them to the rider's app. This is the same problem as live chat; see [WebSockets vs SSE vs long polling](/blog/websockets-vs-sse-vs-long-polling).

## Step 8: Pricing and surge

Price = base fare + distance + time, multiplied by a **surge factor** per area when demand exceeds supply. Compute supply (available drivers) and demand (requests) **per cell every minute or so**, and show the rider the price **before** they confirm.

## Step 9: Scaling and failures

- **Shard by geography.** Location and matching traffic for Mumbai never needs Bengaluru's data. Each city or region runs its own location and matching shards.
- **Location data can be lost briefly.** If a location node fails, drivers resend within seconds. Don't over-engineer durability for data that's replaced every 4 seconds.
- **Trips cannot be lost.** They live in the durable database with replication.
- **Hot areas** (an airport, a stadium after a match): split cells further, and add capacity to those shards.

## Follow-ups interviewers ask

- **"How do you estimate arrival time?"** A routing service on a road graph with live traffic, plus historical speed data per road segment and time of day.
- **"What if the driver's GPS is noisy?"** Snap locations to the road network ("map matching") and smooth over several readings.
- **"How do you handle pooled rides?"** Matching becomes a routing problem: add a rider only if the detour for existing riders stays under a limit.

## Summary

Keep **high-volume, short-lived location data in memory** with a geospatial index, **match** by ETA with one-at-a-time offers and atomic reservations, and keep **trips** in a **durable state machine** with idempotent updates. Shard everything by geography.
