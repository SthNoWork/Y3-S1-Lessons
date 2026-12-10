# Software Engineering Concepts — Course Overview

> **What Software Engineering Concepts Means (Bass, Clements, Kazman — *Software Architecture in Practice*, Ch. 1):**
> **Software architecture** is *"the structures needed to reason about a system: its elements, the relations between them, and the properties of both."* By Booch's rule of thumb, **architecture is the design that is expensive to change** because much code, stored data, or many teams/external parties depend on it—whereas **design** covers local decisions inside one element (algorithms, local data structures).

---

## 6 Core Ideas Behind the Course

1. **Expensive Decisions & Quality Attributes:** Make high-change-cost decisions deliberately and early, drive them with **measurable 6-part quality-attribute scenarios** ranked in a utility tree (`(H,H)` / `(H,M)` drivers), document them in **ADRs**, and evaluate trade-offs with **ATAM**.
2. **Separation of Concerns, SOLID & Modern Java Patterns:** Modularise around decisions likely to change (information hiding, high cohesion, low coupling, Dependency Inversion at borders). In Java 25, patterns (`Strategy`, `Observer`, `Command`, `Factory`) shrink to functional interfaces, lambdas, `sealed` interfaces, and `record`s.
3. **Presentation Separation (MVC → MVP → MVVM):** Keep domain rules, parsing, and aggregation toolkit-free (`model`, `ingest`, `engine`). Move from **MVC** (view observes model, thin controller) to **MVP Passive View** (presenter formats and pushes to a screen interface) to **MVVM** (ViewModel exposes observable properties & `Command`s on `javafx.base` alone, freeing the FX Application Thread via background `Task`s).
4. **Multithreaded Design Structures & Safe-by-Design (Ch. 4):** Speed up CPU-bound work with platform thread pools (`≈ availableProcessors()`), `Split-and-Combine`, `Pipeline`, or `ForkJoinPool`, and I/O-bound waiting work with **Virtual Threads**. Avoid race conditions by design via **immutability**, **thread confinement**, and **message passing** (`BlockingQueue`, `Future`).
5. **Synchronization & Happens-Before (Ch. 5):** When threads must share mutable state, guard every read and write with the **same lock** (`synchronized`, `ReentrantLock`, `ReadWriteLock`), use `volatile` for visibility-only flags (never `count++`), prefer atomic classes (`LongAdder`, `AtomicReference`, `ConcurrentHashMap.merge`) and ready-made synchronizers (`CountDownLatch`, `Semaphore`, `CyclicBarrier`), and prevent deadlock via one **global lock order** and timeouts.
6. **OS Multitasking, Processes & Virtual Threads (Ch. 6):** Understand preemptive OS scheduling vs cooperative event loops/virtual threads, context-switch cost (`~4 µs` platform vs `~0.6 µs` virtual), `ProcessBuilder` timeouts and crash containment across separate JVMs, and honest measurement (`1` warm-up + `5` runs, median, CPU utilisation, throughput, p50/p95 latency).

---

## Chapter Map

| Week / Ch | Title | Exam Scope | Slides | Linked Lab |
|---|---|---|---|---|
| **Ch. 01** | Introduction to Software Engineering Concepts | **Midterm** | [w01-chapter.html](Slides/w01-chapter.html) (30) | [lab-01.html](Practical/lab-01.html) |
| **Ch. 02** | Model View Controller (MVC) design pattern | **Midterm** | [w02-chapter.html](Slides/w02-chapter.html) (27) | [lab-02.html](Practical/lab-02.html) |
| **Ch. 03** | Model View ViewModel (MVVM) design pattern | **Midterm** | [w03-chapter.html](Slides/w03-chapter.html) (26) | [lab-03.html](Practical/lab-03.html) |
| **Ch. 04** | Multithreaded design structures | **Midterm** | [w04-chapter.html](Slides/w04-chapter.html) (27) | [lab-04.html](Practical/lab-04.html) |
| **Ch. 05** | Threads communication and synchronization | Final | [w05-chapter.html](Slides/w05-chapter.html) (29) | — |
| **Ch. 06** | Concept of Multitasking | Final | [w06-chapter.html](Slides/w06-chapter.html) (29) | — |

---

