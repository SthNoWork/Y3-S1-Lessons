# Network System Design (SE026) — Course Overview

## What Is Network System Design?

Network System Design (`SE026`) is the discipline of architecting, analyzing, and validating how endpoints, access devices (Wi-Fi access points, Ethernet switches), routers, and distributed application services interconnect so user workflows execute **reliably**, **within latency and throughput targets**, and **under clear trust boundaries**—backed by empirical evidence (packet captures, socket traces, CLI diagnostics, and quantitative calculations) rather than assumptions.

- **Standard Textbook Definition (*Kurose & Ross, Computer Networking: A Top-Down Approach*, 8th ed.):** A computer network is an interconnected infrastructure of **end systems** (hosts), **communication links**, and **packet switches** (routers and link-layer switches) running **layered protocols** that govern the format, order, and actions taken upon transmission and receipt of messages to deliver communication services to distributed applications.

> [!NOTE]
> **The Core Dilemma:** Sending `"hello"` between two processes on `127.0.0.1` proves only that the local loopback stack works. Designing a real campus network for 60 student laptops, 5 staff PCs, a local printer, and remote Moodle requires separating independent failure layers (DNS, TCP, TLS, HTTP), locating the true bottleneck link, enforcing trust boundaries, and sizing windows and pipelines so protocols do not spend 95% of every RTT sitting idle.

---

## 6 Core Ideas Behind the Subject

1. **Requirements drive topology, not vendor hardware:** Separate **Requirements** (what users need), **Constraints** (fixed limits), **Assumptions** (claims requiring confirmation), and **Open questions** (missing facts)—never fabricate budgets, user counts, or link capacities.
2. **Every hop adds nodal delay and a single bottleneck bounds throughput:** End-to-end packet delay sums nodal processing ($d_{\text{proc}}$), queueing ($d_{\text{queue}}$, driven by traffic intensity $La/R$), transmission ($d_{\text{trans}} = L/R$), and propagation ($d_{\text{prop}} = d/s$). Ideal sustained throughput is capped by the **slowest (bottleneck) link** along the path.
3. **Protocol layering isolates concerns and routers rewrite Layer-2 frames:** Applications communicate via sockets (`IP + protocol + port`); Transport (`TCP`/`UDP`) provides process-to-process delivery; Network (`IP`) routes datagrams host-to-host; Link (`Ethernet`/`802.11`) transfers frames hop-by-hop. A router strips the incoming link header $H_l$ and builds a new frame for the outgoing link while preserving source/destination IP ($H_n$, absent NAT or tunnels).
4. **Diagnostic layers are independent dependencies:** Name resolution (**DNS**), transport reachability (**TCP**), encryption (**TLS**), and **HTTP** responses fail independently. An `HTTP 200 OK` with `Content-Type: text/html` may still be a login redirect rather than a PDF, and ICMP `ping` reachability never proves application authentication or multi-user capacity.
5. **Unreliable channels require sequence spaces, acknowledgements, timers, and framing:** TCP delivers an ordered **byte stream** (requiring application-layer message framing such as `\n` + `recv()` loops), whereas UDP preserves **datagram boundaries** with no built-in delivery, ordering, or congestion control. Reliable transfer (`rdt3.0` → TCP) pairs checksums, sequence numbers, cumulative ACKs, timeouts, and duplicate suppression.
6. **Pipelining, bounded windows, and reproducible tests govern real performance:** Stop-and-wait idles through each RTT ($U = T_{\text{tx}} / (T_{\text{tx}} + \text{RTT})$); pipelining keeps multiple segments in flight bounded by $\min(\text{rwnd}, \text{cwnd})$. Performance tests must fix workload, path, timer boundaries, and cryptographic hash verification so corrupted or partial transfers never count toward useful throughput.

---

## 7-Week Course Map & Assessment

| Category | Weight | Notes (`Lecture 1, Slide 30` & `Quiz`) |
| :--- | :--- | :--- |
| **Attendance** | 10% | Class participation |
| **Class activities & quizzes** | 10% | In-class checkpoints & Moodle practice quizzes |
| **Assignments, reports & presentations** | 10% | Labs 1–6 evidence reports |
| **Midterm examination** | **30%** | **90-minute paper exam** requiring written answers and working (Weeks 1–6 + Week 7 Review) |
| **Final examination** | 40% | End-of-semester exam |

