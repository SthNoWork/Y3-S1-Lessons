```mermaid
flowchart LR
  R["Requirements"] -.->|"Plans"| AT["Acceptance Tests (Top of V)"]
  SD["System Design"] -.->|"Plans"| ST["System Tests"]
  AD["Architecture Design"] -.->|"Plans"| IT["Integration Tests"]
  MD["Module Design"] -.->|"Plans"| UT["Unit Tests"]
  R --> SD --> AD --> MD --> CD["Coding"] --> UT --> IT --> ST --> AT
```
