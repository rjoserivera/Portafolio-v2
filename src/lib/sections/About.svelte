<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import SectionTitle from '#lib/components/SectionTitle.svelte';
	import { techIcon } from '#lib/components/tech-icons.ts';
	import { site } from '#lib/site.ts';

	const facts = [
		{ label: 'Ubicación', value: 'Calama, Región de Antofagasta · Región de Ñuble, Chile' },
		{
			label: 'Disponibilidad',
			value: 'Presencial o traslado entre Antofagasta y Ñuble'
		},
		{ label: 'Correo', value: site.email, href: `mailto:${site.email}` },
		{
			label: 'Idiomas',
			value: 'Español (Nativo) · Inglés (Técnico) · Japonés (Auditivo)'
		}
	];

	const stack = [
		{
			category: 'Lenguajes base',
			items: ['TypeScript', 'JavaScript', 'Python', 'PHP', 'HTML', 'CSS']
		},
		{
			category: 'Frontend',
			items: ['React', 'Next.js', 'Tailwind CSS', 'Bootstrap', 'Vite', 'jQuery']
		},
		{
			category: 'Backend y APIs',
			items: ['Django', 'Laravel', 'Node.js', 'APIs REST']
		},
		{
			category: 'Bases de datos',
			items: ['MySQL', 'MariaDB', 'SQLite', 'Supabase']
		},
		{
			category: 'Cloud e IA',
			items: ['Vercel', 'cPanel', 'Claude AI', 'OpenAI', 'v0']
		},
		{
			category: 'Control de versiones e IDEs',
			items: [
				'Git',
				'GitHub',
				'Antigravity',
				'Claude Code',
				'VS Code',
				'Cursor',
				'Zed',
				'Android Studio',
				'Postman',
				'MySQL Workbench',
				'XAMPP',
				'Sourcetree',
				'Pentaho'
			]
		}
	];
</script>

<section class="section" aria-labelledby="about">
	<SectionTitle id="about" text="Sobre mí" />

	<div class="layout">
		<div class="bio">
			<p class="lead">
				TNS Analista Programador titulado en INACAP (2026) y estudiante de Ingeniería en
				Informática. Desarrollo plataformas web y soluciones reales integrando Next.js, React,
				Django, PHP e Inteligencia Artificial.
			</p>
			<p>
				Convivo entre Calama, Región de Antofagasta y la Región de Ñuble, con disponibilidad para
				trabajar de forma presencial o trasladarme entre ambas regiones. Participé en el hackathon
				Zero to Agent de Vercel (abr. 2026) construyendo HR Copilot Chile.
			</p>
			<p>
				Me desenvuelvo bien trabajando en equipo, aportando ideas y asumiendo liderazgo cuando es
				necesario. Cuando enfrento algo nuevo, investigo, pruebo, corrijo y sigo aprendiendo hasta
				encontrar una solución real.
			</p>

			<dl class="facts">
				{#each facts as fact (fact.label)}
					<div>
						<dt>{fact.label}</dt>
						<dd>
							{#if fact.href}
								<a href={fact.href}>{fact.value}</a>
							{:else}
								{fact.value}
							{/if}
						</dd>
					</div>
				{/each}
			</dl>
		</div>

		<div class="stack">
			<h3>Tecnologías y herramientas</h3>
			<ul class="groups">
				{#each stack as group (group.category)}
					<li>
						<span class="cat">{group.category}</span>
						<div class="badges">
							{#each group.items as item (item)}
								{@const mark = techIcon(item)}
								<span class="badge">
									{#if mark}
										<span class="mark" style:color={mark.color}>
											<Icon path={mark.path} size={15} />
										</span>
									{:else}
										<Icon name="code" size={15} strokeWidth={2} />
									{/if}
									<span>{item}</span>
								</span>
							{/each}
						</div>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<style>
	.layout {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
		gap: clamp(2.5rem, 5vw, 5rem);
		align-items: start;
	}
	.bio {
		display: grid;
		gap: 1.15rem;
	}
	.bio p {
		margin: 0;
		max-width: 58ch;
		color: var(--ink-soft);
	}
	.bio p.lead {
		font-size: clamp(1.125rem, 1.8vw, 1.35rem);
		line-height: 1.45;
		color: var(--ink);
		font-weight: 500;
	}
	.facts {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		column-gap: clamp(1.5rem, 3vw, 2.5rem);
		margin: 1rem 0 0;
		border-top: 1px solid var(--rule);
	}
	.facts div {
		display: grid;
		gap: 0.2rem;
		padding: 0.85rem 0;
		border-bottom: 1px solid var(--rule);
	}
	dt {
		font-family: var(--font-code);
		font-size: 0.75rem;
		color: var(--ink-soft);
		text-transform: uppercase;
		letter-spacing: 0.04em;
	}
	dd {
		margin: 0;
		font-weight: 600;
		color: var(--ink);
		word-break: break-word;
	}
	dd a {
		color: var(--flash-ink);
	}
	h3 {
		font-size: clamp(1.5rem, 2.5vw, 2rem);
		font-weight: 700;
		font-stretch: 75%;
		margin: 0 0 0.75rem;
	}
	.groups {
		list-style: none;
		padding: 0;
		margin: 0;
		border-top: 1px solid var(--rule);
	}
	.groups li {
		display: grid;
		gap: 0.6rem;
		padding: 1rem 0;
		border-bottom: 1px solid var(--rule);
	}
	.cat {
		font-family: var(--font-code);
		font-size: 0.8125rem;
		color: var(--flash-ink);
	}
	.badges {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}
	.badge {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.35rem 0.65rem;
		border: 1px solid var(--rule);
		border-radius: 4px;
		background: var(--ground-raised);
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--ink);
	}
	.mark {
		display: inline-flex;
		align-items: center;
	}
	@media (max-width: 56rem) {
		.layout {
			grid-template-columns: 1fr;
		}
	}
	@media (max-width: 34rem) {
		.facts {
			grid-template-columns: 1fr;
		}
	}
</style>
