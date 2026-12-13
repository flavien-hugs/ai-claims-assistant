<script lang="ts">
	import VoiceRecorder from '#lib/components/VoiceRecorder.svelte';
	import type { PageProps } from './$types';
	let { data, form }: PageProps = $props();
	const labels: Record<string, string> = {
		DRAFT: 'Brouillon', SUBMITTED: 'Transmis', PROCESSING: 'En préparation', INFORMATION_REQUIRED: 'Complément demandé',
		READY_FOR_REVIEW: 'À examiner', UNDER_REVIEW: 'En cours d’examen', DECISION_RECORDED: 'Décision enregistrée', CLOSED: 'Clôturé'
	};
</script>

<section class="page-wrap">
	<a class="back-link" href="/assured/claims">← Mes dossiers</a>
	{#if data.error || !data.claim}
		<div class="notice error" role="alert">{data.error || 'Ce dossier ne peut pas être affiché.'}</div>
	{:else}
		<header class="page-heading claim-heading">
			<div><p class="eyebrow">{data.claim.reference ?? `Dossier ${data.claim.id}`}</p><h1>{data.claim.claim_type.replaceAll('_', ' ')}</h1><p>Déclaré le {new Date(data.claim.created_at).toLocaleDateString('fr-FR')}</p></div>
			<span class="status">{labels[data.claim.status] ?? data.claim.status}</span>
		</header>
		{#if form?.submitError}<div class="notice error" role="alert">{form.submitError}</div>{/if}
		{#if form?.submitted}<div class="notice success" role="status">Déclaration soumise. Le statut affiché vient de l’API.</div>{/if}
		<div class="split">
			<div class="main-stack">
				<section class="card panel"><div class="section-title"><h2>Votre récit</h2><span class="muted">Déclaration</span></div><p>{data.claim.description}</p>
					{#if data.claim.status === 'DRAFT'}<form method="POST" action="?/submit"><button class="button" type="submit">Envoyer ma déclaration</button></form>{/if}
				</section>
				<section class="card panel"><div class="section-title"><h2>Vos justificatifs</h2><span class="muted">{data.documents.length} pièce(s)</span></div>
					{#if form?.uploadError}<div class="notice error" role="alert">{form.uploadError}</div>{/if}
					{#if form?.uploaded}<div class="notice success" role="status">Pièce transmise : {form.uploaded}</div>{/if}
					{#if data.documents.length}
						<div class="list">
							{#each data.documents as document (document.id)}
								<article class="document-card"><div class="document-copy"><strong>{document.filename}</strong><small>{document.status} · {Math.ceil(document.size_bytes / 1024)} Ko</small></div><a class="button secondary small-button" href={`/api/backend/documents/${encodeURIComponent(document.id)}/download`}>Télécharger</a>
									{#if document.transcript}<div class="transcript"><strong>Transcription · suggestion IA à vérifier</strong><p>{document.transcript.text}</p><small>Source : audio · {document.transcript.language ?? 'langue non détectée'}</small></div>{:else if document.content_type.startsWith('audio/')}<p class="muted">Transcription en attente ou indisponible. Le vocal original reste au dossier.</p>{/if}
								</article>
							{/each}
						</div>
					{:else}<p class="muted">Aucune pièce n’a encore été transmise.</p>{/if}
					<hr class="divider" />
					<form method="POST" action="?/upload" enctype="multipart/form-data" class="upload-form">
						<div class="field"><label for="file">Ajouter une photo ou un document</label><input id="file" name="file" type="file" accept="image/*,.pdf" capture="environment" required /><small>La caméra est proposée par le navigateur lorsqu’elle est disponible ; le choix des fichiers reste possible.</small></div>
						<button class="button tertiary" type="submit">Joindre la pièce</button>
					</form>
					<hr class="divider" />
					<VoiceRecorder claimId={data.claim.id} />
				</section>
			</div>
			<aside class="card panel"><p class="eyebrow">Prochaine étape</p><h2>Une personne examinera le dossier.</h2><p class="muted">L’analyse automatique peut préparer les éléments, mais ne prend pas la décision.</p>
				{#if data.timeline.length}<hr class="divider" /><h3>Historique</h3><ol class="timeline">{#each data.timeline as item (item.id)}<li><span><strong>{item.action}</strong><br />{new Date(item.created_at).toLocaleString('fr-FR')}{#if item.actor_label} · {item.actor_label}{/if}</span></li>{/each}</ol>{/if}
			</aside>
		</div>
	{/if}
</section>

<style>
	.back-link { display: inline-block; margin-bottom: 24px; color: var(--teal); font-weight: 700; text-decoration: none; }
	.claim-heading { display: flex; justify-content: space-between; align-items: end; gap: 18px; }
	.claim-heading h1 { margin-bottom: 10px; }.claim-heading p:not(.eyebrow) { color: var(--muted); margin-bottom: 0; }
	.main-stack { display: grid; gap: 18px; }.main-stack .panel > p { white-space: pre-wrap; }
	.document-card { padding: 16px; border: 1px solid var(--line); border-radius: 14px; display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 12px; }
	.document-copy strong, .document-copy small { display: block; }.document-copy small { color: var(--muted); margin-top: 4px; }
	.document-card .transcript, .document-card > p { grid-column: 1 / -1; }
	.document-card .transcript small { display: block; margin-top: 8px; color: var(--muted); }
	.small-button { min-height: 38px; padding: 0 12px; font-size: .83rem; }
	.upload-form { display: flex; align-items: end; gap: 12px; }.upload-form .field { flex: 1; }
	@media (max-width: 720px) { .claim-heading { align-items: start; flex-direction: column; }.upload-form { align-items: stretch; flex-direction: column; } }
</style>