## Recurring Case Study: Angkor Mart Monthly Sales Report

- **System:** `sales-report` (package `edu.itc.salesreport`, JDK 25 LTS, Maven, JavaFX 25, JUnit 6).
- **Branches & Input:** 3 branches (`PNH`, `REP`, `BTB`), daily CSVs `data/yyyy-MM/BRANCH-yyyy-MM-dd.csv`.
- **Money Invariant (Fixed Early):** $\text{line revenue} = \text{quantity} \times \text{unit\_price} - \text{discount}$ using `BigDecimal`, scale `2`, `RoundingMode.HALF_UP` (never `double`).
- **Month Capacity Estimate (Ch. 1):** $3\text{ branches} \times 30\text{ days} \times 33,000\text{ rows} = 2,970,000 \approx 3\text{ M}$ rows; $\approx 80\text{ B/row} \times 2.97\text{ M} \approx 238\text{ MB/month}$.

---

## Exam Math & Formula Cheat Sheet

| Formula | Equation | Meaning / Exam Trap |
|---|---|---|
| **Package Instability** | $$I = \frac{C_e}{C_a + C_e}$$ | $C_a$ = incoming dependants, $C_e$ = outgoing dependencies. $I \to 0$ stable; $I \to 1$ unstable. |
| **Speed-up** | $$S(N) = \frac{T(1)}{T(N)}$$ | Sequential time divided by $N$-thread time. |
| **Amdahl's Law** | $$S(N) = \frac{1}{s + \frac{1 - s}{N}}, \quad S_{\max} = \frac{1}{s}$$ | $s$ = serial fraction ($0 < s \le 1$). Even $s = 10\%$ caps speed-up at $10\times$ for $N \to \infty$. |
| **60 Hz Lost Frames** | $$\text{frame} = \frac{1000}{60} \approx 16.7\text{ ms}, \quad \text{lost} \approx \frac{t_{\text{block}}}{16.7}$$ | Blocking the FX Application Thread drops 1 frame every $16.7\text{ ms}$. |
| **Fixed Pool Wait Time** | $$T \approx \left\lceil \frac{\text{tasks}}{\text{pool size}} \right\rceil \times t_{\text{wait}}$$ | $10,000$ waiting tasks ($100\text{ ms}$) on pool of $200$ = $50 \times 0.1\text{ s} = 5\text{ s}$. |
| **Pipeline Throughput** | $$\text{Throughput} \approx \min(\text{stage}_1, \text{stage}_2, \dots)$$ | Slowest stage sets the pace of the entire pipeline. |
| **CPU Utilisation (Ch. 6)** | $$U_{\text{CPU}} = \frac{T_{\text{CPU}}}{T_{\text{wall}} \times N_{\text{logical CPUs}}}$$ | Low $U_{\text{CPU}}$ = tasks are waiting (add concurrency); high $U_{\text{CPU}}$ = CPU-bound. |

---

## Technical Vocabulary Decoder

