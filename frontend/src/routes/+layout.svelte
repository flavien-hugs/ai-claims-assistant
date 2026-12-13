<script lang="ts">
	import { page } from '$app/state';
	import type { LayoutProps } from './$types';
	import './app.css';

	let { children }: LayoutProps = $props();
	let path = $derived(page.url.pathname);
	let insured = $derived(path.startsWith('/assured'));
</script>

<svelte:head>
	<title>AI Claims Assistant</title>
	<meta
		name="description"
		content="Déclarez et suivez un sinistre. Les informations préparées par l’IA restent à vérifier par un gestionnaire."
	/>
</svelte:head>

<div class="app-shell">
	<header class="topbar">
		<a class="brand" href="/" aria-label="AI Claims Assistant, accueil">
			<span class="brand-mark" aria-hidden="true">A</span>
			<span>AI Claims <strong>Assistant</strong></span>
		</a>
		<nav aria-label="Navigation principale">
			<a href="/assured/claims">Mes dossiers</a>
			<a href="/manager/claims">Espace gestionnaire</a>
		</nav>
		<a class="signin-link" href="/login">Se connecter <span aria-hidden="true">↗</span></a>
	</header>

	<main id="main-content">{@render children()}</main>

	{#if insured}
		<nav class="mobile-tabs" aria-label="Navigation assuré">
			<a href="/assured/claims" aria-current={path === '/assured/claims' ? 'page' : undefined}>Mes dossiers</a>
			<a href="/assured/claims/new" aria-current={path.endsWith('/new') ? 'page' : undefined}>Déclarer</a>
			<a href="/login">Compte</a>
		</nav>
	{/if}

	<footer class="site-footer">
		<span>AI Claims Assistant</span>
		<span>Vos dossiers restent examinés par une personne.</span>
	</footer>
</div>
