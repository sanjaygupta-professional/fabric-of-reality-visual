---
title: "Chapter 12: Time Travel"
description: "How the multiverse resolves the paradoxes of time travel and makes backward causation physically coherent."
---

# Time Travel

Chapter 12 addresses one of the most fascinating questions in physics: **Is time travel possible?** Deutsch shows that while classical time travel leads to logical paradoxes, the multiverse provides an elegant resolution, making time travel to the past physically coherent.

```mermaid
flowchart TB
    subgraph Problem["The Problem"]
        TT["Time Travel<br/>to the Past"]
        TT --> P["PARADOXES"]
        P --> GP["Grandfather Paradox:<br/>Kill your grandfather<br/>before your parent is born"]
        P --> IP["Information Paradox:<br/>Where did the<br/>information come from?"]
    end

    subgraph Classical["Classical Resolution"]
        C["Impossible!<br/>Time travel must<br/>be forbidden"]
    end

    subgraph Multiverse["Multiverse Resolution"]
        M1["Time travel goes<br/>to ANOTHER universe"]
        M2["No paradox:<br/>grandfather in different<br/>branch survives"]
        M3["Causally consistent<br/>across multiverse"]
    end

    P --> Classical
    P --> Multiverse

    style TT fill:#e3f2fd,stroke:#2196f3,stroke-width:2px
    style P fill:#ffcdd2,stroke:#f44336,stroke-width:2px
    style C fill:#f5f5f5,stroke:#9e9e9e
    style M1 fill:#c8e6c9,stroke:#4caf50,stroke-width:2px
    style M2 fill:#c8e6c9,stroke:#4caf50
    style M3 fill:#c8e6c9,stroke:#4caf50
```

## The Classical Paradoxes

### The Grandfather Paradox

The most famous time travel paradox:

1. You travel to the past
2. You kill your grandfather before your parent is conceived
3. Therefore you are never born
4. Therefore you never travel back
5. Therefore your grandfather lives
6. Therefore you are born and travel back...
7. **CONTRADICTION**

```mermaid
flowchart TB
    subgraph Paradox["The Grandfather Paradox"]
        A["You exist"]
        A --> B["You travel back"]
        B --> C["You kill grandfather"]
        C --> D["You're never born"]
        D --> E["You never travel back"]
        E --> F["Grandfather lives"]
        F --> G["You ARE born"]
        G --> A
    end

    subgraph Loop["Logical Loop"]
        L["If A then not A<br/>If not A then A<br/>CONTRADICTION"]
    end

    style A fill:#e3f2fd,stroke:#2196f3
    style C fill:#ffcdd2,stroke:#f44336
    style D fill:#ffcdd2,stroke:#f44336
    style L fill:#ffcdd2,stroke:#f44336,stroke-width:2px
```

### The Information Paradox

Where does causally looped information come from?

- You receive a book from your future self
- You send the same book back to your past self
- **Who wrote the book?**

## The Multiverse Resolution

Deutsch's key insight: **time travel in the multiverse is travel between universes**.

```mermaid
flowchart TB
    subgraph Universe1["Universe 1 (Original)"]
        U1a["You at T1<br/>(before travel)"]
        U1b["Empty at T0<br/>(no visitor)"]
        U1c["Grandfather lives"]
        U1d["You are born"]
    end

    subgraph Universe2["Universe 2 (Destination)"]
        U2a["Arrival at T0<br/>(from future)"]
        U2b["Grandfather dies"]
        U2c["'You' never born<br/>in this branch"]
    end

    U1a -->|"Time machine"| U2a
    U1b -.-> U1c
    U1c --> U1d
    U2a --> U2b
    U2b --> U2c

    subgraph Resolution["The Resolution"]
        R["No paradox!<br/>Each universe is<br/>internally consistent"]
    end

    style U1a fill:#e3f2fd,stroke:#2196f3,stroke-width:2px
    style U2a fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
    style U2c fill:#fff3e0,stroke:#ff9800
    style R fill:#fff9c4,stroke:#ffc107,stroke-width:2px
```

### How It Works

1. You exist in Universe 1
2. You enter a time machine
3. You emerge in the past of Universe 2 (a different branch)
4. Your actions affect Universe 2
5. Universe 1 continues unchanged
6. **No contradiction** - different universes

> "Time travel paradoxes are dissolved by the multiverse. The traveler doesn't change their own past; they go to a different universe's past."

## Closed Timelike Curves

General relativity allows **closed timelike curves** (CTCs) - paths through spacetime that loop back to their starting point:

```mermaid
flowchart LR
    subgraph CTC["Closed Timelike Curve"]
        A["Event A<br/>(Start/End)"]
        B["Event B"]
        C["Event C"]
        D["Event D"]

        A --> B
        B --> C
        C --> D
        D -->|"Loops back<br/>in time"| A
    end

    subgraph Physics["Physical Possibility"]
        P["CTCs are solutions<br/>to Einstein's equations"]
    end

    style A fill:#e3f2fd,stroke:#2196f3,stroke-width:2px
    style D fill:#fff3e0,stroke:#ff9800,stroke-width:2px
```

