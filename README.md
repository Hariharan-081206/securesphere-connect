<!-- ═══════════════════════════════════════════════════════════════════════════ -->
<!--                         C Y B E R S H I E L D                            -->
<!--   Blockchain-Powered Cybercrime Complaint & Evidence Management System    -->
<!-- ═══════════════════════════════════════════════════════════════════════════ -->

<div align="center">

![Header](https://capsule-render.vercel.app/api?type=waving&color=0:0F2027,50:203A43,100:2C5364&height=220&section=header&text=🛡️%20CyberShield&fontSize=64&fontColor=ffffff&animation=fadeIn&fontAlignY=35&desc=Tamper-Proof%20Cybercrime%20Reporting%20on%20Polygon&descSize=18&descAlignY=55&descAlign=50)

### *Every complaint, sealed. Every step, verifiable.*

<br>

[![ET Gen AI Hackathon](https://img.shields.io/badge/ET_Gen_AI-Hackathon_2026-FF6B35?style=for-the-badge)](#)
[![Team](https://img.shields.io/badge/Team-M4VERICKS-blueviolet?style=for-the-badge&logo=rocket&logoColor=white)](#-team-m4vericks)
[![Chain](https://img.shields.io/badge/Polygon-Smart_Contracts-8247E5?style=for-the-badge&logo=polygon&logoColor=white)](#-blockchain--evidence-layer)
[![Storage](https://img.shields.io/badge/IPFS-Evidence_Storage-65C2CB?style=for-the-badge&logo=ipfs&logoColor=white)](#-blockchain--evidence-layer)
[![Roles](https://img.shields.io/badge/RBAC-Citizen_%7C_Police_%7C_Admin-10B981?style=for-the-badge&logo=shield&logoColor=white)](#-user-roles--access-control)

<br>

![React](https://img.shields.io/badge/React-Frontend-61DAFB?style=flat-square&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Solidity](https://img.shields.io/badge/Solidity-Smart_Contracts-363636?style=flat-square&logo=solidity&logoColor=white)
![Polygon](https://img.shields.io/badge/Polygon-Testnet-8247E5?style=flat-square&logo=polygon&logoColor=white)
![IPFS](https://img.shields.io/badge/IPFS-File_Storage-65C2CB?style=flat-square&logo=ipfs&logoColor=white)

---

**CyberShield** is a **blockchain-based cybercrime complaint management system** that lets citizens report cybercrime securely, gives investigators a tamper-proof trail of evidence and case actions, and puts citizens in control of who can access their sensitive complaint details.

> *Built for ET Gen AI Hackathon 2026 — Team M4VERICKS*

</div>

---

## Table of Contents

<details open>
<summary><b>Click to navigate</b></summary>

| # | Section | What You'll Learn |
|:-:|---------|------------------|
| 1 | [The Problem](#-the-problem--why-this-matters) | Why cybercrime reporting is broken today |
| 2 | [Our Approach](#-our-approach) | Why blockchain + IPFS for complaints |
| 3 | [Core Features](#-core-features) | What CyberShield actually does |
| 4 | [User Roles & Access Control](#-user-roles--access-control) | Citizen, Police, Admin permissions |
| 5 | [Complaint Lifecycle](#-complaint-lifecycle) | From filing to resolution, step by step |
| 6 | [Blockchain & Evidence Layer](#-blockchain--evidence-layer) | How immutability actually works |
| 7 | [Privacy & Access Requests](#-privacy--citizen-controlled-access) | Why police must request permission |
| 8 | [Architecture](#-tech-stack--architecture) | Full system design |
| 9 | [Analytics Dashboard](#-analytics-dashboard) | Trends, categories, resolution stats |
| 10 | [Roadmap](#-development-roadmap) | What's built vs. what's next |
| 11 | [Why CyberShield](#-why-cybershield) | What sets it apart |

</details>

---

<a name="-the-problem--why-this-matters"></a>

## 1 The Problem — Why This Matters

```
     ╔══════════════════════════════════════════════════════════════╗
     ║                                                              ║
     ║    Complaints filed on paper → lost, altered, or ignored     ║
     ║    No way to prove a record wasn't tampered with             ║
     ║    Victims lose visibility the moment they file              ║
     ║    Sensitive personal data exposed to anyone with access     ║
     ║                                                              ║
     ║   Existing portals store complaints in a single database.    ║
     ║   A single admin, breach, or bug can alter the record.       ║
     ║                                                              ║
     ║   ❌ There is no cryptographic proof a complaint is genuine. ║
     ║   ❌ Citizens can't see who accessed their case, or when.    ║
     ║                                                               ║
     ║   ✅ CyberShield fixes both problems at once.                ║
     ║                                                              ║
     ╚══════════════════════════════════════════════════════════════╝
```

Cybercrime reporting in most systems today is a **black box**: a citizen files a complaint, and from that point on they have no way to verify that the record hasn't been altered, no visibility into who looked at their case, and no proof that the evidence they submitted is the same evidence being reviewed months later.

> [!CAUTION]
> Once a complaint record or a piece of digital evidence can be silently edited, it stops being evidence. Any system without a tamper-proof audit trail is fundamentally vulnerable to disputes over authenticity — which is exactly what a legal or investigative process cannot afford.

---

<a name="-our-approach"></a>

## 2 Our Approach

> [!IMPORTANT]
> **Why blockchain for complaints, not just a database?** A traditional database can be edited by anyone with admin access — silently, and without a trace. CyberShield anchors a cryptographic hash of every complaint and every evidence file on the **Polygon** network. If even one byte changes, the hash changes, and the mismatch is instantly detectable. The complaint record itself stays fast and queryable in MongoDB — the blockchain isn't a database replacement, it's a **notary**.

| Layer | What It Does | Why |
|:-----:|:-------------|:----|
| **MongoDB** | Stores complaint text, metadata, status, user profiles | Fast reads/writes, flexible schema, familiar to investigators |
| **Polygon (Solidity)** | Stores a hash of every complaint + every status transition | Immutable, publicly verifiable, tamper-evident |
| **IPFS** | Stores the actual evidence files (screenshots, documents, recordings) | Content-addressed storage — the file's own hash *is* its address |

---

<a name="-core-features"></a>

## 3 Core Features

<div align="center">

| Feature | What It Delivers |
|:--|:--|
| **Blockchain-based tamper-proof complaint verification** | Every complaint gets an immutable hash trail on Polygon — any edit attempt is cryptographically detectable |
| **IPFS-based secure evidence storage** | Uploaded evidence (images, documents, screenshots) is stored on IPFS; only the content hash is pinned on-chain |
| **Citizen-controlled access** | Police must formally **request permission** before viewing sensitive complaint details — the citizen approves or denies |
| **Real-time complaint status tracking** | Citizens see live status: `Pending` → `Under Review` → `Resolved`, with timestamps |
| **Role-Based Access Control (RBAC)** | Separate, permissioned experiences for Citizen, Police/Investigator, and Admin |
| **Blockchain transaction verification** | Every complaint action can be independently verified against its on-chain transaction hash |
| **Analytics dashboard** | Complaint trends over time, category distribution, and resolution-rate statistics for administrators |

</div>

---

<a name="-user-roles--access-control"></a>

## 4 User Roles & Access Control

```mermaid
flowchart TD
    subgraph CITIZEN["CITIZEN"]
        C1["File a complaint"]
        C2["Upload evidence to IPFS"]
        C3["Track status in real time"]
        C4["Approve / deny police access requests"]
    end

    subgraph POLICE["POLICE / INVESTIGATOR"]
        P1["View assigned complaints"]
        P2["Request access to sensitive details"]
        P3["Update case status"]
        P4["Log investigation actions on-chain"]
    end

    subgraph ADMIN["ADMIN"]
        A1["Oversee all complaints"]
        A2["Manage user roles"]
        A3["View analytics dashboard"]
        A4["Audit blockchain transaction log"]
    end

    C1 --> P1
    P2 -->|"Access request"| C4
    C4 -->|"Approved"| P1
    P3 --> C3
    A1 --> P1
    A1 --> C1

    style CITIZEN fill:#4CAF50,stroke:#fff,color:#fff
    style POLICE fill:#2196F3,stroke:#fff,color:#fff
    style ADMIN fill:#9C27B0,stroke:#fff,color:#fff
```

| Role | Can Do | Cannot Do |
|:----:|:-------|:----------|
| **Citizen** | File complaints, upload evidence, track status, approve/deny access requests | View other citizens' complaints |
| **Police** | View assigned cases, request access to sensitive fields, update status, add investigation notes | Access sensitive details without citizen approval |
| **Admin** | Manage users, view platform-wide analytics, audit the transaction log | Alter a complaint or evidence hash once submitted |

---

<a name="-complaint-lifecycle"></a>

## 5 Complaint Lifecycle

### Filing a Complaint

```mermaid
sequenceDiagram
    autonumber
    participant Citizen as Citizen
    participant App as CyberShield App
    participant IPFS as IPFS
    participant Chain as Polygon Contract
    participant DB as MongoDB

    Citizen->>App: Fill complaint form + attach evidence
    App->>IPFS: Upload evidence file(s)
    IPFS-->>App: Return content hash (CID)
    App->>Chain: Submit complaint hash + evidence CID
    Chain-->>App: Return transaction hash (immutable record)
    App->>DB: Store complaint text, metadata, tx hash, CID
    App-->>Citizen: "Complaint filed. Status: Pending"

    Note over Citizen,DB: The complaint now exists in two places: readable in MongoDB, provably unaltered on Polygon
```

### Status Progression

```mermaid
stateDiagram-v2
    [*] --> Pending: Complaint filed + hash anchored on-chain
    Pending --> UnderReview: Assigned to an investigator
    UnderReview --> AccessRequested: Police request sensitive-data access
    AccessRequested --> AccessGranted: Citizen approves
    AccessRequested --> AccessDenied: Citizen denies
    AccessGranted --> UnderReview: Investigation continues
    UnderReview --> Resolved: Case closed
    Resolved --> [*]
```

> Every state transition — `Pending → Under Review`, an access request, an approval, a resolution — is written as its own event, so the citizen's status view is never a guess; it reflects exactly what has happened, in order.

---

<a name="-blockchain--evidence-layer"></a>

## 6 Blockchain & Evidence Layer

> [!TIP]
> The goal isn't to put everything on-chain — that would be slow and expensive. The goal is to put just enough on-chain (a hash) that any tampering with the off-chain data becomes mathematically detectable.

| What's On-Chain | What's Off-Chain |
|:--|:--|
| Hash of complaint content | Full complaint text (MongoDB) |
| Hash / CID of evidence files | Actual evidence files (IPFS) |
| Status-transition events | Rich metadata, investigator notes (MongoDB) |
| Access-request approvals | User profile details (MongoDB) |

**How verification works:** at any point, CyberShield can re-hash the complaint record stored in MongoDB and the evidence file stored on IPFS, then compare that fresh hash against the one recorded on Polygon at filing time. A match proves nothing has changed since submission. A mismatch flags the record for review.

---

<a name="-privacy--citizen-controlled-access"></a>

## 7 Privacy — Citizen-Controlled Access

> [!WARNING]
> Traditional complaint systems give any authorized official blanket access to every field of a case the moment it's assigned to them. CyberShield deliberately **does not** do this for sensitive details.

```mermaid
flowchart LR
    A[" Police views<br>case summary"] --> B{"Need sensitive<br>details?"}
    B -->|"Yes"| C[" Submit access request"]
    C --> D[" Citizen notified"]
    D --> E{"Citizen<br>decision"}
    E -->|"Approve"| F[" Sensitive fields unlocked<br>for that investigator"]
    E -->|"Deny"| G[" Access stays restricted"]
    F --> H[" Approval logged on-chain"]
    G --> H

    style C fill:#FF9800,stroke:#fff,color:#fff
    style F fill:#4CAF50,stroke:#fff,color:#fff
    style G fill:#E34F26,stroke:#fff,color:#fff
```

This keeps the citizen in the loop on **who is looking at their case and when**, rather than leaving access control entirely to internal department policy.

---

<a name="-tech-stack--architecture"></a>

## 8 Tech Stack & Architecture

### System Architecture

```mermaid
flowchart TB
    subgraph FRONTEND[" FRONTEND — React"]
        F1[" Citizen Portal"]
        F2[" Police Dashboard"]
        F3[" Admin Console"]
    end

    subgraph API[" API LAYER — Node.js / Express"]
        A1[" Auth (JWT + RBAC)"]
        A2[" Complaints Service"]
        A3[" Access Request Service"]
        A4[" Analytics Service"]
    end

    subgraph CHAIN[" BLOCKCHAIN LAYER"]
        B1[" Solidity Smart Contracts"]
        B2[" Polygon Network"]
        B3[" Web3.js / Ethers.js"]
    end

    subgraph STORAGE[" STORAGE"]
        S1[" MongoDB<br><sub>Complaints, users, metadata</sub>"]
        S2[" IPFS<br><sub>Evidence files</sub>"]
    end

    FRONTEND --> API
    API --> CHAIN
    API --> STORAGE
    CHAIN --> B2
    B1 --> B2
    A2 --> B3
    B3 --> B1
```

### Tech Stack at a Glance

<div align="center">

| Layer | Technology | Why |
|:-----:|:----------:|:----|
| **Frontend** | ![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black) | Role-based dashboards, responsive UI |
| **Backend** | ![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=nodedotjs&logoColor=white) | REST API, JWT auth, blockchain orchestration |
| **Database** | ![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white) | Flexible schema for complaint records + metadata |
| **Smart Contracts** | ![Solidity](https://img.shields.io/badge/Solidity-363636?style=flat-square&logo=solidity&logoColor=white) | Immutable complaint hash + status-event storage |
| **Chain** | ![Polygon](https://img.shields.io/badge/Polygon-8247E5?style=flat-square&logo=polygon&logoColor=white) | Low gas fees, fast finality vs. Ethereum mainnet |
| **Evidence Storage** | ![IPFS](https://img.shields.io/badge/IPFS-65C2CB?style=flat-square&logo=ipfs&logoColor=white) | Content-addressed, decentralized file storage |
| **Web3 Bridge** | Ethers.js / Web3.js | Connects backend to deployed smart contracts |

</div>

---

<a name="-analytics-dashboard"></a>

## 9 Analytics Dashboard

The Admin console surfaces platform-wide visibility for oversight and reporting:

| Widget | What It Shows |
|:--|:--|
| **Complaint Trends** | Volume of complaints filed over time |
| **Category Distribution** | Breakdown of complaint types (phishing, fraud, harassment, hacking, etc.) |
| **Resolution Statistics** | Resolved vs. pending vs. under-review ratios |
| **Blockchain Audit Log** | Every on-chain transaction tied to a complaint, viewable and verifiable |

---

<a name="-development-roadmap"></a>

## 10 Development Roadmap

### ✅ Built for the Hackathon

- [x] Citizen complaint filing flow with evidence upload
- [x] IPFS integration for evidence storage
- [x] Solidity smart contract for complaint hash anchoring on Polygon
- [x] Role-Based Access Control (Citizen / Police / Admin)
- [x] Citizen-controlled access-request workflow for sensitive data
- [x] Real-time status tracking (Pending / Under Review / Resolved)
- [x] On-chain transaction verification for complaint integrity
- [x] Admin analytics dashboard (trends, categories, resolution stats)

### 🔜 Next Up

- [ ] AI-based complaint categorization & urgency scoring
- [ ] Anonymous / whistleblower-safe reporting mode
- [ ] QR-based public verification of case authenticity
- [ ] SMS/WhatsApp notifications for status changes
- [ ] Mobile app (React Native)
- [ ] Multi-language support

---

<a name="-why-cybershield"></a>

## 11 Why CyberShield

<div align="center">

| Dimension | Typical Complaint Portal | CyberShield |
|:---------:|:-------------------------|:------------|
| **Integrity** | Complaint stored in one editable database | Complaint hash anchored on Polygon — tampering is cryptographically detectable |
| **Evidence** | Files stored on a single server, no proof of originality | Evidence on IPFS, content-addressed by its own hash |
| **Privacy** | Any assigned official sees the full case immediately | Citizen must approve access to sensitive details |
| **Transparency** | Citizen has no visibility after filing | Real-time status + on-chain audit trail |

</div>

---

##  Team M4VERICKS

<div align="center">

| Role | Name |
|:----:|:----:|
| Team Lead | Arjun V |
|Frontend|Jaishree M S|
|Backend|Hariharan C V|
|Blockchain|Harish Ram S|

</div>

---

<div align="center">

### *CyberShield — Because a complaint you can't trust isn't evidence.*

<sub>Built by **Team M4VERICKS** for **ET Gen AI Hackathon 2026**</sub>

<br>

![Footer](https://capsule-render.vercel.app/api?type=waving&color=0:0F2027,50:203A43,100:2C5364&height=120&section=footer)

</div>
