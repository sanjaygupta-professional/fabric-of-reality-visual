---
title: What Is Real?
description: Developing criteria for determining what exists, from everyday objects to theoretical entities.
---

# What Is Real?

The question "what is real?" might seem purely philosophical, but Deutsch argues it has direct scientific consequences. **Our criteria for reality determine what we take seriously in our theories.**

## The Naive View

Common sense suggests a straightforward criterion:

```mermaid
flowchart LR
    subgraph Naive["Naive Criterion"]
        N1["Real = What we<br/>can directly observe"]
    end

    subgraph Examples["By This Criterion"]
        E1["Tables ✓ Real"]
        E2["Electrons ? Questionable"]
        E3["Parallel universes ✗ Not real"]
    end

    Naive --> Examples

    style N1 fill:#f5f5f5,stroke:#9e9e9e
    style E1 fill:#e8f5e9,stroke:#4caf50
    style E2 fill:#fff3e0,stroke:#ff9800
    style E3 fill:#ffcdd2,stroke:#f44336
```

But this criterion fails immediately.

## Problems with the Observability Criterion

### Problem 1: No Clear Boundary

Where is the line between "observable" and "unobservable"?

```mermaid
flowchart TB
    subgraph Spectrum["The Observability Spectrum"]
        S1["Direct vision"]
        S2["With glasses"]
        S3["With microscope"]
        S4["With electron microscope"]
        S5["With particle detector"]
        S6["Inferred from theory"]
    end

    S1 --> S2 --> S3 --> S4 --> S5 --> S6

    Question["Where does 'observable' end?"]

    style Question fill:#fff3e0,stroke:#ff9800,stroke-width:2px
```

> "There is no principled place to draw the line. All observation is theory-laden."

### Problem 2: Observation Is Theory-Laden

Even "direct" observation depends on theories:

| "Direct" Observation | Required Theory |
|---------------------|-----------------|
| Seeing a table | Optics, neuroscience |
| Feeling hardness | Theory of matter |
| Measuring temperature | Thermodynamics |

```mermaid
flowchart LR
    World["World"] --> Light["Light reflects"]
    Light --> Eye["Eye receives"]
    Eye --> Brain["Brain processes"]
    Brain --> Experience["Experience"]

    Theory["Theories needed<br/>at every step"]

    Theory -.-> Light
    Theory -.-> Eye
    Theory -.-> Brain

    style Theory fill:#fff3e0,stroke:#ff9800
```

### Problem 3: It Rules Out Too Much

By strict observability criteria, we would have to deny the reality of:
- Atoms (not directly visible)
- Electrons (detected only through effects)
- Distant stars (only light reaches us)
- The past (cannot be observed now)

## Deutsch's Criterion: Explanatory Reality

Deutsch proposes a better criterion:

```mermaid
flowchart TB
    Criterion["Something is REAL if:"]

    C1["1. It appears in our<br/>best explanations"]
    C2["2. It affects things<br/>we can observe"]
    C3["3. Our understanding would<br/>suffer without it"]

    Criterion --> C1
    Criterion --> C2
    Criterion --> C3

    C1 --> Real["Then it is REAL"]
    C2 --> Real
    C3 --> Real

    style Criterion fill:#fff3e0,stroke:#ff9800,stroke-width:2px
    style Real fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
```

> "If something plays an indispensable role in our best explanation of phenomena, it is real."

## Applying the Criterion

### Electrons: Real

```mermaid
flowchart TB
    Electron["Electrons"]

    T1["Appear in best<br/>explanations? YES"]
    T2["Affect observable<br/>things? YES"]
    T3["Needed for<br/>understanding? YES"]

    Electron --> T1
    Electron --> T2
    Electron --> T3

    T1 --> Verdict["REAL"]
    T2 --> Verdict
    T3 --> Verdict

    style Electron fill:#e3f2fd,stroke:#2196f3
    style T1 fill:#e8f5e9,stroke:#4caf50
    style T2 fill:#e8f5e9,stroke:#4caf50
    style T3 fill:#e8f5e9,stroke:#4caf50
    style Verdict fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
```

### Parallel Universes: Real

