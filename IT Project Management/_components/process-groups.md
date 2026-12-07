```mermaid
flowchart LR
  I["Initiating (Charter, Stakeholders)"] --> P["Planning (Scope, Schedule, Budget, Risks)"]
  P --> E["Executing (Deliverables, Team, Quality)"]
  E --> C["Closing (Acceptance, Hand-over, Lessons)"]
  E -->|"Variance / Change Request"| P
  M["Monitoring & Controlling (Runs Week 1 to End)"] -.->|"Tracks & Regulates"| I
  M -.->|"Tracks & Regulates"| P
  M -.->|"Tracks & Regulates"| E
  M -.->|"Tracks & Regulates"| C
```
