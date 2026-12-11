# Software System Architecture — Course Overview

## What Is Software Architecture?

> “The software architecture of a system is the set of structures needed to reason about the system. These structures comprise software elements, relations among them, and properties of both.”
> — _Bass, Clements and Kazman, Software Architecture in Practice_ (Week 1, Slide 6)

> “A shorter version: architecture is **the important stuff**, the decisions that are hard to change later.”
> — _After Ralph Johnson, as quoted by Martin Fowler_ (Week 1, Slide 6)

> [!NOTE]
> **Why It Matters:** Almost any structure can deliver the features. Software architecture is about structuring the system so it delivers the required **speed, uptime, security, and ease of change**—without breaking when traffic grows or a server fails.

---

## 6 Core Ideas Behind the Subject

1. **Structure determines quality attributes:** Functional features work in almost any layout, but architectural structure governs **latency, throughput, availability, security, and modifiability** under load and partial failure.
2. **Focus on hard-to-change decisions and trade-offs:** Architecture centers on structural choices that take weeks or months to reverse. Every architectural choice trades off competing qualities (e.g., consistency vs availability, simplicity vs team autonomy) based on drivers and constraints.
3. **Maintain high cohesion and loose coupling:** Group code that changes for the same reason inside one module/bounded context, and communicate across small, stable interfaces (ports) so internals or storage can change independently.
4. **Start with a Modular Monolith, split only when justified:** System boundaries tend to mirror team communication (*Conway's Law*). Small teams ship faster in a clean **Modular Monolith** and extract microservices only when independent scaling, fault isolation, or team autonomy justifies distributed overhead.
5. **Design for network and process failures:** Every RPC/HTTP call can time out, drop, or duplicate. Pair stateless servers with **idempotency keys**, asynchronous **message brokers**, **dead-letter queues (DLQs)**, **sagas**, and the **transactional outbox** to avoid dual-write corruption.
6. **Quantify requirements and record decisions:** Replace vague adjectives (*"fast"*, *"reliable"*) with measurable **Quality Attribute Scenarios (QAS)** and back-of-the-envelope **QPS/storage estimates**, documented via **C4 diagrams** and **Architecture Decision Records (ADRs)** in Git.

---

## 16-Week Course Map (Week 1, Slide 3)

| Weeks           | Phase                         | Topics Covered                                          |
| :-------------- | :---------------------------- | :------------------------------------------------------ |
| **Weeks 1–2**   | **Foundations** _(Midterm)_   | Drivers, quality attributes, C4, ADRs, estimates        |
| **Weeks 3–4**   | **Communication** _(Midterm)_ | Networking, DNS, HTTP, CDN, web concepts, APIs          |
| **Weeks 5–7**   | **Styles** _(Midterm)_        | Monolith, modular, microservices, DDD, events           |
| **Week 8**      | **Midterm exam**              | Covers weeks 1–7                                        |
| **Weeks 9–12**  | **Scale and data**            | Load balancing, databases, distributed data, caching    |
| **Weeks 13–14** | **Operate**                   | Reliability, disaster recovery, observability, security |
| **Week 15**     | **Evolve**                    | Deployment, migration, AI-era systems, presentations    |
| **Week 16**     | **Final exam**                | Whole course                                            |

### Midterm Breakdown (Weeks 1–7)

| Week       | Topic                                              | Subtitle                                                                             |
| :--------- | :------------------------------------------------- | :----------------------------------------------------------------------------------- |
| **Week 1** | Introduction to Software Architecture              | What architecture is, why it matters, and how to describe what a system must do well |
| **Week 2** | Designing and Documenting Architecture             | Draw it, decide it, write it down, and size it with numbers                          |
| **Week 3** | Networking and Communication                       | What really happens between typing a URL and seeing the page                         |
| **Week 4** | Web Concepts and API Design                        | Sessions, tokens, good APIs, gateways, data formats and CORS                         |
| **Week 5** | Architectural Styles I: Monolith, Layered, Modular | How to structure one application so it stays easy to change                          |
| **Week 6** | Architectural Styles II: Microservices and DDD     | Where to draw service boundaries, and whether to split at all                        |
| **Week 7** | Event-Driven Architecture and Messaging            | Queues, streams, delivery guarantees, sagas and the outbox                           |
| **Week 9** | Scalability and Load Balancing                     | Scaling up and out, stateless services, load balancers and autoscaling               |
| **Week 10** | Data Storage I: Choosing and Using Databases      | Storage types, ACID and isolation, NoSQL families, modelling, indexes and query plans |
| **Week 11** | Data Storage II: Distributed Data                  | Replication, sharding, CAP and PACELC, quorums, object storage and big data          |

---

## Our Case Study All Semester: FoodHub (Phnom Penh)

Customers order from restaurants, riders deliver, and people pay by card, KHQR or cash.

```mermaid
flowchart TD
  subgraph DRV["1. Architectural Drivers"]
    F["Functional (Features)"]
    Q["Quality Attributes (Speed, Uptime, Security)"]
    C["Constraints (Team, Time, KHQR)"]
  end

  DRV -->|"Decisions & Trade-offs"| FH

  subgraph FH["2. FoodHub System (6 Modules)"]
    CAT["Catalog"]
    ORD["Ordering"]
    PAY["Payment"]
    DEL["Delivery / Riders"]
    NOT["Notifications"]
    ANA["Analytics"]
  end

  FH -->|"Key Design Questions"| LENS

  subgraph LENS["3. Core Architecture Questions"]
    L1["Sync HTTP vs Async Events"]
    L2["Shared DB vs DB-per-Service"]
    L3["Retries, Outbox & Sagas"]
    L4["QPS, Latency & 99.9% Uptime"]
  end
```

### FoodHub Numbers & Constraints (Weeks 1–2 Slides & Handouts)

| Category             | Exact Figures & Constraints                                                                                                                                                                                                |
| :------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Scale**            | `200,000` registered users · `20,000` orders per day · `1,500` restaurants (~50 menu items each) · `800` riders                                                                                                            |
| **Multipliers**      | **5×** the average load at lunch and dinner peaks · **10×** growth expected within two years                                                                                                                               |
| **Constraints**      | Launch in **6 months** · **8 developers** who know TypeScript (NestJS and Vue) · **no dedicated operations staff** · must integrate **KHQR and bank payment APIs** · riders use **low-cost Android phones on mobile data** |
| **Traffic (QPS)**    | `20,000 ÷ 86,400 = 0.23` orders/s avg (`1.16`/s peak, `11.6`/s in 2 yrs) · 30 API calls/order → `600,000/day → 7 QPS` avg → **35 QPS** at peak → **350 QPS** in 2 yrs _(mental maths: `~100,000 s/day`)_                   |
| **Storage**          | Order data: `20,000 × 2 KB ≈ 40 MB per day ≈ 15 GB per year` · Menu photos: `1,500 × 50 × 200 KB ≈ 15 GB`                                                                                                                  |
| **Rider GPS**        | `400` active riders (50% at peak), one update every 5 s → **≈ 80 writes per second** (more than orders!)                                                                                                                   |
| **Useful Latencies** | Read from memory `≈ 100 ns` · Round trip in a data centre `≈ 0.5 ms` · Read 1 MB from SSD `≈ 1 ms` · Phnom Penh ↔ Singapore `≈ 30–50 ms` · Mobile 4G round trip `≈ 50–100 ms` (first HTTPS page `300–500 ms`)              |
| **Availability**     | `99.9%` of a 30-day month = **≈ 43 min** downtime (`30 × 24 × 60 × 0.001`) · 3 services at `99.9%` in sequence = `0.999³ ≈ 99.7%`                                                                                          |

### Core Exam Formulas

- **Average QPS:** $\text{Average QPS} = \frac{\text{Total Daily Requests}}{86,400}$ *(mental math: $\div 100,000$)*
- **Peak QPS:** $\text{Peak QPS} = \text{Average QPS} \times \text{Peak Multiplier}$ *(FoodHub: $5\times$)*
- **Yearly Storage:** $\text{Yearly Storage} = \text{Daily Records} \times \text{Record Size} \times 365$
- **Monthly Downtime (30-day month = `43,200 min`):** `99.9%` ("three nines") = $0.001 \times 43,200 \approx 43\text{ min}$ · `99.99%` ("four nines") = $0.0001 \times 43,200 \approx 4.3\text{ min}$ · Sequential chain = $A_1 \times A_2 \times A_3$ ($0.999^3 \approx 99.7\%$).

---

## Quick Reference: HTTP Status Codes & Technical Vocabulary

### HTTP Status Codes

| Code                            | Meaning                     | When Used                                                                        |
| :------------------------------ | :-------------------------- | :------------------------------------------------------------------------------- |
| **`200 OK`**                    | Standard success            | `GET` / `PATCH` / `PUT` (or cached `Idempotency-Key` retry)                      |
| **`201 Created`**               | Resource created            | Successful `POST` creating a new resource (e.g., `POST /v1/orders` + `Location`) |
| **`204 No Content`**            | Success, empty body         | Successful `DELETE` removing a resource                                          |
| **`400 Bad Request`**           | Client validation error     | Wrong field type, missing field, bad query                                       |
| **`401 Unauthorized`**          | Not logged in               | Missing, expired, or invalid session/token                                       |
| **`403 Forbidden`**             | Not allowed                 | Logged in, but lacks permission (e.g., deleting someone else's review)           |
| **`404 Not Found`**             | Missing resource            | Unknown ID or route                                                              |
| **`409 Conflict`**              | State / uniqueness conflict | Duplicate review or illegal order status change (`PLACED → DELIVERED`)           |
| **`500 Internal Server Error`** | Server crash                | Unhandled backend error                                                          |
| **`502 Bad Gateway`**           | Upstream unreachable        | Reverse proxy (nginx) cannot reach a stopped/crashed backend                     |

### Technical Vocabulary Decoder

| Term                               | Meaning                                                                                                                                                          | FoodHub Example                                                                                                   |
| :--------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------- |
| **QAS (Quality Attribute Scenario)** | Six-part testable specification (`Source`, `Stimulus`, `Environment`, `Artifact`, `Response`, `Response Measure`) replacing vague wishes.                         | Under $5\times$ peak load, `POST /v1/orders` responds in $p95 \le 300\text{ ms}$.                                 |
| **ADR (Architecture Decision Record)** | Short versioned Markdown record (`Context`, `Decision`, `Consequences`, `Status`) capturing why a hard-to-change choice was made.                               | ADR-001: Choose Modular Monolith over Microservices for 8 developers launching in 6 months.                       |
| **C4 Model**                       | Four hierarchical architecture zoom levels: **Context** (L1), **Container** (L2), **Component** (L3), **Code** (L4).                                             | L2 shows Vue SPA, NestJS API, Postgres, Redis, and RabbitMQ as deployable containers.                             |
| **Conway's Law**                   | Organizations design systems whose communication structure mirrors their team structure.                                                                         | One 8-dev team fits a Modular Monolith; independent multi-squad orgs motivate service splits.                      |
| **TLS 1.3 & ECDHE**                | Transport Layer Security encrypting HTTP into HTTPS in 1-RTT using ephemeral Diffie-Hellman key exchange and X.509 certificates.                                   | Protects mobile 4G checkout traffic and KHQR payloads against eavesdropping.                                       |
| **CORS & Origin**                  | Browser security policy (`scheme + host + port`) restricting cross-origin JS requests unless the server sends explicit `Access-Control-Allow-*` headers.          | Browser on `https://foodhub.com.kh` calls `https://api.foodhub.com.kh`.                                           |
| **Idempotent & Idempotency Key**   | Repeating the same operation produces the **same final effect** as executing it once; `Idempotency-Key` deduplicates `POST` retries.                             | `POST /v1/orders` with `Idempotency-Key` returns the first order on retry; consumer skips already-seen `eventId`. |
| **Stateless vs Stateful**          | **Stateless:** each request carries all needed context (any replica can serve). **Stateful:** server keeps client state in local memory.                         | Stateless replicas scale out behind nginx; an in-memory `SESSIONS` Map breaks on restart or across 3 servers.     |
| **High Cohesion / Loose Coupling** | **High cohesion:** related rules live together. **Loose coupling:** modules depend on small, stable interfaces rather than internals.                            | All order rules live in `OrderingModule`; it calls `CatalogService` instead of `CatalogRepository`.               |
| **Hexagonal (Ports & Adapters)**   | Application core defines inward/outward **Ports** (interfaces); external DBs/APIs plug in via **Adapters** so dependencies point inward.                         | Swap `InMemoryOrderRepo` for `PostgresOrderRepo` without changing domain rules.                                   |
| **Temporal Coupling**              | Caller fails immediately whenever a synchronous downstream dependency is slow or down.                                                                           | 3 sync REST calls at `99.9%` drop chain availability to $0.999^3 \approx 99.7\%$.                                 |
| **Eventual Consistency**           | Replicas or services converge asynchronously via events rather than updating in a single atomic lock.                                                              | Ordering updates its local restaurant snapshot shortly after Catalog publishes `RestaurantRenamed`.               |
| **Reverse Proxy & Upstream**       | **Reverse proxy** terminates TLS, routes traffic, and hides internal ports in front of **upstream** backend servers.                                             | nginx on `:443` proxies to NestJS `:3000`; stopped backend returns `502 Bad Gateway`.                             |
| **Bounded Context & Ubiquitous Language** | A boundary where domain terms have one exact meaning shared by developers and domain experts.                                                               | `"Order"` in Ordering = items, prices, rules; `"Order"` in Delivery = pickup, drop-off, rider, ETA.               |
| **ACL vs Conformist**              | **Anti-Corruption Layer (ACL)** translates an external model into yours; **Conformist** adopts the upstream API model directly.                                  | ACL maps messy bank codes to FoodHub statuses; Conformist adopts KHQR's standard API payload.                    |
| **Dual-Write & 2PC**               | Writing DB + publishing to broker cannot share one atomic commit without slow **Two-Phase Commit (2PC)** coordinator locks.                                      | Order commits to Postgres, then crashes before RabbitMQ receives `OrderPlaced`.                                   |
| **Transactional Outbox & CDC**     | Write domain row + `outbox` row in **one local DB transaction**, then a relay worker or **Change Data Capture (CDC)** (e.g., Debezium) publishes to the broker.  | Guarantees at-least-once event publishing without distributed 2PC locks.                                          |
| **Compensating Action (Saga)**     | Multi-step workflow across services where failures trigger explicit undo actions instead of distributed rollback.                                                 | Restaurant rejects after payment → Payment emits `RefundIssued`, order marked `REJECTED`.                         |
| **CQRS & Event Sourcing**          | **CQRS:** separate write and read models. **Event sourcing:** persist immutable domain events as source of truth and replay for state.                           | Fast read projection for restaurant dashboard; append-only payment ledger for auditability.                       |
| **DLQ & Prefetch**                 | **DLQ:** dead-letter queue isolating poison messages after bounded retries. **Prefetch:** cap on unacknowledged messages pushed to one worker.                   | `ch.nack(msg, false, false)` routes bad messages to `kitchen.dlq`; `prefetch(1)` balances worker load.            |
| **L4 vs L7 Load Balancer (W9)**    | **L4** routes by IP + TCP/UDP port (TLS passthrough); **L7** inspects HTTP path/headers/cookies and terminates TLS (`nginx`, ALB).                                | `/api` → NestJS instances, `/` → Vue web app; `GET /health` + connection draining.                                |
| **Sticky Sessions vs Shared State (W9)** | **Sticky sessions** pin a client to 1 replica (breaks on crash/scale-down); **shared state** (Redis/Postgres/JWT) lets any replica answer.                      | Moving `Map` orders to Postgres fixes 2/3 `404`s across 3 FoodHub replicas.                                       |
| **Autoscaling Cool-Down (W9)**     | Minimum wait (`3–5 min`) between scale-out/in actions alongside `min >= 2` and `max` caps to prevent oscillation (flapping).                                     | Reactive (`CPU > 70%` for 3 min) + Scheduled (`11:00–13:30` lunch peak) + `N+1` capacity math.                   |
| **ACID & Isolation Levels (W10)**  | Atomicity, Consistency, Isolation, Durability; Postgres defaults to **Read Committed** (prevents Dirty Reads, not Lost Updates).                                   | Order + items commit together; Repeatable Read detects Lost Updates via retry error.                              |
| **Optimistic vs Pessimistic Locking (W10)** | **Pessimistic (`FOR UPDATE`):** locks rows so others wait; **Optimistic (`version`):** checks version on `UPDATE` and retries on `0` rows.                    | `FOR UPDATE` for high-conflict wallets; `version` column for rare menu edits.                                     |
| **Composite & Covering Index (W10)** | **Composite:** multi-column B-tree where leftmost order matters; **Covering:** includes all selected columns so Postgres skips table heap lookups.              | `(customer_id, created_at DESC)` filters & sorts in one index walk (`91.6 ms → 0.13 ms`).                         |
| **Keyset vs `OFFSET` Pagination (W10)** | Keyset (`WHERE id < :last`) jumps straight to the cursor (`0.04 ms`), whereas `OFFSET 100000` reads and discards 100k rows (`17 ms`).                            | Paginate FoodHub order history by `(created_at, id)` cursor instead of `OFFSET`.                                  |
| **Polyglot Persistence (W10)**     | Starting with 1 RDBMS source of truth and adding specialized stores (Redis, S3/MinIO, OpenSearch) only when measured, synced via events/CDC.                      | Postgres = orders/menus; Redis = sessions/GPS; S3/MinIO = photos; OpenSearch = dish search.                       |
| **Replication Topologies (W11)**   | **Primary/replica** (1 writer, simple), **Multi-leader** (per-region writes, conflict resolution), **Leaderless** (client quorum to N nodes).                    | Postgres primary/replica for orders; Cassandra/DynamoDB leaderless quorum.                                        |
| **Read-Your-Writes (W11)**         | Routing a user's own reads to the primary briefly (or until replica LSN catches up) so async replication lag does not hide fresh writes.                           | Customer sees newly placed order immediately despite async read replicas.                                         |
| **Consistent Hashing & Vnodes (W11)** | Hashing keys + shards onto a ring (virtual nodes spread each shard evenly) so adding a shard moves only `~1/N` keys instead of `~80%`.                        | Scaling 4 → 5 shards moves 17% of keys with 6% max skew (100 vnodes).                                             |
| **CAP vs PACELC (W11)**            | **CAP:** during a partition (`P`), choose `C` (linearizable) or `A`. **PACELC:** else (`E`), trade latency (`L`) vs consistency (`C`).                            | DynamoDB/Cassandra (`PA/EL`), Postgres sync/Spanner (`PC/EC`), MongoDB (`PA/EC`).                                 |
| **Quorum ($R + W > N$) (W11)**     | Read set `R` + write set `W` > replicas `N` guarantees at least 1 replica overlaps with the latest write.                                                          | $N=3, W=2, R=2$ (balanced); $W=1, R=3$ (fast writes); $W=3, R=1$ (fast reads).                                    |
| **Pre-Signed URLs & Lifecycle (W11)** | Short-lived signed S3/MinIO URLs + CDN serve files without hitting the API; lifecycle rules tier `standard → archive → delete`.                                 | Food photos via CDN; delivery proofs archived after 90 days, deleted at 2 years.                                  |
| **Data Lake / Warehouse / Lakehouse (W11)** | **Lake:** raw files in object storage; **Warehouse:** cleaned SQL tables; **Lakehouse:** warehouse tables over lake storage (Batch vs Stream).            | Nightly Spark/SQL payout batch vs live Kafka Streams/Flink order dashboard.                                       |

---

## Related in Other Subjects
- **C4 Diagrams, ADRs, ATAM, MVC/MVP/MVVM, Architectural Styles & Concurrency:** Directly overlaps with [Software Engineering Concepts — Overview](#Software%20Engineering%20Concepts/overview.md) (Chapters 1–4).
- **IP/NAT, TCP vs UDP, HTTP/2–3, TLS & DNS Mechanics:** Deepened at the transport & packet level in [Network System Design — Overview](#Network%20System%20Design/overview.md) (Weeks 1–6).
