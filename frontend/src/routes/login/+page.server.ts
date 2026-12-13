import { fail, redirect } from '@sveltejs/kit';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request, fetch }) => {
		const form = await request.formData();
		const email = String(form.get('email') ?? '').trim();
		const password = String(form.get('password') ?? '');
		if (!email || !password) return fail(400, { error: 'Saisissez votre adresse e-mail et votre mot de passe.', email });

		let response: Response;
		try {
			response = await fetch('/api/backend/auth/login', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
				body: JSON.stringify({ email, password })
			});
		} catch {
			return fail(503, { error: 'Le service de connexion ne répond pas. Réessayez plus tard.', email });
		}
		if (!response.ok) {
			const payload = (await response.json().catch(() => ({}))) as { detail?: string };
			return fail(response.status, { error: payload.detail ?? 'Connexion impossible. Vérifiez vos identifiants.', email });
		}
		throw redirect(303, '/assured/claims');
	}
};
