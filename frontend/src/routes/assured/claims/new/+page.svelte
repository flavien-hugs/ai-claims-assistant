<script lang="ts">
	import type { PageProps } from './$types';
	let { form }: PageProps = $props();
</script>

<section class="page-wrap narrow-wrap">
	<a class="back-link" href="/assured/claims">← Mes dossiers</a>
	<header class="page-heading"><p class="eyebrow">Nouvelle déclaration · étape 1 sur 2</p><h1>Que s’est-il passé ?</h1><p>Racontez l’incident avec vos mots. Vous pourrez joindre vos photos et un vocal une fois le brouillon créé.</p></header>
	{#if form?.error}<div class="notice error" role="alert">{form.error}</div>{/if}
	<form method="POST" class="card panel form-grid">
		<div class="field"><label for="claim_type">Type de sinistre</label><select id="claim_type" name="claim_type" value={form?.claim_type ?? 'OTHER'}><option value="OTHER">Autre type de sinistre</option><option value="AUTO">Accident automobile</option><option value="PROPERTY">Dégât matériel ou au logement</option><option value="HEALTH">Sinistre lié à la santé</option></select></div>
		<div class="field"><label for="description">Votre récit <span aria-hidden="true">*</span></label><textarea id="description" name="description" required minlength="5" maxlength="10000" placeholder="Décrivez ce qui s’est passé, où et quand…">{form?.description ?? ''}</textarea><small>Vous pouvez préciser le lieu et la date dans votre récit. Écrivez simplement, comme vous le raconteriez à un gestionnaire.</small></div>
		<div class="notice">Vous pourrez aussi enregistrer une note vocale et ajouter des justificatifs après la création du brouillon. Le microphone ne sera sollicité qu’après votre action.</div>
		<div class="action-row"><button class="button" type="submit">Créer mon brouillon <span aria-hidden="true">→</span></button><a class="button secondary" href="/assured/claims">Annuler</a></div>
	</form>
	<p class="privacy-note">La déclaration est envoyée à l’API métier et n’est pas conservée si le serveur ne la confirme pas.</p>
</section>

<style>
	.narrow-wrap { max-width: 760px; }
	.back-link { display: inline-block; margin-bottom: 26px; color: var(--teal); font-weight: 700; text-decoration: none; }
	.page-heading { margin-bottom: 24px; }
	.page-heading p:not(.eyebrow) { color: var(--muted); }
	.panel { gap: 20px; }
	.privacy-note { color: var(--muted); font-size: .82rem; }
</style>
