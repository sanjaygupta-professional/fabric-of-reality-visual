---
title: "Chapter 3: Problem-solving"
description: Karl Popper's theory of knowledge and why science progresses through conjecture and refutation, not induction.
---

# Chapter 3: Problem-solving

This chapter develops the epistemological framework hinted at in Chapter 1. Drawing on Karl Popper's philosophy, Deutsch argues that **all knowledge grows through conjecture and refutation**—not through the accumulation of observations.

```mermaid
flowchart TB
    subgraph Traditional["Traditional View: Inductivism"]
        I1["Observe many instances"]
        I2["Generalize to theory"]
        I3["Verify with more observations"]
        I4["Theory is justified"]
    end

    subgraph Popper["Popper's View: Falsificationism"]
        P1["Start with a problem"]
        P2["Conjecture a solution"]
        P3["Criticize and test"]
        P4["Error elimination"]
        P5["New, better problems"]
    end

    Traditional -->|"Deutsch rejects"| X["Cannot justify knowledge"]
    Popper -->|"Deutsch endorses"| Y["Explains knowledge growth"]

    style I1 fill:#ffcdd2,stroke:#f44336
    style I4 fill:#ffcdd2,stroke:#f44336
    style X fill:#ffcdd2,stroke:#f44336
    style P1 fill:#fff3e0,stroke:#ff9800
    style P5 fill:#fff3e0,stroke:#ff9800
    style Y fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
```

## The Core Argument

Deutsch argues that:

1. **Induction is a myth**: We cannot derive theories from observations
2. **Knowledge is conjectural**: All theories are guesses, not conclusions
3. **Criticism is essential**: Progress comes from finding and correcting errors
4. **Problems drive science**: Good problems, not raw data, lead to discoveries

> "Science does not proceed by gradually accumulating facts and generalizing from them. It proceeds by problem-solving: by conjecturing explanations and then trying to refute them."

## Key Themes

### The Problem of Induction

The chapter begins with Hume's problem of induction—the logical impossibility of justifying inductive reasoning.

```mermaid
flowchart LR
    Past["Past observations<br/>(Sun rose every day)"]
    Future["Future prediction<br/>(Sun will rise tomorrow)"]

    Past -->|"Induction claims<br/>to justify"| Future

    Question["But what justifies<br/>this leap?"]

    Future -.-> Question
    Question -.-> Past
    Question -->|"Nothing can!"| Problem["Problem of Induction"]

    style Past fill:#e3f2fd,stroke:#2196f3
    style Future fill:#e3f2fd,stroke:#2196f3
    style Question fill:#fff3e0,stroke:#ff9800
    style Problem fill:#ffcdd2,stroke:#f44336,stroke-width:2px
```

### Conjecture and Refutation

Popper's solution: knowledge doesn't need justification—it needs **criticism**.

### The Scientific Method

Science is not about proving theories true. It's about proposing bold conjectures and rigorously trying to refute them.

## Section Contents

- [The Scientific Method](/chapters/03-problem-solving/scientific-method/) - Why science progresses through problems, not observations
- [Conjecture and Refutation](/chapters/03-problem-solving/conjecture-refutation/) - Popper's theory of knowledge growth

## The Problem-Solving Schema

```mermaid
flowchart TB
    P1["P1: Initial Problem"] --> TT["TT: Tentative Theory<br/>(Conjecture)"]
    TT --> EE["EE: Error Elimination<br/>(Criticism & Testing)"]
    EE --> P2["P2: New Problems"]
    P2 --> TT2["TT2: New Theory"]
    TT2 --> EE2["EE2: More Criticism"]
    EE2 --> P3["P3: Better Problems<br/>(Progress!)"]

    style P1 fill:#fff3e0,stroke:#ff9800
    style TT fill:#e3f2fd,stroke:#2196f3
    style EE fill:#ffcdd2,stroke:#f44336
    style P2 fill:#fff3e0,stroke:#ff9800
    style P3 fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
```

This schema—Problem → Tentative Theory → Error Elimination → New Problem—is the engine of all knowledge growth.

## Why This Matters

Understanding Popper's epistemology is crucial for the Fabric of Reality because:

| Application | Relevance |
|-------------|-----------|
| Evaluating theories | Knowing what makes an explanation good (Chapter 1) |
| Quantum physics | Understanding why we should take the multiverse seriously (Chapter 2) |
| Criteria for reality | Knowing how to evaluate competing claims (Chapter 4) |
| All four strands | Epistemology is one of the four fundamental strands |

## The Connection to the Four Strands

```mermaid
flowchart TB
    Epistemology["Epistemology (Popper)"]

    Epistemology --> Q["How we know<br/>quantum physics is true"]
    Epistemology --> C["How computation<br/>relates to knowledge"]
    Epistemology --> E["How evolutionary<br/>processes create knowledge"]

    Q --> QP["Quantum Physics"]
    C --> Comp["Computation"]
    E --> Evol["Evolution"]

    style Epistemology fill:#fff3e0,stroke:#ff9800,stroke-width:2px
    style QP fill:#e3f2fd,stroke:#2196f3
    style Comp fill:#e8f5e9,stroke:#4caf50
    style Evol fill:#f3e5f5,stroke:#9c27b0
```

Epistemology—the study of knowledge—is central because it tells us:
- What counts as a good explanation
- Why we should believe our best theories
- How knowledge can grow without certain foundations

## Connections to Other Chapters

- **Chapter 1** - Where the standards for good explanation were introduced
- **Chapter 4** - Applies these ideas to the question of what is "real"
- **Chapter 7** - Further develops the problem of justification
- **Chapter 8** - Shows how biological evolution creates knowledge

## Key Terms

**Induction**: The (failed) attempt to derive general theories from particular observations.

**Conjecture**: A proposed explanation or theory, made without claim to certainty.

**Refutation**: The demonstration that a theory is false, through criticism or experiment.

**Error Elimination**: The process of identifying and removing errors from our conjectures.

**Falsifiability**: The property of a theory that makes it possible to specify observations that would refute it.
