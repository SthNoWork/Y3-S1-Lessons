```mermaid
flowchart LR
  S(["New project"]) --> Q1{"Safety-critical?"}
  Q1 -- "yes" --> PD["V-model or waterfall"]
  Q1 -- "no" --> Q2{"Stable needs?"}
  Q2 -- "yes" --> Q3{"Early value?"}
  Q3 -- "no" --> WF["Waterfall"]
  Q3 -- "yes" --> INC["Incremental delivery"]
  Q2 -- "no" --> Q4{"High risk?"}
  Q4 -- "yes" --> SP["Spiral with prototypes"]
  Q4 -- "no" --> Q5{"Client weekly?"}
  Q5 -- "yes" --> AG["Scrum"]
  Q5 -- "no" --> HY["Hybrid"]
```
