<script lang="ts">
	import { MetaTags } from 'svelte-meta-tags';

	import MailDialog from '#lib/components/MailDialog.svelte';
	import Nav from '#lib/components/Nav.svelte';
	import About from '#lib/sections/About.svelte';
	import Certificates from '#lib/sections/Certificates.svelte';
	import Hero from '#lib/sections/Hero.svelte';
	import Record from '#lib/sections/Record.svelte';
	import SayHi from '#lib/sections/SayHi.svelte';
	import Work from '#lib/sections/Work.svelte';
	import { site } from '#lib/site.ts';

	let mail: MailDialog | undefined = $state();
	const sayHi = () => mail?.open();
</script>

<a class="skip" href="#workbench">Saltar a los proyectos</a>
<Nav />
<main>
	<Hero />
	<About />
	<Work />
	<Record />
	<Certificates />
</main>
<!-- The closing invitation and credits are the page's footer (contentinfo landmark) -->
<SayHi onSayHi={sayHi} />
<MailDialog bind:this={mail} />

<MetaTags
	title="José Eliecer Rivera Pérez"
	titleTemplate="%s | Portafolio"
	description="Portafolio de José Eliecer Rivera Pérez - Desarrollador Full Stack y TNS Analista Programador en Calama, Región de Antofagasta y Región de Ñuble, Chile"
	canonical={site.url}
	openGraph={{
		url: site.url,
		title: 'José Eliecer Rivera Pérez',
		description:
			'Desarrollador Full Stack y TNS Analista Programador en Calama, Región de Antofagasta y Región de Ñuble, Chile',
		images: [
			{
				url: `${site.url}/images/openGraph/jose-rivera.jpg`,
				width: 1200,
				height: 630,
				alt: 'José Eliecer Rivera Pérez, Desarrollador Full Stack'
			}
		],
		siteName: 'rjoserivera'
	}}
	twitter={{ cardType: 'summary_large_image' }}
/>

<style>
	.skip {
		position: absolute;
		left: var(--gutter);
		top: -4rem;
		z-index: 50;
		padding: 0.75rem 1rem;
		background: var(--ink);
		color: var(--ground);
		font-weight: 600;
		border-radius: 2px;
	}
	.skip:focus {
		top: 0.75rem;
	}
</style>
