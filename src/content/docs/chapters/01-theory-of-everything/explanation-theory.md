---
title: Explanation & Theory
description: What constitutes a good explanation, and why instrumentalism fails as a philosophy of science.
---

# Explanation & Theory

Having established that understanding requires explanation, Deutsch turns to a crucial question: **what makes an explanation good?** His answer draws heavily on Karl Popper's philosophy and sets the stage for his critique of instrumentalism.

## What Is an Explanation?

An explanation is a statement about what is really there in reality and how it behaves. But not all explanations are equal.

```mermaid
flowchart TB
    subgraph BadExplanation["Bad Explanations"]
        B1["Easy to Vary"]
        B2["Ad Hoc"]
        B3["No Testable Consequences"]
    end

    subgraph GoodExplanation["Good Explanations"]
        G1["Hard to Vary"]
        G2["Principled"]
        G3["Many Testable Consequences"]
    end

    B1 --> Problem["Can 'explain' anything<br/>therefore explain nothing"]
    G1 --> Value["Explanatory power<br/>comes from constraints"]

    style B1 fill:#ffcdd2,stroke:#f44336
    style B2 fill:#ffcdd2,stroke:#f44336
    style B3 fill:#ffcdd2,stroke:#f44336
    style G1 fill:#e8f5e9,stroke:#4caf50
    style G2 fill:#e8f5e9,stroke:#4caf50
    style G3 fill:#e8f5e9,stroke:#4caf50
    style Problem fill:#ffcdd2,stroke:#f44336
    style Value fill:#e8f5e9,stroke:#4caf50
```

### The Key Criterion: Hard to Vary

> "A good explanation is one that is hard to vary while still accounting for what it purports to explain."

This deceptively simple criterion captures something profound. Consider two "explanations" for why the seasons change:

```mermaid
flowchart LR
    subgraph Myth["Mythological Explanation"]
        M1["Persephone goes<br/>to underworld"] --> M2["Demeter is sad<br/>→ Winter"]
        M2 --> M3["Persephone returns<br/>→ Summer"]
    end

    subgraph Science["Scientific Explanation"]
        S1["Earth's axis is<br/>tilted 23.5°"] --> S2["Northern hemisphere<br/>tilts toward sun<br/>→ Summer"]
        S2 --> S3["Northern hemisphere<br/>tilts away<br/>→ Winter"]
    end

    Myth -->|"Easy to vary"| E1["Why Persephone?<br/>Why 6 months?<br/>Any god would work"]
    Science -->|"Hard to vary"| E2["Angle predicts<br/>season length<br/>All details matter"]

    style M1 fill:#f3e5f5,stroke:#9c27b0
    style E1 fill:#ffcdd2,stroke:#f44336
    style S1 fill:#e3f2fd,stroke:#2196f3
    style E2 fill:#e8f5e9,stroke:#4caf50
```

The mythological explanation could easily substitute different gods or different stories. The scientific explanation has tightly coupled details—change any part, and the explanation fails.

## The Critique of Instrumentalism

**Instrumentalism** is the view that scientific theories are merely tools for prediction, not descriptions of reality. Deutsch argues this is deeply mistaken.

### The Instrumentalist Position

```mermaid
flowchart TB
    subgraph Instrumentalism["Instrumentalist View"]
        I1["Theory"] --> I2["Predictions"]
        I2 --> I3{"Match<br/>Observations?"}
        I3 -->|"Yes"| I4["Theory is Useful"]
        I3 -->|"No"| I5["Modify Theory"]
        I4 --> I6["Don't Ask What's<br/>'Really' Happening"]
    end

    style I1 fill:#f5f5f5,stroke:#9e9e9e
    style I4 fill:#f5f5f5,stroke:#9e9e9e
    style I6 fill:#ffcdd2,stroke:#f44336,stroke-width:2px
```

Instrumentalists say we should not take theories literally. Atoms, electrons, and quantum fields are just "useful fictions" that help us predict observations.

### Why Instrumentalism Fails

Deutsch gives several arguments against instrumentalism:

#### 1. It Cannot Distinguish Good from Bad Explanations

Both the Ptolemaic and Copernican systems made accurate predictions. Instrumentalism cannot explain why we prefer Copernicus.

#### 2. It Severs the Connection to Reality

If theories don't describe reality, how can we trust their predictions about novel situations?

#### 3. It Misunderstands Scientific Progress

Science doesn't just accumulate predictions—it deepens our understanding of what reality is like.

