<script lang="ts">
	import type { PageProps } from './$types';
	let { form }: PageProps = $props();
</script>

<section class="page-wrap login-wrap">
	<div class="login-aside">
		<p class="eyebrow">Votre espace, en toute simplicité</p>
		<h1>Le bon endroit pour faire le point.</h1>
		<p class="muted">Déclarez un sinistre, retrouvez les pièces transmises et suivez les prochaines étapes.</p>
		<div class="human-note"><span class="human-icon">✓</span><span><strong>Une revue humaine</strong><small>Les suggestions automatiques restent à vérifier.</small></span></div>
	</div>
	<div class="login-card card">
		<p class="eyebrow">Connexion sécurisée</p>
		<h2>Bienvenue</h2>
		<p class="muted">Connectez-vous pour accéder à vos dossiers.</p>
		{#if form?.error}<div class="notice error" role="alert">{form.error}</div>{/if}
		<form method="POST" class="form-grid">
			<div class="field"><label for="email">Adresse e-mail</label><input id="email" name="email" type="email" autocomplete="username" required value={form?.email ?? ''} /></div>
			<div class="field"><label for="password">Mot de passe</label><input id="password" name="password" type="password" autocomplete="current-password" required /></div>
			<button class="button" type="submit">Se connecter <span aria-hidden="true">→</span></button>
		</form>
		<p class="login-foot">La connexion nécessite l’API d’authentification, qui n’est pas encore implémentée dans le backend.</p>
	</div>
</section>

<style>
	.login-wrap { min-height: 560px; display: grid; grid-template-columns: 1fr minmax(330px, 440px); align-items: center; gap: clamp(32px, 8vw, 100px); }
	.login-aside h1 { max-width: 580px; font-size: clamp(2.25rem, 5vw, 4.1rem); }
	.login-aside > p:not(.eyebrow) { max-width: 500px; }
	.login-card { padding: clamp(24px, 4vw, 38px); }
	.login-card h2 { margin-bottom: 7px; }
	.login-card > p.muted { margin-bottom: 24px; }
	.login-card .notice { margin-bottom: 18px; }
	.login-foot { margin: 20px 0 0; color: var(--muted); font-size: .8rem; line-height: 1.55; }
	.human-note { display: flex; align-items: center; gap: 12px; margin-top: 28px; padding: 16px; background: #e9eee8; border-radius: 14px; width: fit-content; }
	.human-icon { width: 34px; height: 34px; display: grid; place-items: center; border-radius: 10px; background: var(--teal); color: white; }
	.human-note strong, .human-note small { display: block; }.human-note small { margin-top: 4px; color: var(--muted); }
	@media (max-width: 720px) { .login-wrap { min-height: 0; grid-template-columns: 1fr; gap: 24px; } .login-aside h1 { font-size: 2.2rem; } }
</style>
