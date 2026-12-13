import { fail, redirect } from '@sveltejs/kit';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request, fetch }) => {
		const form = await request.formData();
		const description = String(form.get('description') ?? '').trim();
		const claim_type = String(form.get('claim_type') ?? 'OTHER');
		if (description.length < 5) return fail(400, { error: 'Racontez-nous les faits en quelques mots (5 caractères minimum).', description, claim_type });
		try {
			const response = await fetch('/api/backend/claims', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'Idempotency-Key': crypto.randomUUID() },
				body: JSON.stringify({ description, claim_type })
			});
			if (!response.ok) {
				const payload = (await response.json().catch(() => ({}))) as { detail?: string };
				return fail(response.status, { error: payload.detail ?? 'La déclaration n’a pas pu être enregistrée. Réessayez.', description, claim_type });
			}
			const claim = (await response.json()) as { id?: string };
			if (!claim.id) return fail(502, { error: 'La réponse de l’API ne contient pas l’identifiant du dossier.', description, claim_type });
			throw redirect(303, `/assured/claims/${encodeURIComponent(claim.id)}`);
		} catch (cause) {
			if (cause && typeof cause === 'object' && 'status' in cause) throw cause;
			return fail(503, { error: 'Le serveur métier ne répond pas. Votre saisie est conservée dans le formulaire.', description, claim_type });
		}
	}
};
