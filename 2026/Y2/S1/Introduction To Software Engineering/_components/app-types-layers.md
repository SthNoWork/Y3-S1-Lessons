```mermaid
flowchart TD
  P["Presentation tier: browser, mobile screen, CLI"] --> L["Application tier: business rules and workflows"]
  L --> D["Data tier: database or files"]
  L -. "interface" .-> R["EventRepository: CSV today, database later"]
```
