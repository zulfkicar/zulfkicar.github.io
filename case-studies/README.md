# Engineering case studies

[Read the case studies](https://zulfkicar.github.io/case-studies/)

I worked on task tracking, customer support and reporting at Baam. These examples explain how the systems worked without sharing company code or records.

## Central workforce platform

The team logged time against tasks in an app, but people also edited the same records in Airtable. I built the link that kept the two copies in sync.

[Read the full case study](https://zulfkicar.github.io/case-studies/workforce-platform/)

### Separate the read path from the write path

The app sends changes to Airtable and keeps a copy in SQL for reports. A scheduled job picks up edits made directly in Airtable.

```mermaid
flowchart TB
  U[Team members and management] --> UI[React workforce application]
  UI --> API[Express and tRPC API]
  API --> AUTH[Caller / capability / data-scope checks]
  AUTH --> READ[Reporting and read services]
  READ --> DB[(MySQL / TiDB mirrors and read models)]
  DB --> READ
  READ --> UI
  AUTH --> ACT[Serialized task and timer actions]
  ACT --> LOCK[Row-based user lock and action queue]
  LOCK --> WRITE[Baseline Airtable writer]
  WRITE --> AT[(Airtable operational records)]
  AT -->|Response records| ECHO[Inline mirror refresh]
  ECHO --> DB
  AT -->|External edits| SYNC[Per-table scheduled synchronization]
  SYNC --> DB
  KPI[KPI ingestion and calculations] --> DB
  HS[Hubstaff integration] --> API
```

### Follow a task action through the system

When Airtable confirms a change, the app uses the returned record to refresh its SQL copy. The other paths show how individual tables can move to database-first writes.

```mermaid
sequenceDiagram
  autonumber
  participant User as Team member
  participant API as API
  participant Lock as Action lock
  participant AT as Airtable
  participant DB as SQL mirror
  User->>API: Task or timer action
  API->>API: Authorize caller
  API->>Lock: Acquire user lock
  Lock-->>API: Action ready
  API->>AT: Write record
  AT-->>API: Updated records
  API->>DB: Refresh mirror
  API->>Lock: Release lock
  API-->>User: Action result
  Note over AT,DB: Scheduled sync imports external edits
```

**Scope:** The diagram shows Airtable receiving changes first. Some reports still draw on several sources. I didn’t measure a change in productivity or response time.

## Slack and ticketing synchronization

Support staff could reply in Slack or in the ticketing tool. A reply from either side had to reach the same conversation, and Airtable needed a copy for reports.

[Read the full case study](https://zulfkicar.github.io/case-studies/ticket-sync/)

### Conversation, ticket, and record

Slack and the ticketing tool exchange replies. Airtable stores a separate copy for reports. The diagram shows both Zapier and Cloudflare Workers.

```mermaid
flowchart LR
  S[Slack conversation] -->|Message or reply| H[Sync workflow handlers]
  H -->|Ticket operation| T[Internal ticketing platform]
  T -->|Ticket event or reply| H
  H -->|Thread response| S
  H -->|Record synchronization| A[(Airtable records)]
  Z[Legacy Zapier orchestration] -. Existing path .-> H
  W[Migrated Cloudflare Worker automations] -. Code-based path .-> H
  S -. Receipt evidence .-> M[Support monitoring and audit]
  A -. Record evidence .-> M
```

### A conversation crosses the boundary

An example Slack message opens or updates a ticket. The reply goes back to the same thread, and the ticket record is copied to Airtable.

```mermaid
sequenceDiagram
  autonumber
  participant S as Slack thread
  participant W as Sync workflow
  participant T as Ticket system
  participant A as Airtable
  S->>W: Support message
  W->>T: Create / update ticket
  T-->>W: Ticket identity
  W-->>S: Thread response
  W->>A: Store ticket record
  T->>W: Reply / update
  W->>S: Mirror reply
  W->>A: Update record
  Note over S,A: Representative contract · not a customer trace
```

**Scope:** These savings cover several workflows, not just ticket sync. Some workflows still used Zapier. A retry could still create a duplicate.

## Support monitoring and ticket reconciliation

A quick check looks for support messages that nobody acknowledged. A second check compares Slack threads with the tickets saved in Airtable.

[Read the full case study](https://zulfkicar.github.io/case-studies/support-monitoring/)

### Live checks and structural audits

Each message gets its own timer. Scheduled checks compare the conversations with Airtable and report gaps to the support team.

```mermaid
flowchart TB
  S[Slack message event] --> F[Bot / event / channel filters]
  F --> DO[Per-message Durable Object]
  DO --> AL[Scheduled alarm]
  AL --> R[Read root message and receipt reaction]
  R --> OK[Receipt present / classify result]
  R --> ALERT[Missing receipt / operator alert]
  CRON[Weekly and monthly schedules] --> AUDIT[Checkpointed audit state machines]
  SL[Slack channel and thread evidence] --> AUDIT
  AT[Airtable ticket records] --> AUDIT
  AUDIT <--> DB[(SQLite phase and cursor state)]
  AUDIT --> KV[(KV evidence archive)]
  AUDIT --> SCORE[Slack scorecard and classified findings]
```

### A long audit becomes resumable work

SQLite stores the current step and the next page to read. When the job finishes, it saves the results in KV and sends a summary to Slack.

```mermaid
flowchart TB
  I[Initialize run and channel coverage] --> S[Sweep message history]
  S --> T[Expand active threads]
  T --> U[Classify authors and receipts]
  U --> A[Read alerts and Airtable tickets]
  A --> R[Reconcile unmatched records]
  R --> E[Archive evidence and publish scorecard]
  S -. Save cursor .-> DB[(Durable Object SQLite)]
  T -. Save phase state .-> DB
  U -. Save phase state .-> DB
  A -. Save cursor .-> DB
  DB -. Next bounded alarm tick .-> RESUME[Resume current phase]
  RESUME -. Continue .-> S
  RESUME -. Continue .-> T
  RESUME -. Continue .-> U
  RESUME -. Continue .-> A
```

**Scope:** A missing reaction is a reason to check a conversation. It doesn’t prove that the customer went unanswered. I didn’t measure how many missed tickets the checks prevented.

## Workforce activity analytics

A dashboard can make hundreds of requests while a person does nothing. I separated automatic refreshes from actions such as starting or finishing a task.

[Read the full case study](https://zulfkicar.github.io/case-studies/usage-observability/)

### Aggregate on the server, explore in the browser

The Worker groups requests by action before sending the totals to the browser. The dashboard filters those totals without direct access to the database.

```mermaid
flowchart LR
  DB[(Request logs and employee mappings)] --> SQL[Server-side SQL aggregation]
  SQL --> REG[Classify actions and background traffic]
  REG --> PAY[Compact reporting payload]
  PAY --> UI[Browser dashboard]
  UI -->|Refresh| W[Cloudflare reporting Worker]
  W -->|TiDB HTTP SQL driver| SQL
  UI --> F[Date / team / category filters]
  F --> V[Detailed view / activity map / exports]
  SNAP[Static snapshot producer] -. Same UI contract .-> UI
```

**Scope:** The report describes recorded app use. It cannot measure the quality of someone’s work or what they did offline. The available dates depend on how long the logs were kept.

## Employee updates and acknowledgment tracking

A single announcement could reach the same person through their department, team and role. I combined the lists before sending it and checked later who had acknowledged it.

[Read the full case study](https://zulfkicar.github.io/case-studies/employee-updates/)

### Publish, deliver, then check acknowledgment

The first workflow sends the announcement. A separate one reads the acknowledgement records at each deadline before sending reminders.

```mermaid
flowchart LR
  A[Update record] --> WAIT[Publication time and filters]
  WAIT --> PUB[Shared delivery workflows]
  PUB --> DEDUP[Merge and deduplicate recipients]
  DEDUP --> LOOP[Per-person lookup and Slack delivery]
  LOOP --> LOG[(Delivery and acknowledgment records)]
  LOG --> D1[First deadline and HTTP check]
  D1 --> REM[Record updates and reminders]
  REM --> D2[Second deadline and HTTP check]
  D2 --> FOLLOW[Record updates and further follow-up]
```

**Scope:** One delivery branch could return early and still needs a full test. I haven’t measured the delivery or acknowledgement rate.

## Billing-request intake and completion

A billing message opens a request in Airtable. When a teammate marks it complete in Slack, the workflow updates the same record.

[Read the full case study](https://zulfkicar.github.io/case-studies/billing-requests/)

### Two events, one operational record

The first message creates the record. A later reaction finds that record and marks it complete. Neither step sends money.

```mermaid
flowchart LR
  S[Slack request message] --> F[Intake filters]
  F --> P[Python field normalization]
  P --> L[Related context lookup]
  L --> A[(Airtable request record)]
  R[Completion reaction] --> RF[Completion filters]
  RF --> FIND[Find matching request]
  FIND --> UPDATE[Update completion state]
  UPDATE --> A
```

**Scope:** The parser expects the team’s billing template. I haven’t tested it on arbitrary messages.

## Automation failure and connection alerts

I built a workflow that extracted the failed step and relevant links from service emails so the team could investigate from Slack.

[Read the full case study](https://zulfkicar.github.io/case-studies/automation-alerts/)

### Convert provider notices into usable alerts

The workflow read the email, extracted the error and chose one of four Slack messages. It is no longer active.

```mermaid
flowchart LR
  G[Provider email search] --> PARSE[HTML and error extraction]
  PARSE --> FORMAT[Date and message preparation]
  FORMAT --> B[Four conditional routing paths]
  B --> SL[Operator Slack alerts]
```

**Scope:** This workflow was disabled in the last saved configuration. It describes how alerts worked at the time, not an active monitoring service.

## Escalation routing and lifecycle updates

A reaction tells the workflow what someone wants to do. The original thread tells it which support record to update.

[Read the full case study](https://zulfkicar.github.io/case-studies/escalation-routing/)

### Resolve context before changing state

The workflow checks the thread and the matching record before it updates a status or replies in Slack. The diagram groups repeated steps.

```mermaid
flowchart LR
  R[Support reaction event] --> F[Event filters]
  F --> T[Retrieve and extract thread context]
  T --> D[Text and date preparation]
  D --> B[Nested path selection]
  B --> L[Record lookups]
  L --> U[Status and lifecycle updates]
  U --> S[Slack thread responses]
  B --> ALT[Alternate Slack response paths]
```

**Scope:** The diagram groups repeated branches and doesn’t show the status of every older workflow. We didn’t measure a change in resolution time or ticket volume.

## Documentation coverage

The archive contains 48 workflow entries. Some are shared steps, copies or older versions, so the count is not the number of active systems.

| Workflow family | Entries | Coverage |
| --- | ---: | --- |
| Time tracking and clock state | 3 | Hubstaff clock events, Airtable updates, and a webhook email service. |
| Support conversation integration | 3 | Messages, context lookups, ticket operations, and record creation. |
| Escalation and support-state handling | 10 | Reaction triggers, nested paths, status updates, and timestamps. |
| Operational communications | 7 | Record- and webhook-driven messages, loops, and scheduled delays. |
| Employee announcements and acknowledgments | 4 | Reusable delivery, recipient deduplication, and two deadline checks. |
| Billing-request lifecycle | 2 | Structured intake parsing and reaction-driven completion. |
| Automation health checks | 3 | Provider notices, ticket-sync errors, and reaction checks. |
| Onboarding and stakeholder notifications | 5 | Welcome messages, request notifications, and thread participation. |
| Intake, entitlement, and record synchronization | 5 | Webhook intake, record matching/upserts, and code-based entitlement selection. |
| Booking and call coordination | 4 | Checklist updates, cancellation alerts, and spreadsheet records. |
| Commission communications | 1 | Conditional email communications. |
| Account-support utility | 1 | Historical account-support configuration, excluded from public detail. |

## Rebuild

From the portfolio root, run `node scripts/build-case-studies.mjs` to regenerate HTML and this Markdown file from `case-studies/content.mjs`.

Flowcharts use hand-arranged component cards from `scripts/architecture-maps.mjs`, with every edge parsed and validated against its `.mmd` source. Sequence SVGs are static builds of the `.mmd` files using [Mermaid CLI](https://github.com/mermaid-js/mermaid-cli). With Mermaid CLI 11.12.0 installed, run `mmdc -i case-studies/diagrams/NAME.mmd -o case-studies/diagrams/NAME.svg -c case-studies/mermaid-config.json -b transparent`. The explorer uses local inline SVG, pointer and keyboard navigation, and curated component explanations. No diagram runtime, external model calls, or export data is required by visitors.
