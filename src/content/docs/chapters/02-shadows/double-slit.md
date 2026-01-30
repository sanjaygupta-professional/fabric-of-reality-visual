---
title: The Double-Slit Experiment
description: A detailed exploration of the double-slit experiment and why it forces us to accept the multiverse.
---

# The Double-Slit Experiment

The double-slit experiment is perhaps the most important experiment in physics. Deutsch uses it to demonstrate that **parallel universes are not philosophical speculation but scientific fact**.

## The Basic Setup

The experiment is deceptively simple:

```mermaid
flowchart LR
    subgraph Setup["Experimental Setup"]
        Source["Light<br/>Source"] --> Barrier["Barrier with<br/>Two Slits"]
        Barrier --> Screen["Detection<br/>Screen"]
    end

    style Source fill:#e3f2fd,stroke:#2196f3
    style Barrier fill:#f5f5f5,stroke:#9e9e9e
    style Screen fill:#fff9c4,stroke:#ffc107
```

1. A light source emits photons
2. The photons pass through a barrier with two narrow slits
3. The photons hit a detection screen

## What We Expect vs. What We Observe

### Classical Expectation

If photons were simply particles, we would expect to see two bright bands—one behind each slit.

### Actual Observation

Instead, we see an **interference pattern**: alternating bright and dark bands across the entire screen.

```mermaid
flowchart TB
    subgraph Expected["Expected (Classical)"]
        E1["<br/>||<br/>||<br/>"]
        E2["Two Bright Bands"]
    end

    subgraph Actual["Observed (Quantum)"]
        A1["||||||||"]
        A2["Interference Pattern"]
    end

    Expected -->|"But we see"| Actual

    style E2 fill:#f5f5f5,stroke:#9e9e9e
    style A2 fill:#e3f2fd,stroke:#2196f3,stroke-width:2px
```

## The Single-Photon Mystery

Here's where it gets strange. What happens if we send photons **one at a time**?

```mermaid
flowchart TB
    subgraph SinglePhoton["Single Photon Experiment"]
        S1["Send ONE<br/>photon at a time"]
        S2["Wait for it to hit screen"]
        S3["Send next photon"]
        S4["Repeat thousands of times"]
    end

    S1 --> S2 --> S3 --> S4

    S4 --> Result["After many photons:<br/>SAME interference pattern!"]

    style S1 fill:#e3f2fd,stroke:#2196f3
    style Result fill:#fff9c4,stroke:#ffc107,stroke-width:2px
```

> "The interference pattern builds up, one photon at a time. Each individual photon 'knows' about both slits and about the final pattern."

This is deeply mysterious. Each photon:
- Goes through one slit or the other (we can verify this)
- Arrives at a single point on the screen
- Yet collectively they form an interference pattern

**What is each photon interfering with?**

## Eliminating the Alternatives

Deutsch systematically eliminates conventional explanations:

### Could photons interfere with themselves?

```mermaid
flowchart TB
    Idea1["Idea: Photons interfere<br/>with themselves"]

    Problem1["Problem: What does this mean?<br/>A photon is at one place at one time"]

    Idea1 --> Problem1
    Problem1 --> Reject1["Rejected: Makes no sense<br/>as explanation"]

    style Idea1 fill:#fff3e0,stroke:#ff9800
    style Problem1 fill:#ffcdd2,stroke:#f44336
    style Reject1 fill:#ffcdd2,stroke:#f44336
```

### Could photons interfere with other photons?

```mermaid
flowchart TB
    Idea2["Idea: Photons interfere<br/>with other photons"]

    Problem2["Problem: Only one photon<br/>at a time in the apparatus"]

    Idea2 --> Problem2
    Problem2 --> Reject2["Rejected: No other<br/>photons present"]

    style Idea2 fill:#fff3e0,stroke:#ff9800
    style Problem2 fill:#ffcdd2,stroke:#f44336
    style Reject2 fill:#ffcdd2,stroke:#f44336
```

### Could it be wave-particle duality?

