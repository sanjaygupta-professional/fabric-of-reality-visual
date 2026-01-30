---
title: "Block Universe"
description: "The eternalist view of spacetime where past, present, and future all exist equally - and its enrichment by the multiverse."
---

# The Block Universe

The block universe (or "eternalism") is the view that **all of spacetime exists eternally**. Past, present, and future are not fundamentally different - they are all equally real, like different locations in space.

```mermaid
flowchart TB
    subgraph Block["The Block Universe"]
        direction LR
        P["PAST"]
        N["PRESENT"]
        F["FUTURE"]
        P --- N --- F
    end

    subgraph Status["Ontological Status"]
        SP["Past EXISTS<br/>(not 'did exist')"]
        SN["Present EXISTS"]
        SF["Future EXISTS<br/>(not 'will exist')"]
    end

    P --> SP
    N --> SN
    F --> SF

    subgraph Key["Key Insight"]
        K["All moments are<br/>equally REAL"]
    end

    style P fill:#fff3e0,stroke:#ff9800,stroke-width:2px
    style N fill:#e3f2fd,stroke:#2196f3,stroke-width:2px
    style F fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
    style K fill:#fff9c4,stroke:#ffc107,stroke-width:2px
```

## Why Physics Suggests Eternalism

### Special Relativity

Einstein's special relativity shows there is **no universal "now"**:

```mermaid
flowchart TB
    subgraph Observers["Two Observers"]
        A["Observer A<br/>(at rest)"]
        B["Observer B<br/>(moving fast)"]
    end

    subgraph Simultaneity["Their 'Now'"]
        NA["A's present<br/>includes event E"]
        NB["B's present<br/>includes event F<br/>(but not E)"]
    end

    subgraph Problem["The Problem"]
        P["If only 'now' exists,<br/>whose 'now' is real?"]
    end

    subgraph Solution["The Solution"]
        S["ALL moments exist<br/>'Now' is observer-relative"]
    end

    A --> NA
    B --> NB
    NA & NB --> P
    P --> S

    style A fill:#e3f2fd,stroke:#2196f3
    style B fill:#fff3e0,stroke:#ff9800
    style P fill:#ffcdd2,stroke:#f44336
    style S fill:#c8e6c9,stroke:#4caf50,stroke-width:2px
```

### General Relativity

General relativity describes spacetime as a **four-dimensional manifold**. Time is just another dimension - all of it exists.

> "The distinction between past, present and future is only a stubbornly persistent illusion." - Albert Einstein

## Visualizing the Block

Imagine spacetime as a loaf of bread:

```mermaid
flowchart LR
    subgraph Loaf["Spacetime 'Loaf'"]
        S1["Slice 1<br/>(early time)"]
        S2["Slice 2"]
        S3["Slice 3"]
        S4["Slice 4<br/>(late time)"]
    end

    S1 --> S2 --> S3 --> S4

    subgraph You["Your Worldline"]
        Y["A 'worm' extending<br/>through all slices"]
    end

    style S1 fill:#fff3e0,stroke:#ff9800
    style S2 fill:#ffe0b2,stroke:#ff9800
    style S3 fill:#bbdefb,stroke:#2196f3
    style S4 fill:#e8f5e9,stroke:#4caf50
    style Y fill:#f3e5f5,stroke:#9c27b0,stroke-width:2px
```

### Your Existence in the Block

You don't exist only at the present moment. You exist as a **worldline** - a path through spacetime:

- Your birth exists (not "existed")
- Your death exists (not "will exist")
- You at every age exists
- "You" are an extended entity through time

## The Multiverse Block

Deutsch enriches the block universe with the multiverse. Not only do all times exist, but **all quantum branches** at each time exist:

```mermaid
flowchart TB
    subgraph T1["Time 1"]
        U1["Single universe<br/>(before branching)"]
    end

    subgraph T2["Time 2"]
        U2a["Branch A"]
        U2b["Branch B"]
    end

    subgraph T3["Time 3"]
        U3a["A1"]
        U3b["A2"]
        U3c["B1"]
        U3d["B2"]
    end

    U1 --> U2a & U2b
    U2a --> U3a & U3b
    U2b --> U3c & U3d

    subgraph Full["Full Picture"]
        F["All times × All branches<br/>= The Complete Multiverse"]
    end

    style U1 fill:#e3f2fd,stroke:#2196f3,stroke-width:2px
    style U2a fill:#bbdefb,stroke:#2196f3
    style U2b fill:#90caf9,stroke:#2196f3
    style F fill:#fff9c4,stroke:#ffc107,stroke-width:2px
```

> "The multiverse is the entirety of physical reality. It includes all times and all quantum branches at each time."

## Objections and Responses

