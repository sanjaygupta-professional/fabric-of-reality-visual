# Fabric of Reality Visual Learning Companion

## Overview

This is a comprehensive visual learning companion website for **"The Fabric of Reality: The Science of Parallel Universes and Its Implications"** by David Deutsch (1997).

## Book Structure

### The Four Strands (Central Thesis)

Deutsch argues that four fundamental theories together explain the fabric of reality:

1. **Quantum Physics** (Hugh Everett's many-worlds interpretation)
2. **Epistemology** (Karl Popper's theory of knowledge)
3. **Theory of Computation** (Alan Turing's universal computation)
4. **Theory of Evolution** (Richard Dawkins's gene-centered view)

### Chapters

| Chapter | Title | Key Theme |
|---------|-------|-----------|
| 1 | The Theory of Everything | Understanding vs. memorizing; explanation as key |
| 2 | Shadows | The double-slit experiment; evidence for multiverse |
| 3 | Problem-solving | Scientific method; conjecture and refutation |
| 4 | Criteria for Reality | What makes something "real"? |
| 5 | Virtual Reality | VR as a window into epistemology |
| 6 | Universality and the Limits of Computation | Turing machines; universal computation |
| 7 | A Conversation About Justification | Socratic dialogue on epistemology |
| 8 | The Significance of Life | Evolution and knowledge creation |
| 9 | Quantum Computers | Computing across the multiverse |
| 10 | The Nature of Mathematics | Mathematical truth and reality |
| 11 | Time: The First Quantum Concept | Time in quantum mechanics |
| 12 | Time Travel | Paradoxes resolved by multiverse |
| 13 | The Four Strands | Synthesis: quantum physics, epistemology, computation, evolution |
| 14 | The Ends of the Universe | Ultimate fate; omega point |

## Technical Stack

- **Framework**: Astro with Starlight documentation theme
- **Diagrams**: Mermaid.js (loaded via CDN)
- **Styling**: Custom CSS with Four Strands color palette

## Color Palette

| Theme | Color | Hex |
|-------|-------|-----|
| Quantum/Physics | Light blue | #e3f2fd |
| Epistemology | Light orange | #fff3e0 |
| Computation | Light green | #e8f5e9 |
| Evolution | Light purple | #f3e5f5 |
| Warning/Paradox | Light red | #ffcdd2 |
| Key Insight | Light yellow | #fff9c4 |

## Content Structure

```
src/content/docs/
├── index.mdx                    # Landing page
├── introduction/
│   ├── four-strands.md         # Overview of the Four Strands
│   └── how-to-use.md           # Guide to using this companion
├── chapters/
│   ├── 01-theory-of-everything/
│   │   ├── overview.md
│   │   ├── understanding-vs-facts.md
│   │   └── explanation-theory.md
│   ├── 02-shadows/
│   │   ├── overview.md
│   │   ├── double-slit.md
│   │   ├── shadow-photons.md
│   │   └── multiverse-evidence.md
│   ... (and so on for all 14 chapters)
├── concepts/
│   ├── multiverse.md
│   ├── epistemology.md
│   ├── universal-computation.md
│   ├── evolution.md
│   ├── explanation.md
│   ├── virtual-reality.md
│   ├── time.md
│   └── four-strands.md
└── paths/
    ├── foundations.md
    ├── quantum-reality.md
    ├── computation.md
    └── synthesis.md
```

## Running the Project

```bash
# Development
npm run dev

# Build
npm run build

# Preview
npm run preview
```
