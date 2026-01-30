---
title: Conjecture and Refutation
description: Popper's theory of knowledge growth through bold conjectures and rigorous criticism.
---

# Conjecture and Refutation

At the heart of Popper's epistemology—and Deutsch's theory of knowledge—is the idea that knowledge grows through **conjecture and refutation**. This is not just how science works, but how all knowledge works.

## The Popperian Schema

```mermaid
flowchart TB
    P1["P1<br/>Initial Problem"] --> TT["TT<br/>Tentative Theory<br/>(Conjecture)"]
    TT --> EE["EE<br/>Error Elimination<br/>(Criticism & Testing)"]
    EE --> P2["P2<br/>New Problem<br/>(Deeper Understanding)"]

    P2 -.-> TT2["TT'<br/>New Tentative Theory"]
    TT2 -.-> EE2["EE'<br/>New Error Elimination"]
    EE2 -.-> P3["P3<br/>Even Better Problems"]

    style P1 fill:#fff3e0,stroke:#ff9800,stroke-width:2px
    style TT fill:#e3f2fd,stroke:#2196f3
    style EE fill:#ffcdd2,stroke:#f44336
    style P2 fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
```

> "The growth of knowledge consists in tentatively proposing solutions to problems, and then subjecting them to the most rigorous criticism we can devise."

## The Three Stages

### Stage 1: The Problem (P1)

Knowledge always begins with a **problem**—something we don't understand, an anomaly, a question.

```mermaid
flowchart LR
    subgraph Sources["Sources of Problems"]
        S1["Practical difficulty"]
        S2["Theoretical contradiction"]
        S3["Failed prediction"]
        S4["Curiosity"]
    end

    Sources --> Problem["PROBLEM"]

    style Problem fill:#fff3e0,stroke:#ff9800,stroke-width:2px
```

**Key insight**: We never start from nothing. Every problem arises in the context of existing knowledge and expectations.

### Stage 2: The Tentative Theory (TT)

In response to the problem, we **conjecture** a solution—a theory that, if true, would solve the problem.

```mermaid
flowchart TB
    Problem["Problem"] --> Conjecture["Conjecture"]

    subgraph Features["Features of Good Conjectures"]
        F1["Bold - goes beyond the evidence"]
        F2["Explanatory - says why, not just what"]
        F3["Testable - could be shown wrong"]
        F4["Simple - not unnecessarily complex"]
    end

    Conjecture --> Features

    style Problem fill:#fff3e0,stroke:#ff9800
    style Conjecture fill:#e3f2fd,stroke:#2196f3
    style F1 fill:#e8f5e9,stroke:#4caf50
    style F3 fill:#e8f5e9,stroke:#4caf50
```

**Key insight**: Conjectures are not derived from evidence. They are **creative inventions**.

### Stage 3: Error Elimination (EE)

Once we have a conjecture, we try to **refute it** through criticism and testing.

```mermaid
flowchart TB
    Theory["Tentative Theory"] --> Criticism

    subgraph Criticism["Types of Criticism"]
        C1["Logical criticism<br/>(Is it consistent?)"]
        C2["Comparison with other theories<br/>(Does it fit with what we know?)"]
        C3["Experimental testing<br/>(Does it match observations?)"]
        C4["Checking explanatory power<br/>(Is it hard to vary?)"]
    end

    Criticism --> Outcomes

    subgraph Outcomes["Possible Outcomes"]
        O1["REFUTED<br/>(Find new conjecture)"]
        O2["CORROBORATED<br/>(Provisionally accepted)"]
    end

    style Theory fill:#e3f2fd,stroke:#2196f3
    style O1 fill:#ffcdd2,stroke:#f44336
    style O2 fill:#e8f5e9,stroke:#4caf50
```

**Key insight**: Corroboration is not proof. A theory is never certain, only provisionally accepted.

## Why Conjecture Before Observation?

This seems backwards: shouldn't we observe first, then theorize? Popper argues no:

```mermaid
flowchart TB
    subgraph Naive["Naive Empiricism"]
        N1["Observe 'without prejudice'"]
        N2["Patterns 'emerge'"]
        N3["Theory 'follows'"]
    end

    subgraph Reality["Reality"]
        R1["Observation requires selection"]
        R2["Selection requires criteria"]
        R3["Criteria require prior theory"]
    end

    Naive -->|"But..."| Reality

    Reality --> Conclusion["Conjecture must<br/>come first"]

    style N1 fill:#ffcdd2,stroke:#f44336
    style N2 fill:#ffcdd2,stroke:#f44336
    style N3 fill:#ffcdd2,stroke:#f44336
    style Conclusion fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
```

> "Observation is always selective. It needs a chosen object, a definite task, an interest, a point of view, a problem."

## The Role of Bold Conjectures

Not all conjectures are equal. **Bold conjectures** are better than cautious ones:

| Cautious Conjecture | Bold Conjecture |
|--------------------|-----------------|
| Close to existing knowledge | Goes significantly beyond |
| Hard to refute | Easy to refute |
| Low explanatory content | High explanatory content |
| Low risk, low reward | High risk, high reward |