```mermaid
flowchart TB
    Idea3["Idea: Light is both<br/>wave and particle"]

    Problem3["Problem: This is description,<br/>not explanation"]

    Idea3 --> Problem3
    Problem3 --> Reject3["Rejected: Doesn't say what<br/>is actually happening"]

    style Idea3 fill:#fff3e0,stroke:#ff9800
    style Problem3 fill:#ffcdd2,stroke:#f44336
    style Reject3 fill:#ffcdd2,stroke:#f44336
```

## The Only Good Explanation

Deutsch argues there is only one explanation that is **hard to vary** (recall Chapter 1's criterion):

```mermaid
flowchart TB
    subgraph Explanation["The Multiverse Explanation"]
        E1["Our photon is accompanied by<br/>SHADOW PHOTONS from parallel universes"]
        E2["Shadow photons travel<br/>through both slits"]
        E3["Shadow photons interfere<br/>with our photon"]
        E4["This creates the<br/>interference pattern"]
    end

    E1 --> E2 --> E3 --> E4

    E4 --> Conclusion["The multiverse exists"]

    style E1 fill:#f3e5f5,stroke:#9c27b0
    style E2 fill:#f3e5f5,stroke:#9c27b0
    style E3 fill:#f3e5f5,stroke:#9c27b0
    style E4 fill:#f3e5f5,stroke:#9c27b0
    style Conclusion fill:#e3f2fd,stroke:#2196f3,stroke-width:2px
```

> "The photons that we see are the only ones in their universe, but there are many other universes, each containing photons in different positions. Interference happens because these parallel-universe photons interact with ours."

## Why This Explanation Is Good

Applying the criteria from Chapter 1:

| Criterion | How Multiverse Explanation Satisfies It |
|-----------|----------------------------------------|
| Hard to vary | Every detail is necessary—change anything and the explanation fails |
| Explanatory | Tells us what is actually happening, not just what we observe |
| Testable | Makes predictions about more complex experiments |
| Unifying | Connects to quantum mechanics, computation, time |

## The Pattern of Bright and Dark Bands

The interference pattern is not random. The bright bands occur where shadow photons from different universes **reinforce** each other. The dark bands occur where they **cancel** each other out.

```mermaid
flowchart LR
    subgraph Bright["Bright Band"]
        B1["Shadow photons<br/>arrive in phase"]
        B2["Constructive<br/>interference"]
        B3["Photon can<br/>land here"]
    end

    subgraph Dark["Dark Band"]
        D1["Shadow photons<br/>arrive out of phase"]
        D2["Destructive<br/>interference"]
        D3["Photon cannot<br/>land here"]
    end

    style B1 fill:#e8f5e9,stroke:#4caf50
    style B2 fill:#e8f5e9,stroke:#4caf50
    style B3 fill:#e8f5e9,stroke:#4caf50
    style D1 fill:#ffcdd2,stroke:#f44336
    style D2 fill:#ffcdd2,stroke:#f44336
    style D3 fill:#ffcdd2,stroke:#f44336
```

## Closing One Slit

What happens if we close one slit? The interference pattern disappears!

```mermaid
flowchart TB
    subgraph TwoSlits["Two Slits Open"]
        TS1["Shadow photons go<br/>through both slits"]
        TS2["Interference occurs"]
        TS3["Pattern visible"]
    end

    subgraph OneSlit["One Slit Closed"]
        OS1["Shadow photons blocked<br/>at closed slit"]
        OS2["No interference"]
        OS3["Just a bright band"]
    end

    TwoSlits --> |"Close one slit"| OneSlit

    style TS3 fill:#e3f2fd,stroke:#2196f3
    style OS3 fill:#f5f5f5,stroke:#9e9e9e
```

This confirms the multiverse explanation: the interference requires shadow photons traveling through **both** slits.

## Connections

- **Previous**: [Chapter 2 Overview](/chapters/02-shadows/overview/)
- **Next**: [Shadow Photons](/chapters/02-shadows/shadow-photons/) - Understanding the nature of shadow photons
- **Related**: [Chapter 9: Quantum Computers](/chapters/09-quantum-computers/overview/) - How this principle enables quantum computation