| Week | Lecture & Lab | Core Topics Covered |
| :--- | :--- | :--- |
| **Week 1** | Lecture 1 + Lab 1 | LANs, switches, APs, routers, default gateway, `ipconfig`/`ip`, ICMP `ping`/RTT & limits, requirements vs assumptions, labeled topology |
| **Week 2** | Lecture 2 + Lab 2 | 4 nodal delays ($L/R$, $d/s$, $La/R$), buffer loss, bottleneck throughput, sniffing/spoofing/DoS & defenses, 5-layer stack, encapsulation, Wireshark & trust boundaries |
| **Week 3** | Lecture 3 + Lab 3 | Client-server vs P2P, sockets & ports, open vs proprietary protocols, HTTP requests/status codes, HTTP/2 vs HTTP/3 (QUIC), DNS hierarchy/TTL/records, `nslookup` vs `http.server` |
| **Week 4** | Lecture 4 + Lab 4 | TCP (`SOCK_STREAM`) vs UDP (`SOCK_DGRAM`) echo sockets, `127.0.0.1:12000` & ephemeral ports, newline framing & `recv` loops, absent-server timeouts/errors |
| **Week 5** | Lecture 5 + Lab 5 | Multiplexing/demultiplexing, UDP header, `rdt1.0` → `rdt3.0` (checksums, 0/1 labels, timers, ACK loss), stop-and-wait utilisation $U = T_{\text{tx}}/(T_{\text{tx}}+\text{RTT})$, pipelining |
| **Week 6** | Lecture 6 + Lab 6 | TCP segment header (RFC 9293), byte numbering & cumulative ACKs, `EstimatedRTT` & `TimeoutInterval`, `rwnd` vs `cwnd`, AIMD/CUBIC/Slow Start, 3-way handshake, ideal transfer time & reproducible tests |
| **Week 7** | Lecture 7 | **Midterm Review:** Campus network example, acceptance criteria, diagnostic chains, upgrade bottlenecks, printer access control & design validation |
| **Week 8** | Lecture 7 (L7) | **Network Layer — Forwarding & IPv4 Networks:** Forwarding vs routing, data/control planes, IPv4 prefixes & gateways, LPM, TTL/ICMP, router packet changes, access policy |
| **Week 9** | Lecture 8 (L8) | **IPv4 & IPv6 Address Planning:** CIDR, `/25`–`/30` sizing ($2^h - 2$), VLSM & alignment, growth/return routes, DHCP (DORA), IPv6 compression & 40-byte header |
| **Week 10** | Lecture 9 (L9) | **Router Forwarding, Queues & SDN:** Binary LPM, switching fabric & HoL blocking, output queues & tail drop, FIFO / Strict Priority / RR / WFQ, SDN match-and-action |

---

## Recurring Case Study: Teaching Building / Campus Network

Across Lectures 1–7 and Labs 1–3, designs center on a small teaching building:
- **Users & Endpoints:** Two teaching rooms (**60 student laptops** total; or **30 students** in one room), a **staff office** (**5 fixed PCs** + **1 local network printer**), and **remote Moodle** + **video meetings**. (Lab 2 adds a **finance office** + **payroll service** trust boundary.)
- **Links & Assumptions:** Student laptops connect via **Wi-Fi (Access Points)**; fixed office PCs and printer connect via **Ethernet (Switch)**; **Gateway router** connects the LAN to the **ISP** (`20 Mbit/s` Internet link, `100 Mbit/s` local switch). AP count, cable routes, and simultaneous load remain **assumptions** until tested.

```mermaid
flowchart TD
  subgraph LAN["Campus / Teaching Building LAN"]
    STU["60 Student Laptops (Wi-Fi)"] -->|"802.11 Wi-Fi"| AP["Access Points A & B (Provisional count)"]
    AP -->|"Ethernet uplink"| SW["LAN Switch (100 Mbit/s)"]
    PC["5 Staff Office PCs"] -->|"Ethernet"| SW
    PRN["Office Network Printer"] -->|"Ethernet (Local LAN traffic)"| SW
  end

  SW -->|"Ethernet"| GW["Gateway Router (Default Gateway)"]
  GW -->|"20 Mbit/s ISP Uplink (Bottleneck)"| ISP["Internet / ISP"]
  ISP -->|"DNS -> TCP :443 -> TLS -> HTTP"| MDL["Remote Moodle / Video Server"]
```