### "But the present feels special!"

```mermaid
flowchart TB
    subgraph Objection["The Objection"]
        O["The present moment<br/>feels uniquely real"]
    end

    subgraph Response["The Response"]
        R1["EVERY moment feels<br/>present TO ITSELF"]
        R2["The 'you' at 2pm thinks<br/>'now is 2pm'"]
        R3["The 'you' at 3pm thinks<br/>'now is 3pm'"]
        R4["Both are correct<br/>for their time"]
    end

    O --> R1
    R1 --> R2 & R3
    R2 & R3 --> R4

    style O fill:#ffcdd2,stroke:#f44336
    style R4 fill:#c8e6c9,stroke:#4caf50,stroke-width:2px
```

### "But time passes!"

The sense of time passing is **internal to each moment**:

| At each moment... | You have... |
|-------------------|-------------|
| Memories | Of "earlier" moments |
| Anticipation | Of "later" moments |
| Experience | Of "now" |

These create the **illusion** of flow, but all moments are equally real.

### "But the future is open!"

```mermaid
flowchart TB
    subgraph Objection["The Objection"]
        O["The future hasn't<br/>happened yet!"]
    end

    subgraph Response["The Response"]
        R1["In the multiverse,<br/>EVERY possible future<br/>happens"]
        R2["The future is 'open'<br/>in the sense that<br/>we don't know which<br/>branch we're in"]
        R3["But all branches<br/>exist eternally"]
    end

    O --> R1 --> R2 --> R3

    style O fill:#ffcdd2,stroke:#f44336
    style R3 fill:#c8e6c9,stroke:#4caf50,stroke-width:2px
```

## Causation in the Block

How does cause-and-effect work if past and future equally exist?

```mermaid
flowchart LR
    subgraph Causation["Causation = Correlation"]
        C["Event A<br/>at T1"]
        E["Event B<br/>at T2"]
        C -->|"Lawful<br/>correlation"| E
    end

    subgraph Not["NOT Temporal Production"]
        N["A doesn't 'make'<br/>B happen"]
        N2["Both exist; they're<br/>correlated by law"]
    end

    style C fill:#fff3e0,stroke:#ff9800
    style E fill:#e8f5e9,stroke:#4caf50
    style N2 fill:#e3f2fd,stroke:#2196f3,stroke-width:2px
```

Causation is **pattern in the block**, not a process that unfolds.

## Identity Through Time

If all your temporal stages exist, which one is "you"?

```mermaid
flowchart TB
    subgraph Stages["Your Temporal Stages"]
        Y1["You at age 5"]
        Y2["You at age 20"]
        Y3["You at age 50"]
        Y4["You at age 80"]
    end

    subgraph Identity["Identity"]
        I["All are YOU<br/>(at different times)"]
    end

    subgraph Analogy["Spatial Analogy"]
        A["Your head and feet<br/>are both YOU<br/>(at different places)"]
    end

    Y1 & Y2 & Y3 & Y4 --> I
    I --> Analogy

    style I fill:#f3e5f5,stroke:#9c27b0,stroke-width:2px
    style A fill:#e3f2fd,stroke:#2196f3
```

> "You are an extended entity, stretching through time like a river through space."

## Implications

### For Death

In the block universe, your death exists - but so does your entire life. Nothing is "lost":

```mermaid
flowchart LR
    B["Birth<br/>exists"]
    L["Life<br/>exists"]
    D["Death<br/>exists"]

    B --- L --- D

    subgraph Note
        N["Your life is eternal<br/>within the block"]
    end

    style B fill:#e8f5e9,stroke:#4caf50
    style L fill:#e3f2fd,stroke:#2196f3,stroke-width:2px
    style D fill:#fff3e0,stroke:#ff9800
    style N fill:#fff9c4,stroke:#ffc107,stroke-width:2px
```

### For Regret

All your choices exist - you took every option in some branch. The version of you that chose differently is equally real.

### For Knowledge

We can have **more knowledge of the past** than future because:
- Records exist pointing backward
- Entropy increases forward
- These are physical facts about the block's structure

## Key Takeaways

1. **All times exist equally** - Past, present, future are all real
2. **Relativity supports this** - No universal "now"
3. **Multiverse extends it** - All branches at all times
4. **Flow is apparent** - Internal to each moment
5. **Causation is correlation** - Pattern in the block
6. **You extend through time** - Like a worldline or river

## Related Topics

- [Quantum Time](/chapters/11-time/quantum-time/) - The quantum nature of temporal experience
- [Chapter 12: Time Travel](/chapters/12-time-travel/overview/) - Navigating the block
- [Chapter 2: Shadows](/chapters/02-shadows/overview/) - Evidence for multiple realities