```mermaid
flowchart LR
    subgraph Cautious["Cautious Conjecture"]
        C1["'Some swans might<br/>be non-white'"]
    end

    subgraph Bold["Bold Conjecture"]
        B1["'All swans evolved from<br/>a common ancestor with<br/>specific genetic traits'"]
    end

    Cautious -->|"Less valuable<br/>(harder to test)"| Value1["Low"]
    Bold -->|"More valuable<br/>(easier to test)"| Value2["High"]

    style C1 fill:#f5f5f5,stroke:#9e9e9e
    style B1 fill:#e3f2fd,stroke:#2196f3
    style Value1 fill:#ffcdd2,stroke:#f44336
    style Value2 fill:#e8f5e9,stroke:#4caf50
```

## Error Elimination Is Progress

When a conjecture is **refuted**, this is not failure—it is progress:

```mermaid
flowchart TB
    Conjecture["Conjecture"] --> Test["Severe Test"]

    Test -->|"Refuted"| Learn["We learn something:<br/>The theory is wrong"]
    Test -->|"Survives"| Learn2["We learn something:<br/>The theory passes this test"]

    Learn --> Progress1["PROGRESS<br/>(Error eliminated)"]
    Learn2 --> Progress2["PROGRESS<br/>(Corroboration)"]

    style Learn fill:#e8f5e9,stroke:#4caf50
    style Learn2 fill:#e8f5e9,stroke:#4caf50
    style Progress1 fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
    style Progress2 fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
```

> "Our knowledge can grow, and that it can grow is the most important fact about our existence and about the world."

## Applying This to the Multiverse

How does conjecture and refutation apply to the multiverse (Chapter 2)?

```mermaid
flowchart TB
    P["Problem: Why do single<br/>photons create interference?"]

    C["Conjecture: Shadow photons<br/>from parallel universes"]

    E["Error Elimination:"]

    subgraph Tests["Attempted Refutations"]
        T1["Does it contradict<br/>quantum mechanics? NO"]
        T2["Does it make false<br/>predictions? NO"]
        T3["Is it hard to vary<br/>while explaining? YES"]
        T4["Is there a better<br/>explanation? NO"]
    end

    P --> C --> E --> Tests

    Tests --> Result["CORROBORATED<br/>The multiverse is the<br/>best current explanation"]

    style P fill:#fff3e0,stroke:#ff9800
    style C fill:#e3f2fd,stroke:#2196f3
    style Result fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
```

## The Connection to Evolution

Conjecture and refutation is structurally similar to natural selection:

| Biological Evolution | Knowledge Evolution |
|---------------------|---------------------|
| Random mutations | Creative conjectures |
| Selection pressure | Criticism and testing |
| Survival of the fittest | Survival of best theories |
| New variations | New problems and conjectures |

```mermaid
flowchart LR
    subgraph Biology["Biological Evolution"]
        B1["Variation"] --> B2["Selection"] --> B3["Reproduction"]
    end

    subgraph Knowledge["Knowledge Growth"]
        K1["Conjecture"] --> K2["Criticism"] --> K3["Corroboration"]
    end

    Biology -.->|"Same structure"| Knowledge

    style B1 fill:#f3e5f5,stroke:#9c27b0
    style B2 fill:#f3e5f5,stroke:#9c27b0
    style B3 fill:#f3e5f5,stroke:#9c27b0
    style K1 fill:#fff3e0,stroke:#ff9800
    style K2 fill:#fff3e0,stroke:#ff9800
    style K3 fill:#fff3e0,stroke:#ff9800
```

This connection between epistemology and evolution is one of Deutsch's four strands, explored further in Chapter 8.

## Summary: Knowledge Without Certainty

The Popperian revolution in epistemology shows that:

1. **Knowledge doesn't require foundations** - We don't need certain starting points
2. **Knowledge doesn't require justification** - We can have good theories without proving them
3. **Knowledge grows through criticism** - Error elimination is the engine of progress
4. **Knowledge is always provisional** - Our best theories may be superseded

```mermaid
flowchart TB
    subgraph Old["Traditional Epistemology"]
        O1["Seeks certainty"]
        O2["Demands justification"]
        O3["Fears error"]
    end

    subgraph New["Popperian Epistemology"]
        N1["Embraces fallibility"]
        N2["Seeks criticism"]
        N3["Learns from error"]
    end

    Old -->|"Replace with"| New

    style O1 fill:#ffcdd2,stroke:#f44336
    style O2 fill:#ffcdd2,stroke:#f44336
    style O3 fill:#ffcdd2,stroke:#f44336
    style N1 fill:#e8f5e9,stroke:#4caf50
    style N2 fill:#e8f5e9,stroke:#4caf50
    style N3 fill:#e8f5e9,stroke:#4caf50
```

## Connections

- **Previous**: [The Scientific Method](/chapters/03-problem-solving/scientific-method/)
- **Next Chapter**: [Chapter 4: Criteria for Reality](/chapters/04-criteria-for-reality/overview/)
- **Related**: [Chapter 8: Significance of Life](/chapters/08-significance-of-life/overview/) - Evolution as knowledge creation
- **Related**: [The Four Strands](/introduction/four-strands/) - Epistemology as one of the four strands
