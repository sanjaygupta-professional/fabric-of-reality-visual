---
title: Time
description: Understanding time through quantum mechanics - the block universe, causality in the multiverse, and why time seems to flow.
---

# Time

**Time** is one of the most puzzling aspects of reality, and Deutsch offers a radical reconception based on quantum mechanics and the multiverse. Rather than a flowing river carrying us from past to future, time is better understood as a dimension of a static structure—the multiverse—where the appearance of "flow" emerges from the nature of information and causality.

> "Time does not flow. What we experience as the flow of time is the effect of our own existence as sequences of selves across the multiverse."

## Definition and Core Idea

To understand time in Deutsch's framework, we must first understand the **block universe** concept from relativity, then see how quantum mechanics transforms it into something richer.

### The Block Universe

Einstein's relativity showed that time is a dimension, similar to space. The past, present, and future all exist—they are different "locations" in spacetime, much as New York and London are different locations in space. From this perspective, the universe is a four-dimensional block where all times exist simultaneously.

```mermaid
flowchart TB
    subgraph Block["Block Universe (Classical)"]
        direction TB
        Past["PAST<br/>(Events that happened)"]
        Present["PRESENT<br/>(This moment)"]
        Future["FUTURE<br/>(Events that will happen)"]

        Past --> Present
        Present --> Future
    end

    Observer["Observer<br/>experiences 'now'<br/>as moving through block"]

    Block --> Observer

    Note["All moments exist<br/>equally in spacetime"]

    style Past fill:#e3f2fd,stroke:#2196f3
    style Present fill:#fff9c4,stroke:#ffc107,stroke-width:2px
    style Future fill:#f3e5f5,stroke:#9c27b0
    style Observer fill:#fff3e0,stroke:#ff9800,stroke-width:2px
    style Note fill:#f5f5f5,stroke:#9e9e9e
```

### The Quantum Multiverse and Time

Quantum mechanics complicates this picture. In the multiverse, the block universe is not a single four-dimensional structure but a **vast ensemble of interconnected branches**. At each moment, the universe branches according to quantum events, creating a tree-like structure.

```mermaid
flowchart TB
    T0["Time = 0<br/>(Initial state)"]

    T1A["Time = 1<br/>Branch A"]
    T1B["Time = 1<br/>Branch B"]

    T2A1["Time = 2<br/>Branch A1"]
    T2A2["Time = 2<br/>Branch A2"]
    T2B1["Time = 2<br/>Branch B1"]
    T2B2["Time = 2<br/>Branch B2"]

    T0 --> T1A
    T0 --> T1B
    T1A --> T2A1
    T1A --> T2A2
    T1B --> T2B1
    T1B --> T2B2

    style T0 fill:#fff9c4,stroke:#ffc107,stroke-width:2px
    style T1A fill:#e3f2fd,stroke:#2196f3
    style T1B fill:#e3f2fd,stroke:#2196f3
    style T2A1 fill:#f3e5f5,stroke:#9c27b0
    style T2A2 fill:#f3e5f5,stroke:#9c27b0
    style T2B1 fill:#f3e5f5,stroke:#9c27b0
    style T2B2 fill:#f3e5f5,stroke:#9c27b0
```

## Why Time Seems to Flow

If all moments exist equally, why do we experience time as flowing? Deutsch's answer involves the structure of knowledge and memory across the multiverse.

At each moment, you have memories of the past but not of the future. Your "present self" is a snapshot that contains information about earlier snapshots but cannot contain information about later ones. This asymmetry—rooted in the laws of physics (specifically, the second law of thermodynamics)—creates the experience of flow.

> "The self that experiences 'now' contains records of past selves, creating the subjective sense of having traveled from past to present."

```mermaid
flowchart LR
    subgraph Chain["Chain of Selves"]
        S1["Self at T1<br/>(No memories)"]
        S2["Self at T2<br/>(Memory of T1)"]
        S3["Self at T3<br/>(Memory of T1, T2)"]
        S4["Self at T4<br/>(Memory of T1, T2, T3)"]
    end

    S1 -->|"Information<br/>flows forward"| S2
    S2 -->|"Information<br/>flows forward"| S3
    S3 -->|"Information<br/>flows forward"| S4

    Experience["Experience of<br/>'time flowing'"]

    S4 --> Experience

    style S1 fill:#e3f2fd,stroke:#2196f3
    style S2 fill:#e3f2fd,stroke:#2196f3
    style S3 fill:#e3f2fd,stroke:#2196f3
    style S4 fill:#fff9c4,stroke:#ffc107,stroke-width:2px
    style Experience fill:#fff3e0,stroke:#ff9800,stroke-width:2px
```

## Causality in the Multiverse

Causality—the relationship between cause and effect—takes on new meaning in the multiverse. Causes and effects exist across branches:

- A cause in one branch can have effects in many branches
- Effects can be traced back to causes, even across branch boundaries
- The laws of physics ensure that information cannot flow backward in time (no backward causation within branches)

