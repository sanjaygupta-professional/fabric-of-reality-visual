---
title: Explanation
description: Understanding what makes a good explanation and the hard-to-vary principle that distinguishes deep knowledge from superficial fitting.
---

# Explanation

**Explanation** is at the heart of Deutsch's epistemology. While most philosophy of science focuses on prediction, Deutsch argues that explanation is more fundamental. A theory that merely predicts is not as good as one that explains—and the key feature of good explanations is that they are **hard to vary**.

> "The fundamental purpose of science is not prediction but explanation."

## Definition and Core Idea

An **explanation** is an account of what is really happening in the world that makes sense of what we observe. It answers not just "what?" but "why?" A good explanation has specific characteristics that distinguish it from ad hoc theories or mere curve-fitting.

The crucial feature is: **good explanations are hard to vary while still accounting for what they purport to explain.**

```mermaid
flowchart TB
    subgraph Good["Good Explanation"]
        G1["Hard to vary"] --> G2["All details<br/>serve a purpose"]
        G2 --> G3["Changes would<br/>break explanation"]
        G3 --> G4["Has explanatory<br/>REACH"]
    end

    subgraph Bad["Bad Explanation"]
        B1["Easy to vary"] --> B2["Arbitrary details<br/>can be changed"]
        B2 --> B3["Ad hoc<br/>adjustments"]
        B3 --> B4["Limited or<br/>no reach"]
    end

    style G1 fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
    style G2 fill:#e8f5e9,stroke:#4caf50
    style G3 fill:#e8f5e9,stroke:#4caf50
    style G4 fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
    style B1 fill:#ffcdd2,stroke:#f44336,stroke-width:2px
    style B2 fill:#ffcdd2,stroke:#f44336
    style B3 fill:#ffcdd2,stroke:#f44336
    style B4 fill:#ffcdd2,stroke:#f44336,stroke-width:2px
```

## The Hard-to-Vary Principle

Deutsch's central criterion for good explanation is that it should be **hard to vary**. Here's what this means:

Consider two "explanations" for why seasons occur:

**Bad explanation (easy to vary):** "The goddess Persephone spends part of the year in the underworld, and her mother Demeter grieves, causing winter."

This explanation can be varied in countless ways: Why six months? Why not four? Why does Demeter's grief cause cold rather than heat? The details are arbitrary and can be adjusted to fit any pattern.

**Good explanation (hard to vary):** "Earth's axis is tilted relative to its orbit, so different hemispheres receive more direct sunlight at different times."

Every detail matters: the tilt angle determines the severity of seasons, the orbital period determines the year length, and the geometry explains why seasons are reversed in opposite hemispheres. Change any detail and the explanation fails.

```mermaid
flowchart LR
    subgraph Myth["Mythological Explanation"]
        P["Persephone<br/>in underworld"]
        D["Demeter<br/>grieves"]
        W["Winter<br/>arrives"]

        P -->|"Why 6 months?"| D
        D -->|"Why cold?"| W
    end

    subgraph Science["Scientific Explanation"]
        T["Axial tilt<br/>(23.5 degrees)"]
        S["Sunlight<br/>angle varies"]
        Se["Seasons<br/>(predictable)"]

        T -->|"Necessary"| S
        S -->|"Necessary"| Se
    end

    Myth -.->|"Easy to vary<br/>(arbitrary)"| Bad["Bad"]
    Science -.->|"Hard to vary<br/>(necessary)"| Good["Good"]

    style P fill:#ffcdd2,stroke:#f44336
    style D fill:#ffcdd2,stroke:#f44336
    style W fill:#ffcdd2,stroke:#f44336
    style Bad fill:#ffcdd2,stroke:#f44336,stroke-width:2px
    style T fill:#e8f5e9,stroke:#4caf50
    style S fill:#e8f5e9,stroke:#4caf50
    style Se fill:#e8f5e9,stroke:#4caf50
    style Good fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
```

## Explanatory Reach

Good explanations have **reach**—they explain more than they were designed to explain. Newton's laws were developed to explain planetary motion, but they also explained:

- Why objects fall on Earth
- How tides work
- The motion of comets
- The behavior of pendulums
- Countless other phenomena

This reach is not accidental. Because good explanations capture something true about reality, they naturally extend beyond their original domain.

```mermaid
flowchart TB
    N["Newton's Laws"]

    O["Original Problem:<br/>Planetary Motion"]
    N --> O

    R1["Falling Objects"]
    R2["Tides"]
    R3["Comets"]
    R4["Pendulums"]
    R5["Spacecraft Trajectories"]

    N -->|"Reach"| R1
    N -->|"Reach"| R2
    N -->|"Reach"| R3
    N -->|"Reach"| R4
    N -->|"Reach"| R5

    style N fill:#fff3e0,stroke:#ff9800,stroke-width:3px
    style O fill:#fff3e0,stroke:#ff9800
    style R1 fill:#e3f2fd,stroke:#2196f3
    style R2 fill:#e3f2fd,stroke:#2196f3
    style R3 fill:#e3f2fd,stroke:#2196f3
    style R4 fill:#e3f2fd,stroke:#2196f3
    style R5 fill:#e3f2fd,stroke:#2196f3
```

## Explanation vs. Prediction

Deutsch emphasizes that explanation is more fundamental than prediction:

