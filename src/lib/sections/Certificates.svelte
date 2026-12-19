<script lang="ts">
	import certificates from '#lib/data/certificates.json';
	import { asset } from '#lib/assets.ts';
	import Icon from '#lib/components/Icon.svelte';
	import SectionTitle from '#lib/components/SectionTitle.svelte';

	type Certificate = (typeof certificates)[number];

	// The preview beside the list follows whichever certificate is hovered or focused
	let current = $state(0);

	const accents: Record<string, { border: string; bg: string; pill: string; pillInk: string }> = {
		'titulo-tns': {
			border: 'light-dark(#d97706, #fbbf24)',
			bg: 'light-dark(rgb(245 158 11 / 0.10), rgb(251 191 36 / 0.10))',
			pill: 'light-dark(#d97706, #fbbf24)',
			pillInk: '#0b0a1a'
		},
		'cert-aifm': {
			border: 'light-dark(#0891b2, #22d3ee)',
			bg: 'light-dark(rgb(8 145 178 / 0.09), rgb(34 211 238 / 0.10))',
			pill: 'light-dark(#cffafe, rgb(34 211 238 / 0.18))',
			pillInk: 'light-dark(#155e75, #67e8f9)'
		},
		'cert-fullstack': {
			border: 'light-dark(#16a34a, #4ade80)',
			bg: 'light-dark(rgb(22 163 74 / 0.08), rgb(74 222 128 / 0.09))',
			pill: 'light-dark(#dcfce7, rgb(74 222 128 / 0.18))',
			pillInk: 'light-dark(#166534, #86efac)'
		},
		'cert-multicloud': {
			border: 'light-dark(#0284c7, #38bdf8)',
			bg: 'light-dark(rgb(2 132 199 / 0.08), rgb(56 189 248 / 0.09))',
			pill: 'light-dark(#e0f2fe, rgb(56 189 248 / 0.18))',
			pillInk: 'light-dark(#075985, #7dd3fc)'
		},
		'cert-infraestructura': {
			border: 'light-dark(#0d9488, #2dd4bf)',
			bg: 'light-dark(rgb(13 148 136 / 0.08), rgb(45 212 191 / 0.09))',
			pill: 'light-dark(#ccfbf1, rgb(45 212 191 / 0.18))',
			pillInk: 'light-dark(#115e59, #5eead4)'
		},
		'cert-dev-inicial': {
			border: 'light-dark(#7c3aed, #a78bfa)',
			bg: 'light-dark(rgb(124 58 237 / 0.08), rgb(167 139 250 / 0.09))',
			pill: 'light-dark(#ede9fe, rgb(167 139 250 / 0.18))',
			pillInk: 'light-dark(#5b21b6, #c4b5fd)'
		},
		'cert-oracle-sql': {
			border: 'light-dark(#dc2626, #f87171)',
			bg: 'light-dark(rgb(220 38 38 / 0.08), rgb(248 113 113 / 0.09))',
			pill: 'light-dark(#fee2e2, rgb(248 113 113 / 0.18))',
			pillInk: 'light-dark(#991b1b, #fca5a5)'
		}
	};
</script>

