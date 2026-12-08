```mermaid
flowchart TD
  C1["C4 L1: Context (System + People + External Systems)"] --> C2["C4 L2: Container (Runnable Units + Data Stores)"]
  C2 --> C3["C4 L3: Component (Major Parts Inside a Container)"]
  C3 --> C4["C4 L4: Code (Classes / UML on Demand)"]
  BD["Business Drivers"] --> UT["Utility Tree: Rank Scenarios (Importance, Difficulty)"]
  BD --> AP["Architectural Approaches"]
  UT --> AN["ATAM Analysis: Check Approaches vs Scenarios"]
  AP --> AN
  AN --> SP["Sensitivity Points (1 Attribute)"]
  AN --> TP["Trade-off Points (Opposite Attributes)"]
  AN --> RK["Risks & Non-Risks"]
```
