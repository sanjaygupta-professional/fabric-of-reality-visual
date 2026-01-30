// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'Fabric of Reality',
			description: 'A visual learning companion for David Deutsch\'s "The Fabric of Reality"',
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/withastro/starlight' }
			],
			customCss: [
				'./src/styles/custom.css',
			],
			head: [
				{
					tag: 'script',
					attrs: {
						type: 'module',
					},
					content: `
						import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';
						mermaid.initialize({
							startOnLoad: false,
							theme: 'base',
							themeVariables: {
								primaryColor: '#e3f2fd',
								primaryTextColor: '#1a1a2e',
								primaryBorderColor: '#2196f3',
								lineColor: '#64b5f6',
								secondaryColor: '#fff3e0',
								tertiaryColor: '#e8f5e9'
							}
						});

						// Convert mermaid code blocks to rendered diagrams
						document.addEventListener('DOMContentLoaded', async () => {
							// Starlight uses Expressive Code with data-language attribute
							const codeBlocks = document.querySelectorAll('pre[data-language="mermaid"]');
							for (const pre of codeBlocks) {
								// Extract text from each line div
								const lines = pre.querySelectorAll('.ec-line');
								let code = '';
								if (lines.length > 0) {
									code = Array.from(lines).map(line => line.textContent).join(String.fromCharCode(10));
								} else {
									code = pre.textContent;
								}
								// Decode HTML entities
								const textarea = document.createElement('textarea');
								textarea.innerHTML = code;
								code = textarea.value;

								const div = document.createElement('div');
								div.className = 'mermaid';
								div.textContent = code;
								// Replace the entire expressive-code container
								const container = pre.closest('.expressive-code') || pre;
								container.replaceWith(div);
							}
							if (codeBlocks.length > 0) {
								await mermaid.run();
							}
						});
					`,
				},
			],
			sidebar: [
				{
					label: 'Introduction',
					items: [
						{ label: 'Welcome', slug: 'index' },
						{ label: 'The Four Strands', slug: 'introduction/four-strands' },
						{ label: 'How to Use This Guide', slug: 'introduction/how-to-use' },
					],
				},
				{
					label: 'Part I: Foundations',
					items: [
						{
							label: '1. The Theory of Everything',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'chapters/01-theory-of-everything/overview' },
								{ label: 'Understanding vs Facts', slug: 'chapters/01-theory-of-everything/understanding-vs-facts' },
								{ label: 'Explanation Theory', slug: 'chapters/01-theory-of-everything/explanation-theory' },
							],
						},
						{
							label: '2. Shadows',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'chapters/02-shadows/overview' },
								{ label: 'The Double-Slit Experiment', slug: 'chapters/02-shadows/double-slit' },
								{ label: 'Shadow Photons', slug: 'chapters/02-shadows/shadow-photons' },
								{ label: 'Evidence for the Multiverse', slug: 'chapters/02-shadows/multiverse-evidence' },
							],
						},
						{
							label: '3. Problem-solving',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'chapters/03-problem-solving/overview' },
								{ label: 'The Scientific Method', slug: 'chapters/03-problem-solving/scientific-method' },
								{ label: 'Conjecture and Refutation', slug: 'chapters/03-problem-solving/conjecture-refutation' },
							],
						},
						{
							label: '4. Criteria for Reality',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'chapters/04-criteria-for-reality/overview' },
								{ label: 'What is Real?', slug: 'chapters/04-criteria-for-reality/what-is-real' },
								{ label: 'The Realism Debate', slug: 'chapters/04-criteria-for-reality/realism-debate' },
							],
						},
					],
				},
				{
					label: 'Part II: Computation & Knowledge',
					items: [
						{
							label: '5. Virtual Reality',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'chapters/05-virtual-reality/overview' },
								{ label: 'VR and Epistemology', slug: 'chapters/05-virtual-reality/vr-epistemology' },
								{ label: 'Reality Rendering', slug: 'chapters/05-virtual-reality/reality-rendering' },
							],
						},
						{
							label: '6. Universality and Computation',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'chapters/06-universality/overview' },
								{ label: 'Turing Machines', slug: 'chapters/06-universality/turing-machines' },
								{ label: 'Universal Computation', slug: 'chapters/06-universality/universal-computation' },
							],
						},
						{
							label: '7. A Conversation About Justification',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'chapters/07-justification/overview' },
								{ label: 'Socratic Dialogue', slug: 'chapters/07-justification/socratic-dialogue' },
								{ label: 'Foundations of Knowledge', slug: 'chapters/07-justification/foundations-knowledge' },
							],
						},
						{
							label: '8. The Significance of Life',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'chapters/08-significance-of-life/overview' },
								{ label: 'Evolution and Knowledge', slug: 'chapters/08-significance-of-life/evolution-knowledge' },
								{ label: 'Replicators', slug: 'chapters/08-significance-of-life/replicators' },
							],
						},
					],
				},
				{
					label: 'Part III: Quantum Reality',
					items: [
						{
							label: '9. Quantum Computers',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'chapters/09-quantum-computers/overview' },
								{ label: 'Quantum Parallelism', slug: 'chapters/09-quantum-computers/quantum-parallelism' },
								{ label: 'Multiverse Computing', slug: 'chapters/09-quantum-computers/multiverse-computing' },
							],
						},
						{
							label: '10. The Nature of Mathematics',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'chapters/10-nature-of-mathematics/overview' },
								{ label: 'Mathematical Reality', slug: 'chapters/10-nature-of-mathematics/mathematical-reality' },
								{ label: 'Proof and Truth', slug: 'chapters/10-nature-of-mathematics/proof-truth' },
							],
						},
						{
							label: '11. Time: The First Quantum Concept',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'chapters/11-time/overview' },
								{ label: 'Quantum Time', slug: 'chapters/11-time/quantum-time' },
								{ label: 'The Block Universe', slug: 'chapters/11-time/block-universe' },
							],
						},
						{
							label: '12. Time Travel',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'chapters/12-time-travel/overview' },
								{ label: 'Paradoxes', slug: 'chapters/12-time-travel/paradoxes' },
								{ label: 'Multiverse Resolution', slug: 'chapters/12-time-travel/multiverse-resolution' },
							],
						},
					],
				},
				{
					label: 'Part IV: Synthesis',
					items: [
						{
							label: '13. The Four Strands',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'chapters/13-four-strands/overview' },
								{ label: 'The Synthesis', slug: 'chapters/13-four-strands/synthesis' },
								{ label: 'A Unified World-View', slug: 'chapters/13-four-strands/unified-worldview' },
							],
						},
						{
							label: '14. The Ends of the Universe',
							collapsed: true,
							items: [
								{ label: 'Overview', slug: 'chapters/14-ends-of-universe/overview' },
								{ label: 'The Omega Point', slug: 'chapters/14-ends-of-universe/omega-point' },
								{ label: 'The Future of Knowledge', slug: 'chapters/14-ends-of-universe/future-knowledge' },
							],
						},
					],
				},
				{
					label: 'Core Concepts',
					collapsed: true,
					autogenerate: { directory: 'concepts' },
				},
				{
					label: 'Learning Paths',
					collapsed: true,
					autogenerate: { directory: 'paths' },
				},
			],
		}),
	],
});
