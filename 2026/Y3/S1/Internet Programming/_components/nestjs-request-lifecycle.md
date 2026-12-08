```mermaid
flowchart LR
  MW["Middleware (CORS, logging)"] --> GD["Guards (JwtAuthGuard 401, RolesGuard 403)"]
  GD --> IB["Interceptor Before"]
  IB --> PP["Pipes (ValidationPipe, ParseIntPipe 400)"]
  PP --> HD["Controller -> Service (404, 409, Ownership 403)"]
  HD --> IA["Interceptor After"]
  IA --> EF["Exception Filter (Uniform Error JSON)"]
```
