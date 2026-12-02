```mermaid
flowchart TD
  W{"Work type?"} -->|"Can crash JVM or external tool"| P["Separate Process (ProcessBuilder)"]
  W -->|"Mostly WAITS (I/O, network)"| UI{"Runs on UI event loop?"}
  UI -->|"Yes"| AS["Async Task + Callback (FxBackgroundJobs)"]
  UI -->|"No"| VT["Virtual Threads (1 per task, no pool)"]
  W -->|"Mostly COMPUTES (CPU-bound)"| ST{"Data shape?"}
  ST -->|"Many independent files"| SC["Split-and-Combine (Pool = cores)"]
  ST -->|"Different read/parse speeds"| PC["Producer-Consumer / Pipeline (BlockingQueue + pills)"]
  ST -->|"One large in-memory list"| FJ["Fork/Join RecursiveTask or parallelStream()"]
```