---

## Core Exam Formulas & Reference Tables

### Packet Delay, Throughput & Utilisation Formulas

| Formula | Equation | Units & Trap to Watch |
| :--- | :--- | :--- |
| **Transmission Delay** | $d_{\text{trans}} = \frac{L}{R}$ | Convert $L$ to **bits** ($\times 8$ if bytes) and $R$ to **bit/s** ($1\text{ Mbit/s} = 10^6\text{ bit/s}$). |
| **Propagation Delay** | $d_{\text{prop}} = \frac{d}{s}$ | Distance $d$ in **metres** ($1\text{ km} = 1,000\text{ m}$), speed $s \approx 2 \times 10^8\text{ m/s}$. |
| **Total Nodal Delay** | $d_{\text{nodal}} = d_{\text{proc}} + d_{\text{queue}} + d_{\text{trans}} + d_{\text{prop}}$ | Traffic intensity $La/R \to 1$ makes queueing delay blow up; $> 1$ makes delay infinite. |
| **Ideal File Transfer Time** | $T_{\text{ideal}} = \frac{\text{File bits}}{R_{\text{bottleneck}}}$ | Use **decimal units** ($1\text{ MB} = 10^6\text{ bytes} = 8 \times 10^6\text{ bits}$); slowest link $R_{\min}$ sets rate. |
| **Useful Throughput** | $\text{Throughput} = \frac{\text{Verified file bits}}{\text{Elapsed seconds}}$ | Invalid/corrupted hash trials cannot count as successful throughput. |
| **Stop-and-Wait Utilisation** | $U = \frac{T_{\text{tx}}}{T_{\text{tx}} + \text{RTT}}$ | $T_{\text{tx}} = L/R$; cycle excludes loss and ACK tx/processing in ideal model. |
| **TCP Byte Numbering** | $\text{Last byte} = \text{Seq} + \text{Bytes} - 1$; $\text{ACK} = \text{Seq} + \text{Bytes}$ | **SYN** and **FIN** each consume **1** sequence number; a pure **ACK** consumes **0**. |
| **TCP Window & Rate** | $\text{Sendable} = \min(\text{rwnd}, \text{cwnd}) - \text{Outstanding}$ | Window-limited rate $\approx \text{Window (bytes)} / \text{RTT (s)} \times 8$. |
| **TCP Timeout** | $\text{TimeoutInterval} = \text{EstimatedRTT} + 4 \times \text{DevRTT}$ | $\text{DevRTT} = (1-\beta)\text{DevRTT} + \beta\lvert\text{SampleRTT} - \text{EstimatedRTT}\rvert$ ($\beta = 0.25$). |
| **IPv4 Usable Hosts (VLSM)** | $\text{Usable} = 2^h - 2$; $\text{Prefix} = 32 - h$ | Ordinary IPv4 LANs & `/30` transit (excludes network ID & broadcast; not `/31`, `/32`, or IPv6). |
| **WFQ Ideal Share** | $\text{Share}_i = R \times \frac{w_i}{\sum_j w_j}$ | Assumes all compared classes remain backlogged and share link rate $R$ by weights $w_i$. |

### HTTP Status Codes & DNS Record Types

| Code / Record | Meaning | Key Exam Distinction |
| :--- | :--- | :--- |
| **`200 OK`** | Request succeeded, body returned | Does **not** prove the body is the intended PDF (e.g., could be an HTML login form). |
| **`301 Moved Permanently`** | Resource moved | New URL appears in the `Location:` response header. |
| **`400 Bad Request`** | Request not understood | Client syntax error. |
| **`404 Not Found`** | Document missing on server | Proves DNS, TCP, and HTTP server **all worked**—only the path is missing. |
| **`503 Service Unavailable`** | HTTP responder unavailable | Proves DNS and TCP succeeded; failure is at the HTTP server/application layer. |
| **`A` / `AAAA` Record** | Hostname → IPv4 / IPv6 address | `A` = 32-bit IPv4; `AAAA` = 128-bit IPv6. |
| **`NS` / `CNAME` / `MX`** | Authoritative NS / Alias / Mail server | `CNAME` maps an alias to a canonical (real) hostname. |

