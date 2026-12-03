# Gettoknowyou
<div align="center">

# get to know you

**Conversation comes first.**

A mobile app that makes it easy to start comfortable conversations and grow them into real friendships.

![Status](https://img.shields.io/badge/status-planning%20and%20design-blue)
![Mobile](https://img.shields.io/badge/mobile-React%20Native%20%2B%20Expo-informational)
![Backend](https://img.shields.io/badge/backend-Go-00ADD8)
![Database](https://img.shields.io/badge/database-PostgreSQL-336791)
![License](https://img.shields.io/badge/license-TBD-lightgrey)

</div>

---

## Table of contents

1. [About](#about)
2. [Principles](#principles)
3. [Core features](#core-features)
4. [System architecture](#system-architecture)
5. [The connection ladder](#the-connection-ladder)
6. [Game Night engine](#game-night-engine)
7. [Data model (ER diagram)](#data-model-er-diagram)
8. [Tech stack](#tech-stack)
9. [Repository structure](#repository-structure)
10. [Getting started](#getting-started)
11. [Configuration](#configuration)
12. [Testing](#testing)
13. [Safety and privacy](#safety-and-privacy)
14. [Roadmap](#roadmap)
15. [Contributing](#contributing)
16. [License](#license)
17. [Contact](#contact)

---

## About

**get to know you** is a conversation-first social app. Most social platforms ask you to build a profile and perform before you can connect. This one starts from the conversation itself.

The idea began on a night with school friends. A game of Truth or Dare stalled on the same questions every group faces: what do we ask, how personal is too personal, and who is allowed to ask whom? Wanting to connect was easy. The awkwardness was the hard part.

The product removes that awkwardness in two ways:

- **Chat:** anonymous, verified, time-boxed conversations with a quiet helper that offers private suggestions when the conversation slows.
- **Game Night:** a host app for in-person get-togethers, where the app asks the questions so nobody has to.

It is built for people who are new to a city, introverts, students and young adults, friend groups, and anyone curious. It is **not** a dating app.

## Principles

| Principle | Meaning |
|---|---|
| Comfort first | No pressure to perform, impress or over-share |
| Conversation first | No status posts, no public feed, no profile polishing |
| Friendship first | Built for friendship and understanding, not matching |
| Mutual consent | Every step toward knowing someone needs both people to agree |
| Private progress | No public leaderboards, rankings or popularity scores |
| Safety by design | Verified adults, easy exits, kind but firm moderation |

## Core features

| Area | Feature | Summary |
|---|---|---|
| Chat | Get to Know requests | Users write a short request for a conversation. Suggestions help, but the words are the user's own |
| Chat | Anonymous one-to-one chat | Verified users chat under a nickname and an avatar, with no photos |
| Chat | Mediator | A private helper that suggests topics when energy drops, opt-in per chat |
| Chat | Time-boxed first chat | A gentle first window that ends gracefully unless both want to continue |
| Chat | Connection ladder | Anonymous chat, mutual "good chat" signal, soft reveal, keep in touch |
| Chat | Friendship Notes | Private appreciation notes that open only when both people have written |
| Play | Game Night | Single-device, offline, multi-game host app with private comfort settings |
| Growth | Warmth, weekly rhythm, skills, quests | Quality-based, private engagement that never punishes absence |
| Safety | Verification, filters, reports, trust score | Layered protection with a human review queue |

## System architecture

```mermaid
flowchart TD
    subgraph Client["Mobile app (React Native + Expo)"]
        GN["Game Night engine<br/>(offline, on device)"]
        CH["Chat and requests UI"]
        LS[("Local storage<br/>SQLite + content bank")]
        GN --- LS
    end

    subgraph Admin["Admin console"]
        MOD["Moderation and content review"]
    end

    subgraph Backend["Go backend (modular monolith)"]
        AUTH["auth"]
        REQ["requests"]
        CHAT["chat (WebSocket)"]
        MED["mediator"]
        SAFE["safety"]
        CONT["content"]
        NOTIF["notifications"]
        JOBS["jobs"]
    end

    subgraph Data["Data and services"]
        PG[("PostgreSQL")]
        RD[("Redis")]
        AI["AI model API"]
        MSG["SMS, email, push"]
    end

    CH -- "HTTPS + WebSocket" --> Backend
    MOD --> Backend
    GN -. "content updates only" .-> CONT

    AUTH --> PG
    REQ --> PG
    CHAT --> PG
    CHAT --> RD
    SAFE --> PG
    MED --> AI
    SAFE --> AI
    AUTH --> MSG
    NOTIF --> MSG
    JOBS --> PG
```

**Key decisions**

- Game Night runs entirely on the device, so it works offline and without an account.
- The backend starts as one modular service. Packages map to features and can be split out later (chat is the most likely candidate).
- The AI model is called only from the server, with names and contact details removed from any context sent.
- Chat is monitored for safety, so the project does not claim end-to-end encryption.

## The connection ladder

Every step up needs mutual opt-in, and each step can be left at any time.

```mermaid
stateDiagram-v2
    [*] --> AnonymousChat
    AnonymousChat: 1. Anonymous chat
    GoodChat: 2. Both enjoyed it
    SoftReveal: 3. Soft reveal
    KeepInTouch: 4. Keep in touch
    Circles: 5. Circles and group play
    Ended: Chat ended

    AnonymousChat --> GoodChat: both privately say yes
    GoodChat --> SoftReveal: both choose to reveal
    SoftReveal --> KeepInTouch: both accept
    KeepInTouch --> Circles: invite accepted
    AnonymousChat --> Ended: either person leaves
    GoodChat --> Ended: either person leaves
    SoftReveal --> Ended: either person leaves
    KeepInTouch --> Ended: either person leaves
    Ended --> [*]
```

If only one person says yes at step 2, the other is never told.

## Game Night engine

Game Night is a platform of small game modules that share one core. Truth or Dare is the first module.

```mermaid
flowchart LR
    A["Players and names"] --> B["Private comfort settings<br/>(age, depth, spice, dares)"]
    B --> C["Lowest limits win"]
    C --> D["Game launcher"]
    D --> E["Game module<br/>(Truth or Dare, ...)"]
    E --> F["Turn engine<br/>fair rotation"]
    F --> G["Content engine<br/>filter by limits"]
    G --> H["Player turn<br/>complete, swap, flip, pass"]
    H --> I{"Level-up vote?"}
    I -- "everyone agrees" --> J["Go deeper"]
    I -- "anyone declines" --> F
    J --> F
    H --> K["Recap"]
```

**Shared core:** roster, boundaries, allowance wallet (swap, flip, pass), rotation, content filter, level system, Mediator rules, session and recap.
**Game module:** rules, content types, input needs, end condition, recap items.

## Data model (ER diagram)

The diagram shows the server-side model for the chat and engagement side. Game Night sessions are local-first and are only synced if a user saves a group.

```mermaid
erDiagram
    USER ||--|| PRIVATE_PROFILE : has
    USER ||--|| AVATAR : wears
    USER ||--o{ REQUEST : posts
    REQUEST ||--o{ REQUEST_RESPONSE : receives
    USER ||--o{ REQUEST_RESPONSE : sends
    REQUEST ||--o| CHAT : starts
    CHAT ||--|{ CHAT_MEMBER : has
    USER ||--o{ CHAT_MEMBER : joins
    CHAT ||--o{ MESSAGE : contains
    USER ||--o{ MESSAGE : sends
    CHAT ||--o{ CHAT_SIGNAL : records
    CHAT ||--|| WARMTH : tracks
    CHAT ||--o{ COMMON_GROUND : reveals
    CHAT ||--o{ MEMORY_CARD : produces
    USER ||--o{ MEMORY_CARD : keeps
    USER ||--o{ CONNECTION : forms
    CONNECTION ||--o{ NOTE : holds
    USER ||--o{ NOTE : writes
    USER ||--o{ KIND_TAG : sends
    USER ||--o{ KIND_TAG : receives
    USER ||--o{ QUEST_PROGRESS : completes
    USER ||--o{ RHYTHM_WEEK : keeps
    USER ||--o{ SKILL : earns
    USER ||--o{ REPORT : files
    USER ||--o{ BLOCK : creates
    USER ||--o{ SAVED_GROUP : saves
    GAME_DEFINITION ||--o{ CONTENT_ITEM : serves

    USER {
        uuid id PK
        string contact_hash
        date birth_date_encrypted
        string age_bracket
        string nickname
        string comfort_style
        int trust_score
        string status
        timestamp created_at
    }
    PRIVATE_PROFILE {
        uuid user_id PK, FK
        string first_name
        string city
        jsonb interests
        jsonb reveal_choices
    }
    AVATAR {
        uuid user_id PK, FK
        string base_character
        jsonb equipped_items
        jsonb unlocked_items
    }
    REQUEST {
        uuid id PK
        uuid user_id FK
        string body
        jsonb topics
        jsonb filters
        timestamp expires_at
        string status
    }
    REQUEST_RESPONSE {
        uuid id PK
        uuid request_id FK
        uuid responder_id FK
        string status
        timestamp created_at
    }
    CHAT {
        uuid id PK
        uuid request_id FK
        timestamp started_at
        timestamp time_box_ends_at
        string state
        boolean mediator_enabled
    }
    CHAT_MEMBER {
        uuid chat_id PK, FK
        uuid user_id PK, FK
        boolean mediator_opt_in
        timestamp left_at
    }
    MESSAGE {
        uuid id PK
        uuid chat_id FK
        uuid sender_id FK
        string body
        string filter_result
        timestamp sent_at
    }
    CHAT_SIGNAL {
        uuid id PK
        uuid chat_id FK
        uuid user_id FK
        boolean enjoyed
        timestamp created_at
    }
    WARMTH {
        uuid chat_id PK, FK
        int level
        jsonb daily_log
        timestamp updated_at
    }
    COMMON_GROUND {
        uuid id PK
        uuid chat_id FK
        string category
        string text
        boolean dismissed
    }
    MEMORY_CARD {
        uuid id PK
        uuid chat_id FK
        uuid user_id FK
        string summary
        timestamp created_at
    }
    CONNECTION {
        uuid id PK
        uuid user_a FK
        uuid user_b FK
        int ladder_step
        jsonb reveal_state
        timestamp updated_at
    }
    NOTE {
        uuid id PK
        uuid connection_id FK
        uuid writer_id FK
        string body
        string starter
        string status
        timestamp deliver_by
    }
    KIND_TAG {
        uuid id PK
        uuid sender_id FK
        uuid receiver_id FK
        string tag_type
        timestamp created_at
    }
    QUEST_PROGRESS {
        uuid id PK
        uuid user_id FK
        string quest_type
        int progress
        int week
    }
    RHYTHM_WEEK {
        uuid id PK
        uuid user_id FK
        int week
        string status
        boolean freeze_used
    }
    SKILL {
        uuid id PK
        uuid user_id FK
        string skill_type
        int progress
        timestamp earned_at
    }
    REPORT {
        uuid id PK
        uuid reporter_id FK
        uuid reported_id FK
        uuid chat_id FK
        string reason
        string status
        string outcome
    }
    BLOCK {
        uuid user_id PK, FK
        uuid blocked_user_id PK, FK
        timestamp created_at
    }
    SAVED_GROUP {
        uuid id PK
        uuid owner_id FK
        jsonb players
        jsonb default_settings
        int crew_level
    }
    GAME_DEFINITION {
        string game_id PK
        string name
        int min_players
        int max_players
        string input_mode
        string spotlight_style
        jsonb contract
    }
    CONTENT_ITEM {
        uuid id PK
        string game_id FK
        string format
        string text
        int depth
        int spice
        string min_age_bracket
        jsonb closeness_tags
        jsonb mood_tags
        boolean physical
        string review_status
    }
```

## Tech stack

| Layer | Choice |
|---|---|
| Mobile app | React Native with Expo, TypeScript |
| Game engine | Standalone TypeScript package, UI-free and fully testable |
| Local storage | SQLite (expo-sqlite) with a versioned JSON content bank |
| Backend | Go, one modular service (`chi`, `pgx`, `sqlc`, `goose`) |
| Real-time | WebSockets, with Redis pub/sub when scaled across servers |
| Database | PostgreSQL |
| Cache and limits | Redis |
| Background jobs | `asynq` or River |
| AI | Claude API, called server-side with anonymised context |
| Verification | SMS or email one-time codes through a provider |
| Push | Firebase Cloud Messaging |
| Observability | OpenTelemetry, Prometheus, Sentry |
| CI/CD | GitHub Actions, Expo build service, Docker |

## Repository structure

```
get-to-know-you/
├── README.md
├── .github/workflows/        # CI: tests, lint, content validation, builds
├── docs/                     # product, safety, architecture and decision records
├── apps/
│   ├── mobile/               # Expo app (screens, features, services, theme)
│   ├── backend/              # Go service (cmd, internal packages, migrations, queries)
│   └── admin/                # moderation console (web)
├── packages/
│   ├── game-engine/          # core + game modules (truth-or-dare, ...)
│   ├── content/              # question and dare bank, schema, validation scripts
│   └── shared-types/         # types shared across apps
├── infra/                    # docker-compose, deploy config, env examples
├── tools/                    # helper scripts
├── Makefile
└── pnpm-workspace.yaml
```

## Getting started

> The project is in the planning and design stage. These steps describe the intended development setup and will be finalised when the first code lands.

### Prerequisites

- Node.js 20 or later and pnpm
- Go 1.22 or later
- Docker and Docker Compose
- Expo Go or an emulator for mobile testing

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/get-to-know-you.git
cd get-to-know-you

# 2. Install JavaScript dependencies
pnpm install

# 3. Start local services (PostgreSQL and Redis)
docker compose -f infra/docker-compose.yml up -d

# 4. Copy environment settings
cp infra/env.example .env

# 5. Run database migrations
make migrate

# 6. Start the backend
make backend

# 7. Start the mobile app
pnpm --filter mobile start
```

### Working on Game Night only

Game Night needs no backend. To work on it in isolation:

```bash
pnpm --filter game-engine test
pnpm --filter mobile start
```

## Configuration

Settings are read from environment variables. Never commit real values.

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `REDIS_URL` | Redis connection string |
| `JWT_SECRET` | Signing key for sessions |
| `SMS_PROVIDER_KEY` | Key for sending verification codes |
| `EMAIL_PROVIDER_KEY` | Key for sending email codes |
| `AI_API_KEY` | Key for the AI model API (server-side only) |
| `FCM_CREDENTIALS` | Push notification credentials |
| `APP_ENV` | `development`, `staging` or `production` |

## Testing

```bash
make test             # run all tests
pnpm --filter game-engine test   # game engine: fairness, limits, safety rules
go test ./...         # backend packages (run from apps/backend)
pnpm --filter content validate   # content schema and review-status checks
```

Priority test areas:

- **Turn fairness:** over many rounds every player gets an equal number of turns.
- **Boundary safety:** no combination of settings can produce content above an age, depth or spice limit.
- **Content gate:** only items with a reviewed status can reach the app.
- **Privacy:** private choices never appear in logs, recaps or exports.

## Safety and privacy

- Adults only (18+) for chat and requests, with date-of-birth verification.
- Anonymous to other users, accountable to the platform through verified contact details.
- Phone numbers, links and handles are blocked in early conversations.
- Block, report and exit are always one tap away.
- Graduated enforcement: private nudge, warning, restriction, removal.
- Human review of reports and serious automated flags.
- No photos, no location, no contacts access.
- Data export and account deletion are supported.
- Report security issues privately. See [SECURITY.md](SECURITY.md).

## Roadmap

- [x] Vision, principles and product documentation
- [x] Safety and moderation framework
- [x] Architecture and data model
- [x] Design direction and visual system
- [ ] Validate the idea with early users
- [ ] Game Night engine and Truth or Dare (offline)
- [ ] Verified signup, requests and anonymous chat
- [ ] Mediator and safety tooling
- [ ] Private beta
- [ ] Mutual signal, soft reveal and keep in touch
- [ ] More Game Night games and the launcher
- [ ] Friendship Notes, constellation and crews
- [ ] Public launch

## Contributing

The project is in an early stage, but feedback is welcome.

1. Open an issue to discuss an idea or problem.
2. Fork the repository and create a branch (`feature/short-description`).
3. Follow the commit style `type: short summary` (for example `feat: add turn rotation`).
4. Add or update tests for any change to the game engine, safety rules or content.
5. Open a pull request using the template and describe the user impact.

All content (questions, dares, prompts) is reviewed by a human before it is marked live.

## License

To be decided. Until a license file is added, all rights are reserved.

## Contact

- Maintainer: *your name*
- LinkedIn: *your profile link*
- Email: *your email*

---

<div align="center">

*Built with the belief that the best friendships start with an easy first conversation.*

</div>
