<script lang="ts">
	import { invalidateAll } from '$app/navigation';
	let { claimId }: { claimId: string } = $props();
	let recording = $state(false);
	let uploading = $state(false);
	let message = $state('');
	let error = $state('');
	let previewUrl = $state('');
	let recorder: MediaRecorder | undefined;
	let stream: MediaStream | undefined;
	let chunks: BlobPart[] = [];

	const mimeCandidates = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg;codecs=opus', 'audio/webm'];

	async function startRecording() {
		error = '';
		message = '';
		if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
			error = 'L’enregistrement n’est pas disponible dans ce navigateur. Vous pouvez choisir un fichier audio.';
			return;
		}
		try {
			stream = await navigator.mediaDevices.getUserMedia({ audio: true });
			const mimeType = mimeCandidates.find((candidate) => MediaRecorder.isTypeSupported(candidate));
			recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
			chunks = [];
			recorder.ondataavailable = (event) => { if (event.data.size > 0) chunks.push(event.data); };
			recorder.onstop = () => {
				const blob = new Blob(chunks, { type: recorder?.mimeType || 'application/octet-stream' });
				void upload(blob);
				stream?.getTracks().forEach((track) => track.stop());
				stream = undefined;
			};
			recorder.start();
			recording = true;
		} catch (cause) {
			stream?.getTracks().forEach((track) => track.stop());
			stream = undefined;
			error = cause instanceof DOMException && cause.name === 'NotAllowedError'
				? 'Accès au microphone refusé. Choisissez un audio existant ou décrivez les faits par écrit.'
				: 'Impossible d’ouvrir le microphone. Choisissez un fichier audio ou décrivez les faits par écrit.';
		}
	}

	function stopRecording() {
		if (!recorder || recorder.state === 'inactive') return;
		recording = false;
		recorder.stop();
	}

	async function upload(blob: Blob) {
		error = '';
		uploading = true;
		const extension = blob.type.includes('mp4') ? 'm4a' : blob.type.includes('ogg') ? 'ogg' : 'webm';
		const file = new File([blob], `note-vocale.${extension}`, { type: blob.type });
		previewUrl = URL.createObjectURL(file);
		const data = new FormData();
		data.append('file', file);
		try {
			const response = await fetch(`/api/backend/claims/${encodeURIComponent(claimId)}/documents`, { method: 'POST', body: data });
			if (!response.ok) {
				const body = (await response.json().catch(() => ({}))) as { detail?: string };
				throw new Error(body.detail ?? 'Le serveur n’a pas accepté cet audio.');
			}
			message = 'Note vocale transmise. Si la transcription est activée, elle apparaîtra après le traitement.';
			await invalidateAll();
		} catch (cause) {
			error = cause instanceof Error ? cause.message : 'Envoi impossible. Réessayez.';
			URL.revokeObjectURL(previewUrl);
			previewUrl = '';
		} finally {
			uploading = false;
		}
	}

	async function uploadExisting(event: Event) {
		const input = event.currentTarget as HTMLInputElement;
		const file = input.files?.[0];
		if (!file) return;
		error = '';
		uploading = true;
		const data = new FormData();
		data.append('file', file);
		try {
			const response = await fetch(`/api/backend/claims/${encodeURIComponent(claimId)}/documents`, { method: 'POST', body: data });
			if (!response.ok) {
				const body = (await response.json().catch(() => ({}))) as { detail?: string };
				throw new Error(body.detail ?? 'Le serveur n’a pas accepté cet audio.');
			}
			message = 'Audio transmis. Si la transcription est activée, elle apparaîtra après le traitement.';
			await invalidateAll();
		} catch (cause) {
			error = cause instanceof Error ? cause.message : 'Envoi impossible. Réessayez.';
		} finally {
			uploading = false;
			input.value = '';
		}
	}
</script>

<div class="voice-box">
	<p class="eyebrow">Raconter à l’oral</p>
	<h3>Ajouter une note vocale</h3>
	<p class="muted">L’audio original est transmis comme justificatif. La transcription est une suggestion à vérifier.</p>
	<div class="action-row">
		{#if recording}
			<button class="button danger" type="button" onclick={stopRecording}>Arrêter l’enregistrement</button>
		{:else}
			<button class="button tertiary" type="button" disabled={uploading} onclick={startRecording}>● Enregistrer un vocal</button>
		{/if}
		<label class="button secondary file-button">Choisir un audio<input type="file" accept="audio/*" onchange={uploadExisting} /></label>
	</div>
	{#if uploading}<p class="notice" aria-live="polite">Envoi de la note vocale…</p>{/if}
	{#if message}<p class="notice success" role="status">{message}</p>{/if}
	{#if error}<p class="notice error" role="alert">{error}</p>{/if}
	{#if previewUrl}<audio controls src={previewUrl} aria-label="Écouter la note vocale avant l’envoi"></audio>{/if}
</div>

<style>
	.voice-box { padding: 20px; border-radius: 14px; background: #f5f7f2; }
	.voice-box h3 { margin-bottom: 7px; }
	.voice-box > p:not(.eyebrow) { font-size: .88rem; }
	.voice-box .action-row { margin: 14px 0; }
	.voice-box .notice { margin: 12px 0 0; font-size: .86rem; }
	.voice-box audio { width: 100%; margin-top: 12px; }
	.file-button { position: relative; overflow: hidden; }
	.file-button input { position: absolute; width: 1px; height: 1px; opacity: 0; }
</style>