| Term | Plain Definition |
|---|---|
| **Architectural Driver** | A scenario ranked `(H,H)` or `(H,M)` in a utility tree (high business importance + high/medium architectural difficulty). |
| **Information Hiding (Parnas)** | Modularising around design decisions likely to change (file format, engine, renderer) rather than processing steps. |
| **Composition Root** | The single startup place (e.g., `Application.start` / `main`) that wires concrete implementations into interfaces. |
| **ATAM Sensitivity vs Trade-off Point** | A sensitivity point strongly affects *one* quality attribute; a trade-off point pulls *multiple* attributes in opposite directions. |
| **Smart UI Anti-Pattern** | Putting I/O, parsing, filtering, business totals, and widget updates all inside one UI event handler. |
| **Anaemic Domain Model** | Data-only classes (`getters`/`setters`) whose business rules leaked into controllers or services. |
| **Lapsed Listener** | A closed view that forgot `removeListener()`, staying reachable from the model and leaking memory/repaints. |
| **Passive View (MVP)** | A view interface with setters only; the presenter formats all text and pushes values into it, making 100% of display logic unit-testable. |
| **Front Controller (Web MVC)** | Single entry point (`DispatcherServlet`) routing each HTTP request to a handler and rendering a template view per request. |
| **Lazy Binding (JavaFX)** | A computed binding marks itself invalid on dependency changes and recomputes only on `get()` (unless a `ChangeListener` forces eager evaluation). |
| **InvalidationListener vs ChangeListener** | `InvalidationListener` signals "something changed" (keeps bindings lazy); `ChangeListener` supplies `(obs, oldVal, newVal)` and forces immediate recomputation. |
| **FX Application Thread** | JavaFX's single UI event-loop thread; blocking it freezes input and painting. |
| **Interleaving** | Unpredictable mixing of steps across threads chosen by the OS scheduler. |
| **Lost Update** | Two threads execute read-modify-write (`count++`) concurrently and one overwrites the other's increment. |
| **Thread Confinement** | Keeping mutable data reachable by only one thread (e.g., one `MonthAggregator` per task) so no lock is needed. |
| **Poison Pill** | A special sentinel item placed in a `BlockingQueue` telling a consumer to stop (`1 pill per consumer`, sent in `finally`). |
| **Work Stealing (`ForkJoinPool`)** | Idle pool threads steal forked subtasks from busy threads' queues to keep all cores busy. |
| **Happens-Before (JLS §17.4.5)** | Visibility guarantee: writes before action $A$ are visible to reads after $B$ (same lock unlock→lock, `volatile` write→read, `start()`, `join()`). |
| **Compare-and-Swap (CAS)** | Atomic CPU instruction ("update to new value only if current equals expected") underlying `Atomic*` classes. |
| **Back-Pressure (Reactive Streams)** | Consumer requests $N$ items via `Subscription.request(n)` so a fast producer cannot overflow memory. |
| **Pinning (Virtual Threads)** | When a virtual thread blocks inside native code or a pinned frame and cannot unmount from its carrier platform thread. |
| **IPC & Idempotency (Ch 7)** | Processes share no memory; use pipes (`flush()`, logs on `stderr`), `.tmp` + `ATOMIC_MOVE`, TCP framing, Jackson/Protobuf, RabbitMQ acks, timeouts, and idempotent keys. |
| **Quarantine & `RunKey` (Ch 8)** | Validate CSV rows to quarantine (`PARTIAL` on broken file), merge thread-confined totals, and hash sorted inputs (SHA-256) for idempotent monthly re-runs; Amdahl $1/(s+(1-s)/N)$. |
| **Microservices & Resilience (Ch 9)** | Split by business capability with Database-per-Service; use REST (`4xx`/`5xx`), `RestClient`, idempotent events, compensating Sagas, timeouts, Circuit Breakers, and Bulkheads. |
| **Stateless Scaling & K8s (Ch 10)** | Keep replicas stateless (DB/Redis), add `@Cacheable` + TTL/eviction, Docker/Compose, K8s Deployments/Services/HPA, Actuator probes, Little’s Law ($L = \\lambda W$), and `p95` load tests. |
| **Build Engineering & SBOM (Ch 11)** | Maven `dependency:tree -Dverbose` (nearest wins) + `<dependencyManagement>` / BOMs (first wins), Gradle (`UP-TO-DATE`), `outputTimestamp` reproducible builds, CI, Jib, CycloneDX SBOMs. |
| **Polyglot & FFM API (Ch 12)** | Kotlin bytecode interop (`val` → `getX()`), Python subprocess (close `stdin`, timeout) or HTTP/gRPC, exact money as strings/cents, and FFM (`Linker`, `Arena`, `MemorySegment`) replacing JNI. |
| **Internal & External DSLs (Ch 13)** | Java fluent builders (`return this`) / Kotlin receiver lambdas; EBNF + ANTLR 4 (`keywords` before `NAME`), isolated `ReportSpec` model, `ErrorCollector`, and golden-file tests. |

---

## Related in Other Subjects
- **C4 Diagrams, ADRs, Architectural Styles, MVC/Modular Monoliths & Event-Driven Messaging:** Explored at the system-design level in [Software System Architecture — Overview](#Software%20System%20Architecture/overview.md) (Weeks 1–7).
- **Network Delay, Capacity & Transport Reliability:** Connects with Angkor Mart branch upload/latency math in [Network System Design — Overview](#Network%20System%20Design/overview.md) (Weeks 1–6).
