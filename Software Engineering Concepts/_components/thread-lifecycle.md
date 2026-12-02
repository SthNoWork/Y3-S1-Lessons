```mermaid
stateDiagram-v2
  direction LR
  [*] --> NEW: "new Thread(job)"
  NEW --> RUNNABLE: "start()"
  RUNNABLE --> TIMED_WAITING: "Thread.sleep(ms) / wait(ms)"
  TIMED_WAITING --> RUNNABLE: "timeout elapsed"
  RUNNABLE --> WAITING: "join() / wait() / await()"
  WAITING --> RUNNABLE: "other ends / notifyAll()"
  RUNNABLE --> BLOCKED: "waiting for synchronized lock"
  BLOCKED --> RUNNABLE: "lock acquired"
  RUNNABLE --> TERMINATED: "run() returns or throws"
  TERMINATED --> [*]
```
