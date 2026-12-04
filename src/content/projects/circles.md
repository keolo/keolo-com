---
title: 'Circles'
description: 'Architected a privacy-first discovery platform connecting people with licensed therapeutic circles—no trackers, no middleman, and rich multi-dimensional search.'
draft: false
weight: 25
showtoc: false
role: 'Fractional CTO & Systems Architect'
stage: '0→1 Platform · Behavioral Health & Community'
timeline: '0→1 Build'
outcome: 'Shipped a contract-first Go, PostgreSQL, and Astro platform with zero-tracking discovery, full-text and geographic search, and automated GCP/Pulumi CI/CD'
cover:
  image: 'images/covers/circles.webp'
tags:
  - 'Fractional CTO'
  - 'Systems Architecture'
  - 'Go'
  - 'PostgreSQL'
  - 'Connect RPC'
  - 'Pulumi'
gallery: []
---

## The Human Challenge

Finding the right group therapy, somatic circle, or relational healing community is surprisingly difficult. Existing behavioral health directories are fragmented, opaque about pricing and licensure, and often monetized through invasive behavioral tracking or referral commissions that sit between seekers and facilitators.

Circles set out to build a fundamentally different kind of discovery platform: a quiet, transparent space where people can find therapeutic circles led by real, credentialed facilitators ("Companions")—seeing upfront pricing, state eligibility, modality, and therapeutic approach—and join directly with **no trackers, no commissions, and no middleman**.

## Platform Architecture

As Fractional CTO and Systems Architect, I designed and built the 0→1 platform as a cohesive, contract-first ecosystem spanning the public web application, core Go API service, canonical Protobuf contracts, and Infrastructure-as-Code on Google Cloud.

```mermaid
flowchart TD
    subgraph WEB["Public Discovery Web App"]
        ASTRO["Astro Frontend\n• Privacy-first UX (zero trackers)\n• Biophilic design system\n• Non-blocking backend warm-up"]
    end

    subgraph CONTRACTS["Canonical API Contracts"]
        PROTO["Protobuf + Buf Validation\n• CircleService\n• CompanionService\n• SearchService"]
    end

    subgraph CORE["Go Core Service (Connect RPC)"]
        API["Layered Clean Architecture\n• Domain & use-case services\n• Compile-time typed sqlc queries\n• Direct facilitator intake handoff"]
    end

    subgraph DATA["PostgreSQL 18 Search Engine"]
        PG["Weighted Full-Text + Geo Search\n• tsvector + pg_trgm fuzzy match\n• GIN indexes on needs & modalities\n• State eligibility & zip geocoding"]
    end

    ASTRO -- "Connect RPC (HTTP/2 + JSON)" --> API
    PROTO -. "Codegen Go & TS stubs" .-> ASTRO
    PROTO -. "Codegen Go & TS stubs" .-> API
    API --> PG

    style WEB fill:#303446,stroke:#8caaee,stroke-width:1.5px,color:#8caaee
    style CONTRACTS fill:#303446,stroke:#ca9ee6,stroke-width:1.5px,color:#ca9ee6
    style CORE fill:#303446,stroke:#81c8be,stroke-width:1.5px,color:#81c8be
    style DATA fill:#303446,stroke:#a6d189,stroke-width:1.5px,color:#a6d189
```

### Contract-First API Governance

Rather than letting frontend and backend models drift, every domain boundary (`CircleService`, `CompanionService`, `SearchService`) is defined in canonical Protobuf schemas linted and validated with Buf. Connect RPC exposes these contracts over standard HTTP/2 and JSON while generating strongly typed Go server stubs and TypeScript clients from a single source of truth.

### Privacy-First, Multi-Dimensional Discovery

Therapeutic matching requires nuance far beyond keyword search. We modeled circles and licensed companions directly in PostgreSQL 18 using:

- **Weighted full-text and fuzzy search** (`tsvector` + `pg_trgm`) ranking titles, human needs, state eligibility, therapeutic methods, shared experiences, and facilitator bios.
- **Structured clinical & logistical filters** backed by GIN indexes across modality (online vs. in-person), process style (mindful, somatic, relational), commitment structure, schedule frequency, age/gender focus, languages, and pricing.
- **Geographic discovery** with geocoded coordinates for in-person circles alongside state-level licensure eligibility for virtual groups.

Keeping search natively inside PostgreSQL eliminated external search infrastructure overhead and ensured seekers can explore sensitive mental health topics without leaking query data to third-party analytics or ad networks.

### Clean-Architecture Go Core & Automated Cloud Delivery

The backend follows strict layered boundaries (`domain`, `application`, `interface/rpc`, `infrastructure/postgres`) with compile-time verified SQL via `sqlc` and declarative schema migrations via Atlas. To keep the experience snappy on serverless infrastructure, we tuned container cold-start latency and added a lightweight, non-blocking client warm-up on first paint.

All cloud infrastructure—Cloud Run, Cloud SQL, and Firebase hosting—is codified in Go using Pulumi and deployed via GitHub Actions with keyless **Workload Identity Federation (WIF)**. Merging to staging or production applies changes automatically, while feature branches spin up and tear down isolated ephemeral preview stacks.

## Measurable Outcomes

Circles launched with a resilient, zero-tracking 0→1 platform that pairs a calm, human-centered discovery experience with enterprise-grade engineering rigor: type-safe end-to-end API contracts, instant multi-dimensional PostgreSQL search, direct facilitator onboarding, and fully automated keyless cloud deployments.
