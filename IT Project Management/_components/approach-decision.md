```mermaid
flowchart TD
  Q1{"Requirements stable and understood?"} -->|"Yes"| Q2{"Technology and solution proven?"}
  Q2 -->|"Yes"| PR["Predictive (Waterfall / V-Model)"]
  Q2 -->|"No"| IT["Iterative (Spiral / RUP Elaboration)"]
  Q1 -->|"No"| Q3{"Sponsor reviews increment every 2-4 weeks?"}
  Q3 -->|"No"| IN["Incremental (Planned Releases)"]
  Q3 -->|"Yes"| Q4{"Fixed date, contract, or mandated gates?"}
  Q4 -->|"Yes"| HY["Hybrid (Predictive Gates + Sprints)"]
  Q4 -->|"No"| Q5{"Team trained in Scrum or Kanban?"}
  Q5 -->|"Yes"| AG["Agile (Scrum / Kanban)"]
  Q5 -->|"No"| HY
```
