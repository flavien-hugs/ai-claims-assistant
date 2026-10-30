import type { ApiErrorBody } from './types';

export class ApiError extends Error {
	constructor(
		message: string,
		readonly status: number,
		readonly code?: string,
		readonly traceId?: string
	) {
		super(message);
		this.name = 'ApiError';
	}
}

export async function apiRequest<T>(
	fetcher: typeof fetch,
	path: string,
	init: RequestInit = {}
): Promise<T> {
	const response = await fetcher(`/api/backend/${path.replace(/^\/+/, '')}`, {
		...init,
		credentials: 'same-origin',
		headers: {
			Accept: 'application/json',
			...init.headers
		}
	});

	if (!response.ok) {
		let body: ApiErrorBody = {};
		try {
			body = (await response.json()) as ApiErrorBody;
		} catch {
			// The gateway can return a plain HTTP error from an upstream service.
		}
		throw new ApiError(
			body.detail ?? body.title ?? errorMessage(response.status),
			response.status,
			body.code,
			body.trace_id
		);
	}

	if (response.status === 204) return undefined as T;
	return (await response.json()) as T;
}

export function errorMessage(status: number): string {
	if (status === 401) return 'Votre session a expiré. Reconnectez-vous pour continuer.';
	if (status === 403) return 'Vous n’avez pas accès à ce dossier.';
	if (status === 404) return 'Ce dossier est introuvable ou n’est plus accessible.';
	if (status === 422) return 'Vérifiez les informations saisies puis réessayez.';
	if (status === 503 || status === 502) return 'Le service est momentanément indisponible. Vos informations saisies restent à l’écran.';
	return 'Une erreur est survenue. Réessayez dans un instant.';
}

export function collection<T>(value: T[] | { items?: T[]; results?: T[] }): T[] {
	if (Array.isArray(value)) return value;
	return value.items ?? value.results ?? [];
}
