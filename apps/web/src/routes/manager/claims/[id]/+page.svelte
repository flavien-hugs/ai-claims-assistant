<script lang="ts">
	import type { PageProps } from './$types';
	let { data, form }: PageProps = $props();
</script>

<section class="page-wrap">
	<a class="back-link" href="/manager/claims">← Retour à la file</a>
	{#if data.error || !data.claim}
		<div class="notice error" role="alert">{data.error || 'Ce dossier ne peut pas être affiché.'}</div>
	{:else}
		<header class="page-heading claim-heading"><div><p class="eyebrow">{data.claim.reference ?? data.claim.id} · {data.claim.claimant_id}</p><h1>{data.claim.claim_type.replaceAll('_', ' ')}</h1><p>Déclaré le {new Date(data.claim.created_at).toLocaleDateString('fr-FR')}</p></div><span class="status">{data.claim.status.replaceAll('_', ' ')}</span></header>
		{#if form?.error}<div class="notice error" role="alert">{form.error}</div>{/if}
		{#if form?.success}<div class="notice success" role="status">{form.success}</div>{/if}
		<div class="review-grid">
			<div class="review-main">
				<section class="card panel"><div class="section-title"><div><p class="eyebrow">Déclaration assurée</p><h2>Récit et informations</h2></div><form method="POST" action="?/startReview"><button class="button secondary" type="submit">Démarrer la revue</button></form></div><p class="claim-text">{data.claim.description}</p></section>
				<section class="card panel"><div class="section-title"><div><p class="eyebrow">Pièces transmises</p><h2>Justificatifs</h2></div><span class="muted">{data.documents.length} pièce(s)</span></div>
					{#if data.documents.length}<div class="list">{#each data.documents as document (document.id)}<article class="doc-row"><div><strong>{document.filename}</strong><small>{document.status} · {document.content_type}</small></div><a class="button secondary small-button" href={`/api/backend/documents/${encodeURIComponent(document.id)}/download`}>Télécharger</a>
							{#if document.content_type.startsWith('audio/')}<audio controls preload="none" src={`/api/backend/documents/${encodeURIComponent(document.id)}/download`} aria-label={`Écouter ${document.filename}`}></audio>{/if}
							{#if document.transcript}<div class="transcript"><strong>Transcription · suggestion à vérifier</strong><p>{document.transcript.text}</p><small>Source liée : {document.transcript.source_document_id} · {document.transcript.language ?? 'langue non détectée'}</small></div>{:else if document.content_type.startsWith('audio/')}<p class="muted">Transcription en attente ou indisponible. L’audio original reste accessible pour la revue.</p>{/if}
						</article>{/each}</div>{:else}<p class="muted">Aucune pièce n’est disponible depuis l’API.</p>{/if}
				</section>
				<section class="card panel"><div class="section-title"><div><p class="eyebrow">Préparation automatique</p><h2>Suggestions à vérifier</h2></div></div>
					{#if data.assessment?.summary}<div class="notice">{data.assessment.summary}</div>{:else}<p class="muted">Aucune analyse disponible. La revue humaine peut commencer à partir des informations reçues.</p>{/if}
					{#if data.assessment?.extracted_data}<dl class="data-list">{#each Object.entries(data.assessment.extracted_data) as [key, value]}<div><dt>{key.replaceAll('_', ' ')}</dt><dd>{String(value)}</dd></div>{/each}</dl>{/if}
					<p class="muted small-copy">Les corrections des données extraites nécessitent un contrat backend qui n’est pas encore défini. Aucune valeur n’est présentée comme validée par défaut.</p>
				</section>
			</div>
			<aside class="review-actions">
				<section class="card panel"><p class="eyebrow">Demander un complément</p><h2>Que manque-t-il ?</h2><form method="POST" action="?/requestInformation" class="form-grid"><div class="field"><label for="message">Message à l’assuré</label><textarea id="message" name="message" required minlength="5" placeholder="Ex. Merci d’ajouter le devis de réparation…">{form?.message ?? ''}</textarea></div><button class="button secondary" type="submit">Envoyer le complément</button></form></section>
				<section class="card panel decision-panel"><p class="eyebrow">Décision du gestionnaire</p><h2>Vous restez décisionnaire.</h2><p class="muted">La décision doit être motivée et est transmise au backend pour traçabilité.</p><form method="POST" action="?/decision" class="form-grid"><div class="field"><label for="decision">Décision</label><select id="decision" name="decision" required value={form?.decision ?? ''}><option value="" disabled>Choisir une décision</option><option value="APPROVED">Accepter</option><option value="REJECTED">Refuser</option><option value="NEEDS_MORE_INFORMATION">Demander un complément</option></select></div><div class="field"><label for="reason">Motif</label><textarea id="reason" name="reason" required minlength="5">{form?.reason ?? ''}</textarea></div><button class="button" type="submit">Enregistrer ma décision</button></form></section>
				{#if data.timeline.length}<section class="card panel"><p class="eyebrow">Historique</p><h2>Actions du dossier</h2><ol class="timeline">{#each data.timeline as entry (entry.id)}<li><span><strong>{entry.action}</strong><br />{new Date(entry.created_at).toLocaleString('fr-FR')}</span></li>{/each}</ol></section>{/if}
			</aside>
		</div>
	{/if}
</section>

<style>
	.back-link { display: inline-block; margin-bottom: 24px; color: var(--teal); font-weight: 700; text-decoration: none; }
	.claim-heading { display: flex; justify-content: space-between; align-items: end; gap: 16px; }
	.claim-heading h1 { margin-bottom: 8px; }.claim-heading p:not(.eyebrow) { color: var(--muted); margin-bottom: 0; }
	.review-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(300px, .8fr); gap: 18px; align-items: start; }
	.review-main, .review-actions { display: grid; gap: 18px; }.review-actions { position: sticky; top: 18px; }
	.claim-text { white-space: pre-wrap; }.doc-row { padding: 16px; display: grid; grid-template-columns: 1fr auto; gap: 12px; align-items: center; border: 1px solid var(--line); border-radius: 14px; }
	.doc-row strong, .doc-row small { display: block; }.doc-row small { margin-top: 4px; color: var(--muted); }
	.doc-row audio, .doc-row .transcript, .doc-row > p { grid-column: 1 / -1; width: 100%; }.transcript small { display: block; margin-top: 8px; color: var(--muted); }
	.small-button { min-height: 38px; padding: 0 12px; font-size: .82rem; }
	.data-list { margin: 18px 0 0; display: grid; gap: 10px; }.data-list div { display: grid; grid-template-columns: .8fr 1.2fr; gap: 12px; padding: 9px 0; border-bottom: 1px solid var(--line); }
	.data-list dt { color: var(--muted); text-transform: capitalize; }.data-list dd { margin: 0; font-weight: 600; }.small-copy { margin: 18px 0 0; font-size: .82rem; }
	.decision-panel { border-color: #d9c59d; }.decision-panel .button { width: 100%; }
	@media (max-width: 860px) { .review-grid { grid-template-columns: 1fr; }.review-actions { position: static; } }
	@media (max-width: 720px) { .claim-heading { align-items: start; flex-direction: column; } }
</style>
