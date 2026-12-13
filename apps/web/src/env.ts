import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	API_BASE_URL: {
		schema: (value) => {
			const configured = value || 'http://127.0.0.1:8000/api/v1';
			try {
				return new URL(configured).toString().replace(/\/$/, '');
			} catch {
				throw new Error('API_BASE_URL doit être une URL absolue valide');
			}
		}
	}
});