```mermaid
flowchart TB
    PU["Parallel Universes"]

    T1["Appear in best<br/>explanations? YES<br/>(Interference)"]
    T2["Affect observable<br/>things? YES<br/>(Shadow photons)"]
    T3["Needed for<br/>understanding? YES<br/>(Quantum computation)"]

    PU --> T1
    PU --> T2
    PU --> T3

    T1 --> Verdict["REAL"]
    T2 --> Verdict
    T3 --> Verdict

    style PU fill:#f3e5f5,stroke:#9c27b0
    style T1 fill:#e8f5e9,stroke:#4caf50
    style T2 fill:#e8f5e9,stroke:#4caf50
    style T3 fill:#e8f5e9,stroke:#4caf50
    style Verdict fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
```

### Phlogiston: Not Real

```mermaid
flowchart TB
    Phlogiston["Phlogiston<br/>(Obsolete theory of combustion)"]

    T1["Appear in best<br/>explanations? NO"]
    T2["Affect observable<br/>things? NO"]
    T3["Needed for<br/>understanding? NO"]

    Phlogiston --> T1
    Phlogiston --> T2
    Phlogiston --> T3

    T1 --> Verdict["NOT REAL"]
    T2 --> Verdict
    T3 --> Verdict

    style Phlogiston fill:#f5f5f5,stroke:#9e9e9e
    style T1 fill:#ffcdd2,stroke:#f44336
    style T2 fill:#ffcdd2,stroke:#f44336
    style T3 fill:#ffcdd2,stroke:#f44336
    style Verdict fill:#ffcdd2,stroke:#f44336,stroke-width:2px
```

## The Key Insight: Reality and Explanation

The connection between reality and explanation is crucial:

```mermaid
flowchart LR
    subgraph Connection["The Reality-Explanation Connection"]
        R["Something is REAL"]
        E["It appears in BEST EXPLANATION"]
    end

    R -->|"if and only if"| E

    style R fill:#e3f2fd,stroke:#2196f3
    style E fill:#fff3e0,stroke:#ff9800
```

This is not circular—it's a coherent criterion that:
- Aligns with scientific practice
- Avoids arbitrary observability distinctions
- Allows for theoretical entities
- Rules out discarded theoretical entities

## Degrees of Reality?

One might ask: are some things "more real" than others?

Deutsch's answer: **No.** Reality is not a matter of degree. Something either appears in our best explanation or it doesn't.

| Entity | Status |
|--------|--------|
| Electrons | Real (in best explanation) |
| Quarks | Real (in best explanation) |
| Parallel universes | Real (in best explanation) |
| Phlogiston | Not real (superseded) |
| Ether | Not real (superseded) |
| Epicycles | Not real (superseded) |

## The Pragmatic Benefit

This criterion has a pragmatic benefit: it tells us to **take our theories seriously**.

```mermaid
flowchart TB
    subgraph Take["Taking Theories Seriously"]
        T1["If electrons are real..."]
        T2["...we should ask what<br/>electrons are really like"]
        T3["If multiverse is real..."]
        T4["...we should ask what<br/>other universes are really like"]
    end

    T1 --> T2
    T3 --> T4

    T2 --> Progress["This leads to<br/>deeper understanding"]
    T4 --> Progress

    style T2 fill:#e8f5e9,stroke:#4caf50
    style T4 fill:#e8f5e9,stroke:#4caf50
    style Progress fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
```

## Summary

```mermaid
flowchart TB
    Question["What is real?"]

    BadAnswer["Bad Answer:<br/>Only what we<br/>directly observe"]
    GoodAnswer["Good Answer:<br/>What appears in<br/>best explanations"]

    Question --> BadAnswer
    Question --> GoodAnswer

    BadAnswer --> Problem["Problems:<br/>- Arbitrary boundary<br/>- Theory-laden observation<br/>- Rules out too much"]

    GoodAnswer --> Benefit["Benefits:<br/>- No arbitrary line<br/>- Includes theoretical entities<br/>- Aligns with science"]

    style BadAnswer fill:#ffcdd2,stroke:#f44336
    style GoodAnswer fill:#e8f5e9,stroke:#4caf50
    style Problem fill:#ffcdd2,stroke:#f44336
    style Benefit fill:#e8f5e9,stroke:#4caf50
```

## Connections

- **Previous**: [Chapter 4 Overview](/chapters/04-criteria-for-reality/overview/)
- **Next**: [The Realism Debate](/chapters/04-criteria-for-reality/realism-debate/)
- **Related**: [Chapter 2: Shadows](/chapters/02-shadows/overview/) - The multiverse as real
- **Related**: [Chapter 1: Explanation & Theory](/chapters/01-theory-of-everything/explanation-theory/) - What makes good explanations
