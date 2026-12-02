```mermaid
flowchart LR
  subgraph MVC["Classic MVC (Desktop)"]
    M1["Model"] -->|"Observer event"| V1["View (pulls state)"]
    V1 -->|"raw gesture"| C1["Controller"]
    C1 -->|"command"| M1
  end
  subgraph MVP["MVP (Passive View)"]
    V2["View (setters only)"] -->|"gesture"| P2["Presenter"]
    P2 -->|"pushes formatted values"| V2
    P2 <-->|"calls / observes"| M2["Model"]
  end
  subgraph MVVM["MVVM (JavaFX / Bindings)"]
    V3["View (UI Controls)"] <-->|"two-way / commands"| VM3["ViewModel (javafx.base)"]
    V3 <--|"one-way bind"| VM3
    VM3 -->|"calls via ports"| M3["Model"]
  end
```
