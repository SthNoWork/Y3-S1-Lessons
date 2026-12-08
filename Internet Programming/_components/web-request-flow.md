```mermaid
flowchart LR
  U["URL Parsed"] --> D["DNS Lookup"]
  D --> T["TCP + TLS Handshake"]
  T --> R["HTTP Request + Auth Header"]
  R --> N["NestJS: Guards -> Pipes -> Service"]
  N --> P["Prisma -> PostgreSQL"]
  P --> S["JSON Response + Status Code"]
  S --> V["Vue Store -> Reactive DOM Update"]
```
