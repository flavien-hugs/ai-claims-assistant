import { ApiError, apiRequest, collection } from '#lib/api/client.js';
import type { ClaimDetail, ClaimDocument, TimelineEntry } from '#lib/api/types.js';
import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ fetch, params }) => {
	const claimId = encodeURIComponent(params.id);
	try {
		const [claim, timelineResult, documentResult] = await Promise.all([
			apiRequest<ClaimDetail>(fetch, `claims/${claimId}`),
			apiRequest<TimelineEntry[] | { items?: TimelineEntry[] }>(fetch, `claims/${claimId}/timeline`).catch(() => []),
			apiRequest<ClaimDocument[] | { items?: ClaimDocument[] }>(fetch, `claims/${claimId}/documents`).catch(() => [])
		]);
		return { claim, timeline: collection(timelineResult), documents: collection(documentResult), error: '' };
	} catch (cause) {
		return { claim: null, timeline: [], documents: [], error: cause instanceof ApiError ? cause.message : 'Impossible de charger ce dossier.' };
	}
};

export const actions: Actions = {
	submit: async ({ fetch, params }) => {
		const response = await fetch(`/api/backend/claims/${encodeURIComponent(params.id)}/submit`, {
			method: 'POST',
			headers: { 'Idempotency-Key': crypto.randomUUID(), Accept: 'application/json' }
		});
		if (!response.ok) {
			const payload = (await response.json().catch(() => ({}))) as { detail?: string };
			return fail(response.status, { submitError: payload.detail ?? 'La déclaration n’a pas été soumise.' });
		}
		return { submitted: true };
	},
	upload: async ({ request, fetch, params }) => {
		const incoming = await request.formData();
		const file = incoming.get('file');
		if (!(file instanceof File) || file.size === 0) return fail(400, { uploadError: 'Choisissez une pièce à transmettre.' });
		const body = new FormData();
		body.append('file', file, file.name);
		const response = await fetch(`/api/backend/claims/${encodeURIComponent(params.id)}/documents`, {
			method: 'POST', body, headers: { 'Idempotency-Key': crypto.randomUUID() }
		});
		if (!response.ok) {
			const payload = (await response.json().catch(() => ({}))) as { detail?: string };
			return fail(response.status, { uploadError: payload.detail ?? 'La pièce n’a pas été acceptée par le serveur.' });
		}
		return { uploaded: file.name };
	}
};
