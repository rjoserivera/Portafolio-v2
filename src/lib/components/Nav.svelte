<script lang="ts">
	import LightToggle from './LightToggle.svelte';
	import { asset } from '#lib/assets.ts';

	const links = [
		{ href: '#about', label: 'Sobre mí' },
		{ href: '#workbench', label: 'Proyectos' },
		{ href: '#record', label: 'Trayectoria' },
		{ href: '#certificates', label: 'Certificados' }
	];
</script>

<header class="nav">
	<a class="mark" href="#top" aria-label="José Rivera, volver arriba">
		<img src={asset('/images/brand-mark.png')} alt="" width="34" height="34" />
	</a>
	<nav aria-label="Secciones">
		<ul>
			{#each links as link (link.href)}
				<li><a href={link.href}>{link.label}</a></li>
			{/each}
		</ul>
	</nav>
	<LightToggle />
</header>

<style>
	.nav {
		position: sticky;
		top: 0;
		z-index: 20;
		height: var(--nav-h);
		display: grid;
		grid-template-columns: auto 1fr auto;
		align-items: center;
		gap: 1.5rem;
		padding-inline: var(--gutter);
		background: var(--ground);
		border-bottom: 1px solid var(--rule);
	}
	.mark {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		min-width: 44px;
	}
	.mark img {
		width: 34px;
		height: 34px;
		object-fit: contain;
		transition: transform 0.35s var(--ease-out);
	}
	.mark:hover img,
	.mark:focus-visible img {
		transform: scale(1.08);
	}
	ul {
		display: flex;
		gap: clamp(1rem, 3vw, 2.25rem);
		list-style: none;
		padding: 0;
		margin: 0;
	}
	nav a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		font-size: 0.9375rem;
		font-weight: 500;
		color: var(--ink);
		text-decoration: none;
	}
	nav a:hover {
		text-decoration: underline;
		text-decoration-color: var(--flash);
	}
	@media (max-width: 40rem) {
		nav {
			display: none;
		}
		.nav {
			grid-template-columns: auto 1fr;
		}
		.nav > :global(:last-child) {
			justify-self: end;
		}
	}
</style>
