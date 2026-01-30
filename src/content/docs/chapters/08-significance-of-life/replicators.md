---
title: "Replicators"
description: "Understanding genes, memes, and other replicators as the fundamental units of evolution and knowledge."
---

# Replicators

The concept of **replicators** is central to understanding both biological evolution and cultural/intellectual progress. Deutsch, following Richard Dawkins, argues that replicators are the true "agents" of evolution.

```mermaid
flowchart TB
    subgraph Definition["What is a Replicator?"]
        D["An entity that causes<br/>copies of itself to be made"]
    end

    subgraph Properties["Essential Properties"]
        P1["FIDELITY<br/>Copies are accurate<br/>enough to preserve<br/>essential features"]
        P2["FECUNDITY<br/>Can produce<br/>many copies"]
        P3["LONGEVITY<br/>Copies survive long<br/>enough to replicate"]
    end

    Definition --> P1 & P2 & P3

    style Definition fill:#f3e5f5,stroke:#9c27b0,stroke-width:2px
```

## The Gene-Centered View

Dawkins revolutionized evolutionary thinking by focusing on **genes** rather than organisms:

```mermaid
flowchart TB
    subgraph Old["Old View: Organism-Centered"]
        O1["Organisms compete"]
        O2["Fittest survive"]
        O3["Pass traits to offspring"]
    end

    subgraph New["New View: Gene-Centered"]
        N1["Genes compete"]
        N2["Best replicators spread"]
        N3["Organisms are 'vehicles'"]
    end

    Old -->|"Dawkins"| New

    subgraph Insight["Key Insight"]
        I["Evolution selects for<br/>REPLICATOR success,<br/>not organism success"]
    end

    New --> Insight

    style Insight fill:#f3e5f5,stroke:#9c27b0,stroke-width:2px
```

### Genes vs. Organisms

| Genes | Organisms |
|-------|-----------|
| Replicators | Vehicles |
| Potentially immortal | Mortal |
| Unit of selection | Unit of interaction |
| Information | Physical instantiation |
| What really evolves | Temporary home for genes |

> "Genes don't care about organisms any more than a parasite cares about its host. Organisms are just gene machines."

## The Meme: Dawkins' Second Replicator

Dawkins introduced the concept of **memes** - cultural replicators:

```mermaid
flowchart TB
    subgraph Meme["What is a Meme?"]
        M["A unit of cultural information<br/>that replicates through<br/>imitation/learning"]
    end

    subgraph Examples["Examples of Memes"]
        E1["Tunes and songs"]
        E2["Ideas and beliefs"]
        E3["Fashions and styles"]
        E4["Technologies"]
        E5["Catchphrases"]
        E6["Rituals"]
    end

    Meme --> Examples

    subgraph Properties["Meme Properties"]
        P1["Replicate: spread<br/>person to person"]
        P2["Vary: change in<br/>transmission"]
        P3["Selected: some<br/>spread more"]
    end

    Examples --> Properties

    style Meme fill:#f3e5f5,stroke:#9c27b0,stroke-width:2px
```

### How Memes Replicate

```mermaid
flowchart LR
    subgraph Host1["Person A"]
        M1["Meme<br/>(idea, tune, etc.)"]
    end

    subgraph Transmission["Transmission"]
        T1["Speech"]
        T2["Writing"]
        T3["Demonstration"]
        T4["Art"]
    end

    subgraph Host2["Person B"]
        M2["Copy of meme<br/>(possibly varied)"]
    end

    M1 --> T1 & T2 & T3 & T4 --> M2

    style M1 fill:#f3e5f5,stroke:#9c27b0
    style M2 fill:#f3e5f5,stroke:#9c27b0
```

## Comparing Genes and Memes

```mermaid
flowchart TB
    subgraph Genes["Genes"]
        G1["Medium: DNA"]
        G2["Replication: Cell division"]
        G3["Speed: Generations"]
        G4["Fidelity: Very high<br/>(error correction)"]
        G5["Selection: Survival,<br/>reproduction"]
    end

    subgraph Memes["Memes"]
        M1["Medium: Brains, artifacts"]
        M2["Replication: Learning,<br/>imitation"]
        M3["Speed: Minutes to years"]
        M4["Fidelity: Variable<br/>(often low)"]
        M5["Selection: Appeal,<br/>utility, fashion"]
    end

    style Genes fill:#e3f2fd,stroke:#2196f3
    style Memes fill:#f3e5f5,stroke:#9c27b0
```

| Property | Genes | Memes |
|----------|-------|-------|
| Age | ~4 billion years | ~100,000 years |
| Substrate | DNA | Brains, books, computers |
| Copying mechanism | Enzymatic | Neural, technological |
| Error rate | ~1 in 10^9 per base | Highly variable |
| Selection pressure | Survival and reproduction | Spread and persistence |

## Replicators and Vehicles

Dawkins distinguishes between **replicators** (what gets copied) and **vehicles** (what carries them):

```mermaid
flowchart TB
    subgraph Replicators["Replicators"]
        R1["Genes"]
        R2["Memes"]
    end

    subgraph Vehicles["Vehicles"]
        V1["Organisms"]
        V2["Cultures, institutions"]
    end

    subgraph Purpose["Vehicle's Purpose"]
        P["Help replicator make<br/>more copies"]
    end

    R1 -->|"Build and use"| V1
    R2 -->|"Build and use"| V2
    V1 --> P
    V2 --> P

    style Replicators fill:#f3e5f5,stroke:#9c27b0
    style Vehicles fill:#e8f5e9,stroke:#4caf50
```