| Prediction | Explanation |
|------------|-------------|
| Tells you what will happen | Tells you why it happens |
| Can be achieved by curve-fitting | Requires understanding |
| May have no reach | Has inherent reach |
| Oracle-like (just gives answers) | Illuminates mechanisms |

> "To predict is not necessarily to understand, but to understand is necessarily to be able to predict."

A theory that only predicts, without explaining, is scientifically unsatisfying and likely wrong. It will fail when circumstances change because it captures no real truth about the world.

## Where the Concept Appears

The concept of good explanation appears throughout the book:

| Chapter | Focus |
|---------|-------|
| [Chapter 1: Theory of Everything](/chapters/01-theory-of-everything/overview/) | Explanation as the goal of science |
| [Chapter 3: Problem-solving](/chapters/03-problem-solving/overview/) | How explanations solve problems |
| [Chapter 4: Criteria for Reality](/chapters/04-criteria-for-reality/overview/) | Explanation determines what we accept as real |
| [Chapter 7: Justification](/chapters/07-justification/overview/) | Why justification fails but explanation succeeds |
| [Chapter 10: Mathematics](/chapters/10-nature-of-mathematics/overview/) | Mathematical explanation |

## Relationship to the Four Strands

```mermaid
flowchart TB
    Ex["EXPLANATION<br/>(Hard-to-vary)"]

    Q["Quantum Physics<br/>Multiverse is the best<br/>EXPLANATION of interference"]
    E["Epistemology<br/>Explanation is the<br/>goal of knowledge"]
    C["Computation<br/>Explanations are<br/>computational models"]
    V["Evolution<br/>Adaptations are<br/>explanations of survival"]

    Ex -->|"Why accept<br/>multiverse"| Q
    Ex -->|"The criterion<br/>of good knowledge"| E
    Ex -->|"Models that<br/>explain"| C
    Ex -->|"Knowledge in<br/>genes"| V

    style Ex fill:#fff3e0,stroke:#ff9800,stroke-width:3px
    style Q fill:#e3f2fd,stroke:#2196f3,stroke-width:2px
    style E fill:#fff3e0,stroke:#ff9800,stroke-width:2px
    style C fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
    style V fill:#f3e5f5,stroke:#9c27b0,stroke-width:2px
```

- **Quantum Physics**: The multiverse interpretation is the best explanation of quantum phenomena—it is hard to vary and has enormous reach
- **Epistemology**: Good explanation is the criterion for good knowledge; Popper's falsificationism is really about seeking hard-to-vary explanations
- **Computation**: Explanations are computational models that simulate what they explain
- **Evolution**: Biological adaptations are explanations of how organisms survive, encoded in genes

## Common Misconceptions

**Misconception 1: "All testable predictions are equally good."**

Reality: A theory that predicts accurately but doesn't explain is inferior to one that explains. Ptolemaic astronomy made accurate predictions, but heliocentric astronomy explained the same phenomena with far greater simplicity.

**Misconception 2: "Simplicity is the key criterion."**

Reality: Simplicity (Occam's razor) is a consequence, not the criterion. Good explanations happen to be simple because arbitrary complexity is easy to vary. But "hard to vary" is more fundamental.

**Misconception 3: "Explanations are just convenient stories."**

Reality: Good explanations are not arbitrary narratives—they have reach and resist variation. This suggests they capture real features of the world.

**Misconception 4: "More data leads to better explanations."**

Reality: Data constrains but does not generate explanations. Creative conjectures generate explanations; data tests them. You cannot derive good explanations from data alone.

## The Role of Explanation in Progress

Progress in science happens not just by accumulating data but by developing better explanations. Each good explanation:

1. Solves existing problems
2. Opens up new problems (because of its reach)
3. Connects to other domains of knowledge
4. Enables new technologies and applications

```mermaid
flowchart LR
    E1["Good Explanation"] --> P1["Solves<br/>Problems"]
    P1 --> NP["Opens New<br/>Problems"]
    NP --> E2["Better<br/>Explanation"]
    E2 --> P2["Solves More<br/>Problems"]
    P2 --> Growth["Unbounded<br/>Knowledge Growth"]

    style E1 fill:#fff3e0,stroke:#ff9800,stroke-width:2px
    style P1 fill:#e8f5e9,stroke:#4caf50
    style NP fill:#e3f2fd,stroke:#2196f3
    style E2 fill:#fff3e0,stroke:#ff9800,stroke-width:2px
    style P2 fill:#e8f5e9,stroke:#4caf50
    style Growth fill:#fff9c4,stroke:#ffc107,stroke-width:2px
```

## Key Insight

> The hard-to-vary criterion distinguishes genuine knowledge from superficial pattern-matching. A theory that is hard to vary while accounting for what it explains is likely capturing something true about reality—and that truth will give it reach into domains beyond its original purpose.

Understanding what makes a good explanation transforms how we evaluate theories. It tells us why we should accept the multiverse, why evolution is true, and why some theories have unlimited potential while others are dead ends.

**Continue exploring:**
- [Epistemology: The Growth of Knowledge](/concepts/epistemology/)
- [The Multiverse: Best Explanation of Quantum Phenomena](/concepts/multiverse/)
- [The Four Strands: Unified Synthesis](/concepts/four-strands/)