```mermaid
flowchart TB
    Cause["CAUSE<br/>(Quantum Event)"]

    E1["Effect in<br/>Branch 1"]
    E2["Effect in<br/>Branch 2"]
    E3["Effect in<br/>Branch 3"]

    Cause --> E1
    Cause --> E2
    Cause --> E3

    subgraph Multiverse["Causal Structure"]
        E1
        E2
        E3
    end

    Note["One cause,<br/>multiple effects<br/>in different branches"]

    style Cause fill:#fff9c4,stroke:#ffc107,stroke-width:2px
    style E1 fill:#e3f2fd,stroke:#2196f3
    style E2 fill:#e3f2fd,stroke:#2196f3
    style E3 fill:#e3f2fd,stroke:#2196f3
    style Note fill:#f5f5f5,stroke:#9e9e9e
```

## Time Travel

Deutsch made significant contributions to the physics of time travel. In the multiverse framework, time travel does not create paradoxes because:

1. A time traveler going to the "past" actually travels to a *different branch* of the multiverse
2. They can interact with that branch without affecting their own past
3. The paradoxes of single-universe time travel dissolve

```mermaid
flowchart TB
    subgraph Original["Original Timeline"]
        O1["Past"]
        O2["Present<br/>(Time machine)"]
        O3["Future"]

        O1 --> O2
        O2 --> O3
    end

    subgraph New["Destination Timeline"]
        N1["Past<br/>(Traveler arrives)"]
        N2["Modified<br/>Present"]
        N3["Different<br/>Future"]

        N1 --> N2
        N2 --> N3
    end

    O2 -->|"Travel to<br/>different branch"| N1

    style O2 fill:#fff9c4,stroke:#ffc107,stroke-width:2px
    style N1 fill:#e3f2fd,stroke:#2196f3,stroke-width:2px
    style O1 fill:#f5f5f5,stroke:#9e9e9e
    style O3 fill:#f5f5f5,stroke:#9e9e9e
    style N2 fill:#f3e5f5,stroke:#9c27b0
    style N3 fill:#f3e5f5,stroke:#9c27b0
```

## Where the Concept Appears

Time is discussed in several chapters:

| Chapter | Focus |
|---------|-------|
| [Chapter 11: Time](/chapters/11-time/overview/) | Main exploration of quantum time |
| [Chapter 12: Time Travel](/chapters/12-time-travel/overview/) | Time travel and paradoxes |
| [Chapter 2: Shadows](/chapters/02-shadows/overview/) | Interference and temporal relations |
| [Chapter 14: Ends of Universe](/chapters/14-ends-of-universe/overview/) | Time and the future |

## Relationship to the Four Strands

```mermaid
flowchart TB
    T["TIME<br/>(Quantum Time)"]

    Q["Quantum Physics<br/>Time branches in<br/>the multiverse"]
    E["Epistemology<br/>Knowledge accumulates<br/>forward in time"]
    C["Computation<br/>Computation is<br/>time-ordered"]
    V["Evolution<br/>Evolution is<br/>historical process"]

    T <-->|"Branching<br/>structure"| Q
    T -->|"Memory<br/>asymmetry"| E
    T -->|"Sequential<br/>operations"| C
    T -->|"Descent with<br/>modification"| V

    style T fill:#e3f2fd,stroke:#2196f3,stroke-width:3px
    style Q fill:#e3f2fd,stroke:#2196f3,stroke-width:2px
    style E fill:#fff3e0,stroke:#ff9800,stroke-width:2px
    style C fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
    style V fill:#f3e5f5,stroke:#9c27b0,stroke-width:2px
```

- **Quantum Physics**: Time is inextricably linked to the multiverse structure—branching happens "in time"
- **Epistemology**: Knowledge grows forward in time; we can know the past but not the future
- **Computation**: Computations unfold in time; the sequence of steps matters
- **Evolution**: Evolution is a temporal process—descent with modification requires time

## Common Misconceptions

**Misconception 1: "Time flows from past to future."**

Reality: Time doesn't flow. All moments exist in the block/multiverse. The appearance of flow comes from the structure of memory and information.

**Misconception 2: "The present is special—it's what exists 'now.'"**

Reality: Every moment is equally "now" to observers at that moment. There is no objectively privileged present.

**Misconception 3: "Time travel creates paradoxes."**

Reality: In the multiverse, time travel creates no paradoxes. Travelers go to different branches, not their own past.

**Misconception 4: "The future is undetermined while the past is fixed."**

Reality: Both past and future exist in the block/multiverse. What differs is our *knowledge*—we have records of the past but not predictions of the future.

**Misconception 5: "Quantum mechanics makes time random."**

Reality: The multiverse is deterministic. What appears as quantum randomness is the branching structure—all outcomes occur, but in different branches.

## Key Insight

> Time is not a flowing river but a dimension of a vast structure—the multiverse. Our experience of time's passage is the effect of being sequences of selves, each containing memories of earlier selves. Understanding this transforms puzzles about time into questions about information, causality, and the structure of the multiverse.

This reconception of time is one of the most challenging aspects of Deutsch's worldview, but also one of the most illuminating. It shows how quantum mechanics, properly understood, resolves ancient puzzles about the nature of time.

**Continue exploring:**
- [The Multiverse: The Structure of Reality](/concepts/multiverse/)
- [Time Travel: No Paradoxes](/chapters/12-time-travel/overview/)
- [The Four Strands: Unified Synthesis](/concepts/four-strands/)
