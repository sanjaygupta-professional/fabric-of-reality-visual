---
title: The Scientific Method
description: Why science progresses through problems and conjectures, not through the accumulation of observations.
---

# The Scientific Method

What is the scientific method? The standard textbook answer—observe, hypothesize, test, confirm—is, according to Deutsch and Popper, **fundamentally wrong**.

## The Myth of Induction

The textbook version of the scientific method looks like this:

```mermaid
flowchart TB
    subgraph Textbook["Textbook 'Scientific Method'"]
        O1["1. Make observations"]
        O2["2. Form hypothesis<br/>(generalize from observations)"]
        O3["3. Test hypothesis"]
        O4["4. Confirm or reject"]
        O5["5. If confirmed, theory<br/>is established"]
    end

    O1 --> O2 --> O3 --> O4 --> O5

    style O1 fill:#f5f5f5,stroke:#9e9e9e
    style O2 fill:#ffcdd2,stroke:#f44336
    style O5 fill:#ffcdd2,stroke:#f44336
```

The problem is step 2: **you cannot derive theories from observations**.

### Why Induction Fails

```mermaid
flowchart TB
    subgraph Problem["The Logical Problem"]
        L1["No matter how many<br/>white swans observed..."]
        L2["...cannot prove<br/>'All swans are white'"]
        L3["One black swan<br/>refutes it"]
    end

    subgraph Deeper["The Deeper Problem"]
        D1["Observations are<br/>always finite"]
        D2["Theories make claims<br/>about all cases"]
        D3["Gap cannot be<br/>bridged by logic"]
    end

    L1 --> L2 --> L3
    L3 --> Deeper

    style L1 fill:#fff3e0,stroke:#ff9800
    style L3 fill:#ffcdd2,stroke:#f44336
    style D3 fill:#ffcdd2,stroke:#f44336,stroke-width:2px
```

> "No finite number of observations, however large, can logically justify a universal statement."

### The Hidden Assumptions

Every "induction" secretly relies on prior theories:

| Apparent Induction | Hidden Theory |
|-------------------|---------------|
| "I observe the sun rising" | Assumptions about what counts as "the sun," "rising," "day" |
| "I notice a pattern" | Background theory determines what counts as a "pattern" |
| "I generalize" | Prior framework determines which generalizations to consider |

```mermaid
flowchart LR
    subgraph Surface["What It Looks Like"]
        S1["Raw observation"]
        S2["Pattern noticed"]
        S3["Theory induced"]
    end

    subgraph Reality["What's Actually Happening"]
        R1["Theory-laden observation"]
        R2["Pattern selected by<br/>prior expectations"]
        R3["Theory conjectured,<br/>not induced"]
    end

    Surface -->|"Actually is"| Reality

    style S1 fill:#f5f5f5,stroke:#9e9e9e
    style R1 fill:#fff3e0,stroke:#ff9800
    style R3 fill:#e8f5e9,stroke:#4caf50
```

## The Real Scientific Method

Science actually works like this:

```mermaid
flowchart TB
    P["Problem<br/>(Something we don't understand)"]
    C["Conjecture<br/>(Bold, creative guess)"]
    T["Testing<br/>(Rigorous criticism)"]

    P --> C
    C --> T

    T -->|"Survives"| B["Corroborated<br/>(Not proven!)"]
    T -->|"Fails"| E["Eliminated<br/>(Progress made)"]

    B --> NP["New Problems"]
    E --> NC["New Conjectures"]
    NP --> C2["More Conjectures"]
    NC --> T

    style P fill:#fff3e0,stroke:#ff9800
    style C fill:#e3f2fd,stroke:#2196f3
    style T fill:#ffcdd2,stroke:#f44336
    style B fill:#e8f5e9,stroke:#4caf50
    style E fill:#e8f5e9,stroke:#4caf50
```

### Key Features

#### 1. Problems Come First

Science begins not with observations but with **problems**—things we want to explain or understand.

> "We never start from scratch. We always start with problems."

#### 2. Conjectures Are Creative

Theories are not "read off" from data. They are creative inventions, proposed to solve problems.