### The Vehicle is Not the Point

<div class="key-insight">
<strong>Key Insight:</strong> Neither genes nor memes "care" about their vehicles. A gene that destroys its host after reproduction has already won. A meme that harms its believers but spreads effectively can still flourish. Understanding this helps explain many puzzling phenomena.
</div>

## Deutsch's Extension: Knowledge as Replicator

Deutsch extends the replicator concept to **explanatory knowledge**:

```mermaid
flowchart TB
    subgraph Knowledge["Knowledge as Replicator"]
        K["Explanatory theories<br/>replicate through<br/>understanding and teaching"]
    end

    subgraph Different["How It's Different"]
        D1["Selected for TRUTH<br/>not just spread"]
        D2["Requires UNDERSTANDING<br/>not just copying"]
        D3["Has UNLIMITED REACH<br/>in principle"]
        D4["CREATES more of itself<br/>through research"]
    end

    Knowledge --> Different

    style Knowledge fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
```

### Three Types of Replicators

```mermaid
flowchart TB
    subgraph Types["Hierarchy of Replicators"]
        G["GENES<br/>Biological information"]
        M["MEMES<br/>Cultural information"]
        E["EXPLANATORY KNOWLEDGE<br/>Scientific/philosophical theories"]
    end

    G -->|"Enable brains"| M
    M -->|"Enable science"| E

    subgraph Selection["Selected For"]
        SG["Reproductive success"]
        SM["Spread/appeal"]
        SE["Truth/explanation"]
    end

    G --> SG
    M --> SM
    E --> SE

    style E fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
```

## The Conflict of Replicators

Different replicators can be in conflict:

```mermaid
flowchart TB
    subgraph Conflict["Replicator Conflicts"]
        C1["Gene vs Gene<br/>(selfish genetic elements)"]
        C2["Gene vs Meme<br/>(culture vs instinct)"]
        C3["Meme vs Meme<br/>(competing ideologies)"]
        C4["Meme vs Knowledge<br/>(dogma vs science)"]
    end

    subgraph Examples["Examples"]
        E1["Cancer cells"]
        E2["Celibacy, contraception"]
        E3["Religious wars"]
        E4["Creationism vs evolution"]
    end

    C1 --> E1
    C2 --> E2
    C3 --> E3
    C4 --> E4

    style C4 fill:#fff3e0,stroke:#ff9800
```

### Memes vs. Explanatory Knowledge

<div class="paradox-warning">
<strong>Important Distinction:</strong> Not all memes are knowledge. Many successful memes (superstitions, conspiracy theories, advertising jingles) spread despite being false. True explanatory knowledge is a special subset of memes - those selected for their ability to explain rather than just to spread.
</div>

## The Significance of Replicators

Why does understanding replicators matter?

```mermaid
flowchart TB
    subgraph Understanding["Understanding Replicators Helps Explain"]
        U1["How evolution works<br/>(gene's eye view)"]
        U2["How culture evolves<br/>(meme dynamics)"]
        U3["How knowledge grows<br/>(special replicator)"]
        U4["Why life matters<br/>(knowledge-creating replicators)"]
    end

    subgraph Conclusion["Conclusion"]
        C["Replicators that create<br/>EXPLANATORY KNOWLEDGE<br/>have unlimited potential<br/>and cosmic significance"]
    end

    Understanding --> Conclusion

    style Conclusion fill:#f3e5f5,stroke:#9c27b0,stroke-width:2px
```

## Replicators and the Four Strands

```mermaid
flowchart TB
    subgraph Replicators["Replicators"]
        R["Central to<br/>understanding"]
    end

    subgraph Evolution["Evolution (Dawkins)"]
        Ev["Genes are the<br/>fundamental replicators"]
    end

    subgraph Epistemology["Epistemology (Popper)"]
        Ep["Knowledge grows by<br/>variation and selection"]
    end

    subgraph Quantum["Quantum (Everett)"]
        Q["Multiverse provides<br/>resources for<br/>replicator evolution"]
    end

    subgraph Computation["Computation (Turing)"]
        C["Replicators are<br/>information-processing<br/>systems"]
    end

    R --> Ev & Ep & Q & C

    style R fill:#f3e5f5,stroke:#9c27b0,stroke-width:2px
```

## Summary

```mermaid
flowchart TB
    subgraph Summary["Key Points About Replicators"]
        S1["Replicators are what<br/>really evolves"]
        S2["Genes: biological<br/>replicators"]
        S3["Memes: cultural<br/>replicators"]
        S4["Knowledge: special<br/>replicator with reach"]
        S5["Understanding replicators<br/>= understanding evolution"]
    end

    S1 --> S2 --> S3 --> S4 --> S5

    style S4 fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
```

<div class="key-insight">
<strong>Key Insight:</strong> The replicator concept unifies biology, culture, and knowledge under a single framework. Evolution is fundamentally about replicators competing to make copies of themselves. Life's significance comes from producing replicators that can create explanatory knowledge - the only replicator with truly unlimited reach.
</div>

## Related Sections

- [Chapter 8 Overview](/chapters/08-significance-of-life/overview/) - Main chapter concepts
- [Evolution and Knowledge](/chapters/08-significance-of-life/evolution-knowledge/) - The evolutionary parallel
- [Introduction: Four Strands](/introduction/four-strands/) - The Evolution strand
- [Concept: Evolution](/concepts/evolution/) - Cross-chapter evolution themes
