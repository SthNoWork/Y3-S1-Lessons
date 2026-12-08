```mermaid
flowchart TD
  CS["1. Call Stack (Sync JS to completion)"] --> MT["2. Microtask Queue (ALL Promise.then / after await)"]
  MT --> TQ["3. Task Queue (ONE setTimeout / I/O / click)"]
  TQ --> CS
```