```mermaid
flowchart TB
    subgraph Problem["The Instrumentalist Problem"]
        P1["If theories aren't<br/>about reality..."]
        P2["Why do they work?"]
        P3["Why do they<br/>improve over time?"]
        P4["Why do they<br/>connect to each other?"]
    end

    P1 --> P2
    P2 --> P3
    P3 --> P4
    P4 --> Answer["No good<br/>instrumentalist answer"]

    style P1 fill:#fff3e0,stroke:#ff9800
    style P2 fill:#fff3e0,stroke:#ff9800
    style P3 fill:#fff3e0,stroke:#ff9800
    style P4 fill:#fff3e0,stroke:#ff9800
    style Answer fill:#ffcdd2,stroke:#f44336,stroke-width:2px
```

## Realism: The Alternative

Deutsch advocates for **scientific realism**: the view that our best scientific theories are (approximately) true descriptions of reality.

### Realist Explanation of Science's Success

```mermaid
flowchart LR
    R1["Good Theories"] --> R2["Describe Real<br/>Structures"]
    R2 --> R3["Real Structures<br/>Behave Consistently"]
    R3 --> R4["Predictions Match<br/>Reality"]
    R4 --> R5["Science Succeeds"]

    style R1 fill:#fff3e0,stroke:#ff9800
    style R2 fill:#e3f2fd,stroke:#2196f3
    style R3 fill:#e3f2fd,stroke:#2196f3
    style R4 fill:#e8f5e9,stroke:#4caf50
    style R5 fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
```

> "The best explanation for the success of science is that scientific theories are true—or at least close to the truth—about the real world."

## Emergent Explanations

An important point: realism doesn't mean that only fundamental physics is real. **Emergent phenomena** require explanations at their own level.

| Level | Example Entities | Explanatory Power |
|-------|-----------------|-------------------|
| Physics | Quarks, electrons | Fundamental interactions |
| Chemistry | Atoms, molecules | Chemical reactions |
| Biology | Cells, organisms | Life processes |
| Psychology | Beliefs, desires | Human behavior |
| Economics | Markets, prices | Economic phenomena |

```mermaid
flowchart BT
    subgraph Levels["Levels of Explanation"]
        P["Physics"]
        C["Chemistry"]
        B["Biology"]
        Ps["Psychology"]
        E["Economics"]
    end

    P -->|"Enables but<br/>doesn't explain"| C
    C -->|"Enables but<br/>doesn't explain"| B
    B -->|"Enables but<br/>doesn't explain"| Ps
    Ps -->|"Enables but<br/>doesn't explain"| E

    Note["Each level has<br/>its own explanations"] --- Levels

    style P fill:#e3f2fd,stroke:#2196f3
    style C fill:#e3f2fd,stroke:#2196f3
    style B fill:#f3e5f5,stroke:#9c27b0
    style Ps fill:#fff3e0,stroke:#ff9800
    style E fill:#e8f5e9,stroke:#4caf50
    style Note fill:#fff9c4,stroke:#ffc107
```

You cannot explain economics in terms of particle physics, even though economic phenomena are ultimately made of particles. Each level requires its own explanatory framework.

## The Four Strands as Explanatory Frameworks

The Four Strands are chosen precisely because each provides the best explanation in its domain:

| Strand | Explains | Via |
|--------|----------|-----|
| Quantum (Everett) | Physical phenomena | Many-worlds interpretation |
| Epistemology (Popper) | Knowledge growth | Conjecture and refutation |
| Computation (Turing) | Information processing | Universal computation |
| Evolution (Dawkins) | Biological complexity | Replicator theory |

Together, they form a unified explanatory framework for all of reality.

## Summary: The Standards for Good Theory

```mermaid
flowchart TB
    Theory["A Good Theory"] --> H["Hard to Vary"]
    Theory --> E["Explanatory<br/>(Not Just Predictive)"]
    Theory --> T["Testable"]
    Theory --> U["Unifying<br/>(Connects Phenomena)"]
    Theory --> R["Realist<br/>(About What's Real)"]

    H --> Quality["High Explanatory<br/>Quality"]
    E --> Quality
    T --> Quality
    U --> Quality
    R --> Quality

    style Theory fill:#fff3e0,stroke:#ff9800,stroke-width:2px
    style Quality fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
    style H fill:#e3f2fd,stroke:#2196f3
    style E fill:#e3f2fd,stroke:#2196f3
    style T fill:#e3f2fd,stroke:#2196f3
    style U fill:#e3f2fd,stroke:#2196f3
    style R fill:#e3f2fd,stroke:#2196f3
```

## Connections

- **Previous**: [Understanding vs. Facts](/chapters/01-theory-of-everything/understanding-vs-facts/)
- **Next Chapter**: [Chapter 2: Shadows](/chapters/02-shadows/overview/) - Applying these standards to quantum mechanics
- **Related**: [Chapter 4: Criteria for Reality](/chapters/04-criteria-for-reality/overview/) - Deepening the realism discussion
- **Related**: [Chapter 3: Problem-solving](/chapters/03-problem-solving/overview/) - How good explanations are created