{#snippet preview(cert: Certificate, className: string, shown = true)}
	<img
		class="shot {className}"
		class:shown
		src={asset(cert.image)}
		alt=""
		width={cert.width}
		height={cert.height}
		loading="lazy"
		decoding="async"
	/>
{/snippet}

<section class="section" aria-labelledby="certificates">
	<SectionTitle id="certificates" text="Certificados" />

	<p class="intro">
		Títulos y credenciales oficiales obtenidas en el Instituto Profesional INACAP, Certiprof® y
		Oracle Academy. Pasa el cursor por cualquiera para previsualizar el documento o descárgalo en
		PDF.
	</p>

	<div class="layout">
		<ol class="list">
			{#each certificates as cert, i (cert.id)}
				{@const tone = accents[cert.id] ?? accents['cert-fullstack']}
				<li
					class="item"
					class:current={current === i}
					class:featured={cert.featured}
					style:--accent-border={tone.border}
					style:--accent-bg={tone.bg}
					style:--accent-pill={tone.pill}
					style:--accent-pill-ink={tone.pillInk}
					onmouseenter={() => (current = i)}
					onfocusin={() => (current = i)}
				>
					<div class="card-top">
						<span class="pill">{cert.badge}</span>
						<span class="when tabular">{cert.institution} · {cert.year}</span>
					</div>
					<h3 class:storm-type={cert.featured}>{cert.title}</h3>
					<p class="desc">{cert.description}</p>
					<div class="links">
						<a
							class="btn-sm primary"
							href={asset(cert.file)}
							target="_blank"
							rel="noopener noreferrer"
						>
							{cert.featured ? 'Ver título' : 'Ver certificado'}
							<Icon name="arrow-up-right" size={14} />
						</a>
						<a class="btn-sm" href={asset(cert.file)} download>
							Descargar PDF
							<Icon name="arrow-down" size={14} />
						</a>
					</div>
					{@render preview(cert, 'thumb')}
				</li>
			{/each}
		</ol>

		<figure class="preview" aria-hidden="true">
			<div class="stage">
				{#each certificates as cert, i (cert.id)}
					{@render preview(cert, 'frame', current === i)}
				{/each}
			</div>
			<figcaption>
				{certificates[current].title} · {certificates[current].institution}
			</figcaption>
		</figure>
	</div>
</section>

<style>
	.intro {
		margin: 0 0 2rem;
		max-width: 60ch;
		color: var(--ink-soft);
	}
	.layout {
		display: grid;
		grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.95fr);
		gap: clamp(2rem, 5vw, 5rem);
		align-items: start;
	}
	.list {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		gap: 1rem;
	}
	.item {
		display: grid;
		gap: 0.55rem;
		padding: 1.25rem;
		border: 1px solid var(--rule);
		border-left: 3.5px solid var(--accent-border);
		border-radius: 6px;
		background: var(--accent-bg);
		transition:
			border-color 0.25s var(--ease-out),
			transform 0.25s var(--ease-out),
			box-shadow 0.25s var(--ease-out);
	}
	.item:hover,
	.item.current {
		border-color: var(--accent-border);
		transform: translateX(3px);
		box-shadow: 0 10px 30px -20px var(--accent-border);
	}
	.item.featured {
		border-width: 1.5px;
		border-left-width: 4px;
	}
	.card-top {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		gap: 0.4rem 0.75rem;
	}
	.pill {
		font-family: var(--font-code);
		font-size: 0.72rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		padding: 0.2rem 0.55rem;
		border-radius: 3px;
		background: var(--accent-pill);
		color: var(--accent-pill-ink);
	}
	.when {
		font-family: var(--font-code);
		font-size: 0.8125rem;
		color: var(--ink-soft);
	}
	h3 {
		margin: 0.15rem 0 0;
		font-size: clamp(1.2rem, 2.2vw, 1.55rem);
		font-weight: 700;
		font-stretch: 85%;
		line-height: 1.2;
		color: var(--ink);
		transition: color 0.3s var(--ease-out);
	}
	h3.storm-type {
		font-size: clamp(1.45rem, 2.6vw, 2rem);
		line-height: 0.95;
	}
	.item.current h3 {
		color: var(--accent-border);
	}
	.desc {
		margin: 0;
		font-size: 0.9375rem;
		color: var(--ink-soft);
		line-height: 1.5;
		max-width: 54ch;
	}
	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
		margin-top: 0.35rem;
	}
	.btn-sm {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		min-height: 40px;
		padding: 0 0.85rem;
		border: 1px solid var(--accent-border);
		border-radius: 4px;
		background: transparent;
		font-size: 0.875rem;
		font-weight: 600;
		color: var(--ink);
		text-decoration: none;
		transition:
			background-color 0.25s var(--ease-out),
			color 0.25s var(--ease-out);
	}
	.btn-sm:hover {
		background: var(--accent-border);
		color: #0b0a1a;
	}
	.btn-sm.primary {
		background: var(--accent-border);
		color: #0b0a1a;
	}
	.btn-sm.primary:hover {
		background: transparent;
		color: var(--ink);
	}
	.thumb {
		display: none;
	}
	.preview {
		position: sticky;
		top: 6rem;
		margin: 0;
		display: grid;
		gap: 0.75rem;
	}
	.stage {
		display: grid;
		place-items: center;
	}
	.shot {
		width: 100%;
		max-height: 74svh;
		height: auto;
		object-fit: contain;
		border-radius: 6px;
		outline: 1px solid var(--rule);
		background: #fff;
	}
	.frame {
		grid-area: 1 / 1;
		opacity: 0;
		filter: saturate(0.6) blur(6px);
		transform: scale(1.02);
		transition:
			opacity 0.5s var(--ease-out),
			filter 0.6s var(--ease-out),
			transform 0.6s var(--ease-out);
	}
	.frame.shown {
		opacity: 1;
		filter: none;
		transform: none;
	}
	figcaption {
		font-size: 0.875rem;
		color: var(--ink-soft);
	}
	@media (max-width: 56rem) {
		.layout {
			grid-template-columns: 1fr;
		}
		.preview {
			display: none;
		}
		.thumb {
			display: block;
			margin-top: 0.75rem;
		}
	}
</style>
