# Claude Instructions for Fabric of Reality Project

## Project Overview

This is a visual learning companion for David Deutsch's "The Fabric of Reality" built with Astro/Starlight.

## Key Concepts

### The Four Strands
1. **Quantum Physics** - Many-worlds interpretation (Everett)
2. **Epistemology** - Theory of knowledge (Popper)
3. **Computation** - Universal computation (Turing)
4. **Evolution** - Gene-centered view (Dawkins)

### Mermaid Diagrams
All diagrams use Mermaid.js loaded via CDN. Use this syntax in markdown:

```markdown
<div class="mermaid">
flowchart TD
    A[Node A] --> B[Node B]
</div>
```

### Color Conventions
- Quantum topics: blue (#e3f2fd)
- Epistemology topics: orange (#fff3e0)
- Computation topics: green (#e8f5e9)
- Evolution topics: purple (#f3e5f5)

## Content Guidelines

1. Each chapter should have:
   - An overview page with a summary diagram
   - 2-3 section pages with detailed explanations
   - At least one Mermaid diagram per section
   - Cross-references to related concepts

2. Diagrams should visualize:
   - Relationships between concepts
   - Processes and flows
   - Hierarchies and classifications
   - Comparisons between theories

3. Use blockquotes for key Deutsch statements
4. Include terminology definitions where relevant

## File Naming

- Chapter files: `chapters/XX-chapter-name/section-name.md`
- Concept files: `concepts/concept-name.md`
- Learning paths: `paths/path-name.md`

## Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```