```mermaid
flowchart LR
    Data["Data"] -.->|"Does NOT<br/>determine"| Theory["Theory"]

    Creativity["Creative<br/>Imagination"] -->|"Creates"| Theory

    Problem["Problem"] -->|"Motivates"| Creativity

    style Data fill:#f5f5f5,stroke:#9e9e9e
    style Creativity fill:#e3f2fd,stroke:#2196f3
    style Problem fill:#fff3e0,stroke:#ff9800
    style Theory fill:#e8f5e9,stroke:#4caf50
```

#### 3. Testing Is Attempted Refutation

The goal of testing is not to confirm but to **refute**. We try as hard as possible to show the theory is wrong.

#### 4. Failure Is Progress

When a theory fails a test, that's not failure—it's progress. We've eliminated an error.

## Examples from Science History

### Newton's Theory of Gravity

```mermaid
flowchart TB
    subgraph NotHow["NOT How It Happened"]
        N1["Newton saw apple fall"]
        N2["Generalized to universal gravity"]
    end

    subgraph How["How It Actually Happened"]
        H1["Problem: Why do planets<br/>follow Kepler's laws?"]
        H2["Conjecture: Universal<br/>inverse-square gravity"]
        H3["Testing: Does it predict<br/>planetary motion?"]
        H4["Corroboration: Yes,<br/>with stunning accuracy"]
    end

    NotHow -->|"Myth"| X["Wrong"]
    How -->|"Reality"| Y["Right"]

    style N1 fill:#ffcdd2,stroke:#f44336
    style N2 fill:#ffcdd2,stroke:#f44336
    style X fill:#ffcdd2,stroke:#f44336
    style H1 fill:#fff3e0,stroke:#ff9800
    style H2 fill:#e3f2fd,stroke:#2196f3
    style H4 fill:#e8f5e9,stroke:#4caf50
    style Y fill:#e8f5e9,stroke:#4caf50
```

### Einstein's Relativity

Einstein didn't observe his way to relativity. He started with **problems**:
- The incompatibility of Maxwell's equations with Galilean relativity
- The failure to detect the ether

Then he made **bold conjectures**:
- The speed of light is constant in all reference frames
- Space and time are relative

```mermaid
flowchart LR
    Problems["Problems<br/>(Theoretical contradictions)"]
    Conjecture["Bold Conjecture<br/>(Relativity of space and time)"]
    Test["Severe Tests<br/>(Mercury's orbit, light bending)"]
    Result["Corroboration<br/>(Tests passed)"]

    Problems --> Conjecture --> Test --> Result

    style Problems fill:#fff3e0,stroke:#ff9800
    style Conjecture fill:#e3f2fd,stroke:#2196f3
    style Test fill:#ffcdd2,stroke:#f44336
    style Result fill:#e8f5e9,stroke:#4caf50
```

## The Asymmetry Between Verification and Falsification

A crucial logical point: while no number of confirmations can prove a theory, **a single refutation can disprove it**.

```mermaid
flowchart TB
    subgraph Verification["Verification (Impossible)"]
        V1["1000 white swans seen"]
        V2["Cannot prove<br/>'All swans are white'"]
    end

    subgraph Falsification["Falsification (Possible)"]
        F1["1 black swan seen"]
        F2["Proves<br/>'All swans are white' is false"]
    end

    V1 --> V2
    F1 --> F2

    style V2 fill:#ffcdd2,stroke:#f44336
    style F2 fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
```

This asymmetry is the foundation of Popperian epistemology.

## Why This Matters for the Four Strands

Understanding the real scientific method helps us:

| Application | How It Helps |
|------------|--------------|
| Quantum physics | Evaluate the multiverse as an explanation, not a prediction |
| Evolution | See evolution as creating knowledge through trial and error |
| Computation | Understand algorithms as conjecture-testing systems |
| Philosophy | Avoid demands for "proof" or "certainty" |

## Connections

- **Previous**: [Chapter 3 Overview](/chapters/03-problem-solving/overview/)
- **Next**: [Conjecture and Refutation](/chapters/03-problem-solving/conjecture-refutation/)
- **Related**: [Chapter 1: Theory of Everything](/chapters/01-theory-of-everything/overview/) - What counts as good explanation
- **Related**: [Chapter 7: Justification](/chapters/07-justification/overview/) - The problem of justification in epistemology