---

## Technical Vocabulary Decoder

| Term | Meaning | Course Example |
| :--- | :--- | :--- |
| **LAN & Default Gateway** | A Local Area Network links nearby devices via switches/APs; the default gateway is the router IP forwarding off-LAN traffic. | Printing stays inside the teaching-building LAN; Moodle traffic crosses `192.168.10.1` to the ISP. |
| **DHCP** | Dynamic Host Configuration Protocol automatically leases an IPv4 address, subnet mask, default gateway, and local DNS resolver to a host. | Connects student laptops on Wi-Fi without manual static IP configuration. |
| **ICMP & RTT** | Internet Control Message Protocol sends echo probes (`ping`); Round-Trip Time (ms) measures outward + return probe delay. | Four probes (`12, 15, 18 ms`, avg `15 ms`) test IP reachability, not Moodle login or 60-user throughput. |
| **Traffic Intensity ($La/R$)** | Ratio of bit arrival rate ($L \times a$) to link transmission rate ($R$); governs router queue growth. | As $La/R \to 1$, queueing delay grows sharply; for $La/R > 1$, the finite queue overflows and drops packets. |
| **Bottleneck Link** | The slowest link along an end-to-end path that caps ideal sustained throughput. | Upgrading a `100 Mbit/s` switch to `1 Gbit/s` does **not** speed up a `20 Mbit/s` Internet bottleneck. |
| **Encapsulation** | Wrapping an application payload with transport ($H_t$), network ($H_n$), and link ($H_l$) headers down the stack. | Router removes incoming $H_l$ frame and creates a new $H_l$ frame for the next link; IP $H_n$ stays intact. |
| **MTU & MSS** | Maximum Transmission Unit is the largest Layer-2 link frame payload; Maximum Segment Size (`MSS`) is the max TCP payload bytes per segment. | Congestion windows (`cwnd`) grow in multiples of `MSS`, measured strictly in payload bytes (excluding headers). |
| **Socket & Ephemeral Port** | A socket is the OS door binding an app process to a transport protocol + port; an ephemeral port is a short-lived client port assigned by the OS. | Server binds `127.0.0.1:12000`; each `echo.py` client run receives a dynamic OS source port. |
| **SNI (Server Name Indication)** | Unencrypted TLS handshake field carrying the requested hostname so shared servers pick the right certificate. | Visible in Wireshark captures alongside IP/port/timing even when HTTPS payloads are encrypted. |
| **Message Framing** | Application rules marking where one message ends inside a continuous TCP byte stream. | `echo.py` appends `\n` and loops `recv()` until `\n`, socket close, or `4096` bytes. |
| **Multiplexing / Demultiplexing** | Sender transport gathers chunks from sockets and adds $H_t$ ports; receiver inspects header ports (and IPs for TCP) to deliver segments to the right socket. | Separates `TCP 12000` and `UDP 12000` or two browser tabs on the same host. |
| **Alternating-Bit (`rdt3.0`)** | Stop-and-wait model using `0/1` whole-packet labels + countdown timer to recover from bit errors and packet/ACK loss. | `DATA0`/`ACK0` are toy teaching labels—**never** confuse them with TCP byte sequence numbers. |
| **ISN & 3-Way Handshake** | Initial Sequence Number chosen independently by client and server during `SYN` → `SYN,ACK` → `ACK` setup. | Each `SYN` consumes **1** sequence number (`Seq=100` → first data byte `101`); pure `ACK` consumes **0**. |
| **Cumulative ACK** | TCP ACK number naming the **next contiguous byte expected** (pointing to the first missing gap). | Receiver has `1000–1199` and buffered `1400–1599` → keeps sending `ACK 1200` until `1200–1399` arrives. |
| **Flow Control (`rwnd`) vs Congestion Control (`cwnd`)** | `rwnd` is advertised by the receiver to protect its socket buffer; `cwnd` is maintained by the sender to protect shared router queues. | Effective unacknowledged limit is $\min(\text{rwnd}, \text{cwnd})$. |
| **AIMD, Slow Start & CUBIC** | Slow Start doubles `cwnd` (`4→8→16 MSS`) up to `ssthresh`; AIMD adds `+1 MSS/RTT` and halves on loss; CUBIC scales along a cubic curve around the last peak. | Classic AIMD loss at `12 MSS` drops `cwnd` to `6 MSS`; CUBIC recovers high-BDP links faster. |
| **ECN** | Explicit Congestion Notification lets routers set IP/TCP congestion bits (`C`/`E`) instead of dropping packets to signal queue buildup early. | Receiver echoes the mark back to the sender so `cwnd` can back off without waiting for packet loss. |
| **Head-of-Line (HoL) Blocking** | When one lost packet stalls delivery of unrelated subsequent objects sharing the same ordered stream. | HTTP/2 over a single TCP connection suffers transport HoL blocking; HTTP/3 over QUIC isolates streams. |
| **0-RTT (QUIC)** | Returning QUIC client sends early application data on the first flight before handshake completion. | Early data can be **replayed** by an attacker, so applications restrict 0-RTT to idempotent requests. |
| **Forwarding vs Routing** | **Data plane** forwards one packet per router using installed entries; **control plane** computes routes and builds forwarding tables. | Selecting an output link is forwarding; updating paths after a topology change is routing. |
| **Longest Prefix Match (LPM)** | Among all installed prefixes matching a destination IP, the router selects the entry with the most fixed prefix bits (longest `/x`). | `10.20.20.80` matches `/0`, `/16`, and `/24` → `/24` wins regardless of table row order. |
| **CIDR & VLSM** | Classless Inter-Domain Routing (`a.b.c.d/x`) and Variable Length Subnet Masking allocate largest subnet blocks first on aligned boundaries. | `192.168.50.0/24` splits into `.0/26` (62 usable), `.64/27` (30), `.96/28` (14), `.112/30` (2). |
| **DHCP (DORA)** | Dynamic Host Configuration Protocol leases IP + mask, gateway, DNS, and lease timing via **D**iscover → **O**ffer → **R**equest → **A**ck. | IP works but hostname fails → check DHCP/manual DNS settings, not just the gateway. |
| **IPv6 Compression & Header** | 128-bit address (8 × 16-bit hex groups); drop leading zeros and compress longest zero run with `::` once; fixed **40-byte** base header. | `2001:0db8:1234:0000:0000:0000:0000:0020` → `2001:db8:1234::20`; `/64` = first 4 groups. |
| **Tail Drop & HoL Blocking** | **Tail drop** discards arriving packets when a finite output buffer is full; **HoL blocking** stalls queued packets behind a blocked head packet. | `1.6 Mbit/s` offered into `1 Mbit/s` fills the buffer; in a shared input queue, `B` waits behind `A`. |
| **FIFO / Priority / RR / WFQ** | Packet scheduling disciplines: arrival order (**FIFO**), strict class priority (risks low-class **starvation**), cyclic **RR**, and weighted **WFQ**. | `A(low), B(high), C(low), D(high)` → Priority sends `B,D,A,C`; RR sends `B,A,D,C`. |
| **SDN Match-and-Action** | Remote controller installs priority-ordered header-match rules across switches/routers; highest numerical priority wins. | Guest TCP:80 (priority 100) forwards, other Guest IPv4 (50) drops, Staff (0) uses ordinary routing. |

---

## Related in Other Subjects
- **TCP/UDP, HTTP/2 & HTTP/3 (QUIC), TLS, DNS, and Latency Numbers:** Reinforced from an architecture & web-API perspective in [Software System Architecture — Overview](#Software%20System%20Architecture/overview.md) (Week 3).
- **Distributed Failure & Bandwidth/Capacity Math:** Connects with partial-failure policies and capacity estimation in [Software Engineering Concepts — Overview](#Software%20Engineering%20Concepts/overview.md) (Chapter 1).