### Where CTCs Might Exist

- Near rotating black holes (Kerr black holes)
- In certain cosmological solutions (Godel universe)
- With exotic matter (traversable wormholes)

## Consistency Constraints

Without the multiverse, time travel requires **consistency constraints** - only self-consistent histories can occur:

```mermaid
flowchart TB
    subgraph Novikov["Novikov Self-Consistency"]
        N1["Only consistent<br/>histories exist"]
        N2["If you try to<br/>kill grandfather..."]
        N3["Something MUST<br/>prevent it"]
    end

    subgraph Problem["The Problem"]
        P["What enforces<br/>consistency?"]
        P2["Seems to require<br/>'cosmic censorship'"]
    end

    subgraph Multiverse["Multiverse Alternative"]
        M["ALL histories exist"]
        M2["Consistent AND<br/>inconsistent branches"]
        M3["No special enforcement<br/>needed"]
    end

    N1 --> N2 --> N3 --> Problem
    Problem --> Multiverse

    style N1 fill:#f5f5f5,stroke:#9e9e9e
    style P fill:#ffcdd2,stroke:#f44336
    style M fill:#c8e6c9,stroke:#4caf50,stroke-width:2px
```

> "In the multiverse, consistency constraints become redundant. All logically possible histories occur; we simply find ourselves in consistent ones."

## Time Travel and Knowledge

### The Knowledge Paradox Resolved

If a time traveler brings information from the future:

```mermaid
flowchart TB
    subgraph Classical["Classical Paradox"]
        C1["Book appears<br/>from future"]
        C2["You read it"]
        C3["You send it<br/>to past"]
        C4["Where did<br/>knowledge originate?"]
    end

    subgraph Multiverse["Multiverse Resolution"]
        M1["In Universe 1:<br/>Someone writes book"]
        M2["Book sent to<br/>Universe 2's past"]
        M3["Universe 2 receives<br/>the information"]
        M4["Knowledge originated<br/>in Universe 1"]
    end

    C1 --> C2 --> C3 --> C4
    M1 --> M2 --> M3 --> M4

    style C4 fill:#ffcdd2,stroke:#f44336,stroke-width:2px
    style M4 fill:#c8e6c9,stroke:#4caf50,stroke-width:2px
```

## Chapter Sections

- **[Paradoxes](/chapters/12-time-travel/paradoxes/)** - The logical puzzles of backward causation
- **[Multiverse Resolution](/chapters/12-time-travel/multiverse-resolution/)** - How many-worlds dissolves the paradoxes

## Quantum Time Travel

Deutsch and others have shown that quantum mechanics allows **quantum time travel** even without CTCs:

```mermaid
flowchart TB
    subgraph QTT["Quantum Time Travel"]
        Q1["Quantum system<br/>in superposition"]
        Q2["CTC creates<br/>temporal loop"]
        Q3["Quantum interference<br/>across loop"]
        Q4["Self-consistent<br/>mixed state"]
    end

    Q1 --> Q2 --> Q3 --> Q4

    subgraph Result["Result"]
        R["Quantum computation<br/>can exploit CTCs<br/>for enhanced power"]
    end

    Q4 --> Result

    style Q1 fill:#e3f2fd,stroke:#2196f3
    style Q4 fill:#f3e5f5,stroke:#9c27b0,stroke-width:2px
    style R fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
```

## Key Takeaways

1. **Classical time travel is paradoxical** - Leads to logical contradictions
2. **Multiverse resolves paradoxes** - Travel goes to different branches
3. **Each universe stays consistent** - No internal contradictions
4. **CTCs are physically possible** - Solutions to Einstein's equations
5. **Knowledge puzzles dissolve** - Information originates normally
6. **Quantum time travel differs** - Exploits superposition

## Connection to Other Strands

```mermaid
flowchart TB
    TT["Time Travel"]

    Q["Quantum Physics<br/>(Many-Worlds)"]
    E["Epistemology<br/>(Popper)"]
    C["Computation<br/>(Turing)"]

    Q -->|"Multiverse<br/>enables"| TT
    E -->|"Good explanation<br/>of paradoxes"| TT
    C -->|"CTC-enhanced<br/>computation"| TT

    TT -->|"Confirms<br/>multiverse"| Q
    TT -->|"Tests our<br/>explanations"| E
    TT -->|"New computational<br/>paradigm"| C

    style TT fill:#fff9c4,stroke:#ffc107,stroke-width:3px
    style Q fill:#e3f2fd,stroke:#2196f3
    style E fill:#fff3e0,stroke:#ff9800
    style C fill:#e8f5e9,stroke:#4caf50
```

## Related Chapters

- [Chapter 11: Time](/chapters/11-time/overview/) - The nature of time
- [Chapter 2: Shadows](/chapters/02-shadows/overview/) - Evidence for the multiverse
- [Chapter 9: Quantum Computers](/chapters/09-quantum-computers/overview/) - Computation across universes
