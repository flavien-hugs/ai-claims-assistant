import { ApiError, apiRequest, collection } from '#lib/api/client.js';
import type { ClaimDetail, ClaimDocument, TimelineEntry } from '#lib/api/types.js';
import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

type Assessment = { summary?: string; confidence?: number; extracted_data?: Record<string, unknown>; findings?: unknown[] };

export const load: PageServerLoad = async ({ fetch, params }) => {
	const claimId = encodeURIComponent(params.id);
	try {
		const [claim, documentsResult, timelineResult, assessmentResult] = await Promise.all([
			apiRequest<ClaimDetail>(fetch, `manager/claims/${claimId}`),
			apiRequest<ClaimDocument[] | { items?: ClaimDocument[] }>(fetch, `claims/${claimId}/documents`).catch(() => []),
			apiRequest<TimelineEntry[] | { items?: TimelineEntry[] }>(fetch, `claims/${claimId}/timeline`).catch(() => []),
			apiRequest<Assessment | null>(fetch, `manager/claims/${claimId}/ai-assessments`).catch(() => null)
		]);
		return { claim, documents: collection(documentsResult), timeline: collection(timelineResult), assessment: assessmentResult, error: '' };
	} catch (cause) {
		return { claim: null, documents: [], timeline: [], assessment: null, error: cause instanceof ApiError ? cause.message : 'Impossible de charger ce dossier.' };
	}
};

export const actions: Actions = {
	startReview: async ({ fetch, params }) => {
		const response = await fetch(`/api/backend/manager/claims/${encodeURIComponent(params.id)}/start-review`, { method: 'POST' });
		if (!response.ok) return fail(response.status, { error: await responseError(response, 'Impossible de démarrer la revue.') });
		return { success: 'Revue démarrée.' };
	},
	requestInformation: async ({ request, fetch, params }) => {
		const form = await request.formData();
		const message = String(form.get('message') ?? '').trim();
		if (message.length < 5) return fail(400, { error: 'Précisez le complément attendu.', message });
		const response = await fetch(`/api/backend/manager/claims/${encodeURIComponent(params.id)}/request-information`, {
			method: 'POST', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': crypto.randomUUID() }, body: JSON.stringify({ message })
		});
		if (!response.ok) return fail(response.status, { error: await responseError(response, 'Impossible de demander un complément.'), message });
		return { success: 'Demande de complément envoyée à l’assuré.' };
	},
	decision: async ({ request, fetch, params }) => {
		const form = await request.formData();
		const decision = String(form.get('decision') ?? '');
		const reason = String(form.get('reason') ?? '').trim();
		if (!['APPROVED', 'REJECTED', 'NEEDS_MORE_INFORMATION'].includes(decision) || reason.length < 5) {
			return fail(400, { error: 'Choisissez une décision humaine et indiquez un motif.', reason, decision });
		}
		const response = await fetch(`/api/backend/manager/claims/${encodeURIComponent(params.id)}/decision`, {
			method: 'POST', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': crypto.randomUUID() }, body: JSON.stringify({ decision, reason })
		});
		if (!response.ok) return fail(response.status, { error: await responseError(response, 'La décision n’a pas été enregistrée.'), reason, decision });
		return { success: 'Décision humaine enregistrée.' };
	}
};

async function responseError(response: Response, fallback: string): Promise<string> {
	const payload = (await response.json().catch(() => ({}))) as { detail?: string };
	return payload.detail ?? fallback;
}
