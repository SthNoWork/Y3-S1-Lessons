```mermaid
flowchart LR
  C["Vue Component (UI + Local Form)"] --> ST["Pinia Store (Shared State + Actions)"]
  ST --> API["api/*.ts (Endpoint Functions)"]
  API --> HTTP["api/http.ts (Base URL + Bearer Token + ApiError)"]
  HTTP --> SRV["NestJS API Server"]
```
