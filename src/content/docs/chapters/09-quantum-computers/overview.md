---
title: "Chapter 9: Quantum Computers"
description: "How quantum computers prove the existence of the multiverse by performing computations across parallel universes."
---

# Quantum Computers

Chapter 9 presents Deutsch's most compelling argument for the reality of the multiverse: **quantum computers**. These devices exploit the computational resources of parallel universes to solve problems that would be impossible for any classical computer.

```mermaid
flowchart TB
    subgraph Classical["Classical Computing"]
        CC["Classical Computer"]
        CC -->|"Sequential<br/>computation"| R1["Single Result"]
    end

    subgraph Quantum["Quantum Computing"]
        QC["Quantum Computer"]
        QC -->|"Parallel universes<br/>compute simultaneously"| MR["Multiple Results<br/>(Interference Pattern)"]
        MR -->|"Constructive<br/>interference"| FR["Final Result"]
    end

    subgraph Proof["Proof of Multiverse"]
        P["Where does the<br/>computation happen?"]
        P -->|"No single universe<br/>has enough resources"| MW["Multiverse<br/>is REAL"]
    end

    QC -.->|"Proves"| P

    style CC fill:#f5f5f5,stroke:#9e9e9e,stroke-width:2px
    style QC fill:#e3f2fd,stroke:#2196f3,stroke-width:2px
    style MR fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
    style FR fill:#fff3e0,stroke:#ff9800,stroke-width:2px
    style MW fill:#f3e5f5,stroke:#9c27b0,stroke-width:3px
    style P fill:#fff9c4,stroke:#ffc107,stroke-width:2px
```

## The Central Argument

Deutsch argues that quantum computers provide **experimental proof** of the multiverse. The argument is simple but profound:

1. Quantum computers can perform certain calculations vastly faster than any classical computer
2. These calculations require more computational resources than exist in our observable universe
3. Where does this computation take place?
4. The only coherent answer: **in parallel universes**

> "Quantum computation is computation that exploits quantum parallelism. Quantum parallelism is interference between nearby variants of an entity in the multiverse."

## Key Concepts

### Quantum Parallelism

Unlike classical parallelism (running many processors simultaneously), quantum parallelism exploits the fact that **computations happen in all universes simultaneously**. The results then interfere with each other to produce answers.

### Shor's Algorithm

The prime example is **Shor's algorithm** for factoring large numbers. Factoring a 1000-digit number would take longer than the age of the universe on any classical computer, but a quantum computer could do it in reasonable time.

```mermaid
flowchart LR
    subgraph Input
        N["Large Number<br/>(e.g., 1000 digits)"]
    end

    subgraph Classical["Classical Approach"]
        N -->|"Try each<br/>factor"| T["Trial Division"]
        T -->|"10^500 years"| X["Impossible"]
    end

    subgraph Quantum["Quantum Approach"]
        N -->|"Superposition of<br/>all factors"| QS["Quantum<br/>Superposition"]
        QS -->|"Parallel universes<br/>test simultaneously"| I["Interference"]
        I -->|"Hours"| F["Factors Found"]
    end

    style N fill:#fff3e0,stroke:#ff9800,stroke-width:2px
    style X fill:#ffcdd2,stroke:#f44336,stroke-width:2px
    style F fill:#c8e6c9,stroke:#4caf50,stroke-width:2px
    style QS fill:#e3f2fd,stroke:#2196f3,stroke-width:2px
    style I fill:#f3e5f5,stroke:#9c27b0,stroke-width:2px
```

### The Computational Resource Question

When a quantum computer factors a large number, it performs more operations than there are atoms in the observable universe. Deutsch asks: **where are these operations being performed?**

The multiverse provides the only coherent answer. The computation is distributed across parallel universes, which then interfere to produce the final result.

## Why This Matters

| Aspect | Classical View | Multiverse View |
|--------|---------------|-----------------|
| Quantum states | Mathematical abstractions | Physical realities in parallel universes |
| Superposition | One particle in multiple states | Multiple particles, one per universe |
| Quantum speedup | Mysterious "quantum magic" | Real parallel computation |
| Interference | Wave function mathematics | Communication between universes |

## Relationship to Other Strands

```mermaid
flowchart TB
    QComp["Quantum Computers"] --> Proof["Proof of<br/>Multiverse"]

    Proof --> Q["Quantum Physics<br/>(Many-Worlds)"]
    Proof --> C["Computation<br/>(Turing)"]
    Proof --> E["Epistemology<br/>(Popper)"]

    Q -->|"Provides the<br/>physics"| QComp
    C -->|"Defines<br/>computability"| QComp
    E -->|"Explains why<br/>this is the best<br/>explanation"| Proof

    style QComp fill:#e3f2fd,stroke:#2196f3,stroke-width:3px
    style Proof fill:#fff9c4,stroke:#ffc107,stroke-width:2px
    style Q fill:#e3f2fd,stroke:#2196f3
    style C fill:#e8f5e9,stroke:#4caf50
    style E fill:#fff3e0,stroke:#ff9800
```

## Chapter Sections

- **[Quantum Parallelism](/chapters/09-quantum-computers/quantum-parallelism/)** - How computation happens across universes
- **[Multiverse Computing](/chapters/09-quantum-computers/multiverse-computing/)** - Why quantum computers prove the multiverse

## Key Takeaways

1. **Quantum computers are real** - They already exist and perform quantum computations
2. **They need the multiverse** - No single-universe interpretation can explain their power
3. **Computation proves physics** - The practical success of quantum algorithms validates many-worlds
4. **Resources have to be somewhere** - The computation uses real resources that must exist somewhere

## Related Chapters

- [Chapter 2: Shadows](/chapters/02-shadows/overview/) - The foundational argument for many-worlds
- [Chapter 6: Universality](/chapters/06-universality/overview/) - Universal computation and the Turing principle
- [Chapter 10: Nature of Mathematics](/chapters/10-nature-of-mathematics/overview/) - The physical basis of mathematical truth
