<script lang="ts">
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<section class="page-wrap">
	<header class="page-heading"><p class="eyebrow">Espace gestionnaire</p><h1>Dossiers à examiner</h1><p>Une file de travail claire, avec l’origine des informations à portée de main.</p></header>
	{#if data.error}
		<div class="notice error" role="alert"><strong>La file n’a pas pu être chargée.</strong><br />{data.error}<br /><a href="/login">Vérifier la connexion</a> ou réessayer.</div>
	{:else if data.claims.length === 0}
		<div class="card empty-state"><p class="eyebrow">Aucune action en attente</p><h2>Votre file est à jour</h2><p>Les dossiers accessibles apparaîtront ici lorsqu’ils seront retournés par l’API.</p></div>
	{:else}
		<div class="queue card">
			<div class="queue-head"><span>ASSURÉ / RÉFÉRENCE</span><span>TYPE DE SINISTRE</span><span>ÉTAT</span><span>OUVRIR</span></div>
			{#each data.claims as claim (claim.id)}
				<a class="queue-row" href={`/manager/claims/${encodeURIComponent(claim.id)}`}><span><strong>{claim.reference ?? claim.id}</strong><small>{claim.claimant_id}</small></span><span>{claim.claim_type.replaceAll('_', ' ')}</span><span class="status">{claim.status.replaceAll('_', ' ')}</span><span aria-hidden="true" class="row-arrow">→</span></a>
			{/each}
		</div>
	{/if}
	<p class="service-note">L’accès à la file et chaque dossier est contrôlé par le backend ; le rôle affiché ne donne aucun droit en lui-même.</p>
</section>

<style>
	.queue { overflow: hidden; }
	.queue-head, .queue-row { display: grid; grid-template-columns: 1.2fr 1fr .8fr auto; gap: 18px; align-items: center; padding: 16px 20px; }
	.queue-head { color: var(--muted); background: #f2f5f0; font-size: .7rem; font-weight: 800; letter-spacing: .09em; }
	.queue-row { border-top: 1px solid var(--line); text-decoration: none; }
	.queue-row:hover { background: #fbfcf8; }
	.queue-row strong, .queue-row small { display: block; }.queue-row small { margin-top: 5px; color: var(--muted); }
	.queue-row .status { white-space: nowrap; }.row-arrow { color: var(--teal); font-size: 1.2rem; }
	.service-note { margin-top: 14px; color: var(--muted); font-size: .82rem; }
	@media (max-width: 720px) { .queue-head { display: none; }.queue-row { grid-template-columns: 1fr auto; gap: 8px 12px; }.queue-row > span:nth-child(2) { grid-column: 1; }.queue-row .status { grid-column: 1; }.row-arrow { grid-column: 2; grid-row: 1 / span 3; } }
</style>
