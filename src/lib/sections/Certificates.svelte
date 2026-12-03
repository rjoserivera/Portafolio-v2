<script lang="ts">
	import certificates from '#lib/data/certificates.json';
	import { asset } from '#lib/assets.ts';
	import Icon from '#lib/components/Icon.svelte';
	import SectionTitle from '#lib/components/SectionTitle.svelte';

	const featured = certificates[0];
	const rest = certificates.slice(1);

	const accents: Record<string, { border: string; bg: string; pill: string; pillInk: string }> = {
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
		}
	};
</script>

<section class="section" aria-labelledby="certificates">
	<SectionTitle id="certificates" text="Certificados" />

	<p class="intro">
		Títulos y credenciales oficiales obtenidas en el Instituto Profesional INACAP. Puedes abrir o
		descargar cada documento en PDF.
	</p>

	<article class="featured">
		<div class="meta">
			<span class="badge">{featured.badge}</span>
			<span class="when tabular">{featured.institution} · {featured.year}</span>
		</div>
		<div class="body">
			<div>
				<h3 class="storm-type">{featured.title}</h3>
				<p>{featured.description}</p>
			</div>
			<div class="actions">
				<a
					class="btn primary"
					href={asset(featured.file)}
					target="_blank"
					rel="noopener noreferrer"
				>
					Ver título
					<Icon name="arrow-up-right" size={16} />
				</a>
				<a class="btn" href={asset(featured.file)} download>
					Descargar PDF
					<Icon name="arrow-down" size={16} />
				</a>
			</div>
		</div>
	</article>

	<ul class="grid">
		{#each rest as cert (cert.id)}
			{@const tone = accents[cert.id] ?? accents['cert-fullstack']}
			<li
				class="card"
				style:--accent-border={tone.border}
				style:--accent-bg={tone.bg}
				style:--accent-pill={tone.pill}
				style:--accent-pill-ink={tone.pillInk}
			>
				<div class="card-top">
					<span class="pill">{cert.badge}</span>
					<span class="when tabular">{cert.year}</span>
				</div>
				<h4>{cert.title}</h4>
				<p class="inst">{cert.institution}</p>
				<p>{cert.description}</p>
				<div class="links">
					<a
						class="btn-sm primary"
						href={asset(cert.file)}
						target="_blank"
						rel="noopener noreferrer"
					>
						Ver certificado
						<Icon name="arrow-up-right" size={14} />
					</a>
					<a class="btn-sm" href={asset(cert.file)} download>
						Descargar PDF
						<Icon name="arrow-down" size={14} />
					</a>
				</div>
			</li>
		{/each}
	</ul>
</section>

<style>
	.intro {
		margin: 0 0 2rem;
		max-width: 58ch;
		color: var(--ink-soft);
	}
	.featured {
		display: grid;
		gap: 1rem;
		padding: clamp(1.5rem, 3vw, 2.25rem);
		border: 1.5px solid light-dark(#d97706, #fbbf24);
		border-radius: 8px;
		background: linear-gradient(
			135deg,
			light-dark(rgb(245 158 11 / 0.14), rgb(251 191 36 / 0.14)),
			light-dark(rgb(245 158 11 / 0.03), rgb(251 191 36 / 0.03))
		);
		box-shadow: 0 12px 40px -20px light-dark(rgb(217 119 6 / 0.3), rgb(251 191 36 / 0.25));
		margin-bottom: 2rem;
	}
	.meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem 1rem;
	}
	.badge {
		font-family: var(--font-code);
		font-size: 0.75rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		padding: 0.25rem 0.65rem;
		border-radius: 3px;
		background: light-dark(#d97706, #fbbf24);
		color: #0b0a1a;
	}
	.when {
		font-family: var(--font-code);
		font-size: 0.8125rem;
		color: var(--ink-soft);
	}
	.body {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: 1.5rem 2.5rem;
		align-items: end;
	}
	.featured h3 {
		margin: 0 0 0.65rem;
		font-size: clamp(1.75rem, 3.5vw, 2.75rem);
		color: var(--ink);
	}
	.featured p {
		margin: 0;
		max-width: 62ch;
		color: var(--ink-soft);
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}
	.btn {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		min-height: 44px;
		padding: 0 1rem;
		border: 1px solid light-dark(#b45309, #fbbf24);
		border-radius: 4px;
		color: var(--ink);
		font-weight: 600;
		font-size: 0.9375rem;
		text-decoration: none;
		transition:
			background-color 0.3s var(--ease-out),
			color 0.3s var(--ease-out);
	}
	.btn:hover {
		background: light-dark(#b45309, #fbbf24);
		color: #0b0a1a;
	}
	.btn.primary {
		background: light-dark(#d97706, #fbbf24);
		color: #0b0a1a;
	}
	.btn.primary:hover {
		background: transparent;
		color: var(--ink);
	}
	.grid {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 19rem), 1fr));
		gap: 1.25rem;
	}
	.card {
		display: grid;
		grid-template-rows: auto auto auto 1fr auto;
		gap: 0.5rem;
		padding: 1.25rem;
		border: 1px solid var(--rule);
		border-top: 3px solid var(--accent-border);
		border-radius: 6px;
		background: var(--accent-bg);
		transition:
			border-color 0.25s var(--ease-out),
			transform 0.25s var(--ease-out);
	}
	.card:hover {
		border-color: var(--accent-border);
		transform: translateY(-2px);
	}
	.card-top {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.5rem;
	}
	.pill {
		font-family: var(--font-code);
		font-size: 0.72rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		padding: 0.2rem 0.55rem;
		border-radius: 3px;
		background: var(--accent-pill);
		color: var(--accent-pill-ink);
	}
	.card h4 {
		margin: 0.25rem 0 0;
		font-size: 1.25rem;
		font-weight: 700;
		font-stretch: 85%;
		line-height: 1.2;
		color: var(--ink);
	}
	.inst {
		margin: 0;
		font-size: 0.8125rem;
		font-family: var(--font-code);
		color: var(--accent-pill-ink);
	}
	.card p:not(.inst) {
		margin: 0;
		font-size: 0.9375rem;
		color: var(--ink-soft);
		line-height: 1.5;
	}
	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
		margin-top: 0.75rem;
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
	@media (max-width: 52rem) {
		.body {
			grid-template-columns: 1fr;
		}
	}
</style>
