<script lang="ts">
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
	const labels: Record<string, string> = {
		DRAFT: 'Brouillon', SUBMITTED: 'Transmis', PROCESSING: 'En préparation',
		INFORMATION_REQUIRED: 'Complément demandé', READY_FOR_REVIEW: 'À examiner',
		UNDER_REVIEW: 'En cours d’examen', DECISION_RECORDED: 'Décision enregistrée', CLOSED: 'Clôturé'
	};
</script>

<section class="page-wrap">
	<header class="page-heading">
		<p class="eyebrow">Mon espace assuré</p>
		<div class="section-title"><div><h1>Mes dossiers</h1><p>Retrouvez leur état et la prochaine étape.</p></div><a class="button" href="/assured/claims/new">Déclarer un sinistre <span aria-hidden="true">→</span></a></div>
	</header>

	{#if data.error}
		<div class="notice error" role="alert"><strong>Vos dossiers n’ont pas pu être chargés.</strong><br />{data.error}<br /><a href="/login">Vérifier la connexion</a> ou réessayer dans un instant.</div>
	{:else if data.claims.length === 0}
		<div class="card empty-state"><p class="eyebrow">Tout commence ici</p><h2>Aucun dossier pour le moment</h2><p>Si vous avez subi un sinistre, vous pouvez commencer une déclaration.</p><a class="button" href="/assured/claims/new">Commencer ma déclaration</a></div>
	{:else}
		<div class="list" aria-label="Liste de vos dossiers">
			{#each data.claims as claim (claim.id)}
				<a class="card list-card" href={`/assured/claims/${encodeURIComponent(claim.id)}`}>
					<div><h2>{claim.claim_type.replaceAll('_', ' ')}</h2><p>{claim.reference ?? `Dossier ${claim.id}`} · Mis à jour le {new Date(claim.updated_at ?? claim.created_at).toLocaleDateString('fr-FR')}</p></div>
					<span class:good={['CLOSED','DECISION_RECORDED'].includes(claim.status)} class="status">{labels[claim.status] ?? claim.status}</span>
				</a>
			{/each}
		</div>
	{/if}
</section>
