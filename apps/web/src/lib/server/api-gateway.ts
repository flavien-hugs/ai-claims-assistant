import { API_BASE_URL } from '$app/env/private';
import type { RequestEvent } from '@sveltejs/kit';

const accessCookie = 'claims_access';
const refreshCookie = 'claims_refresh';
const safeToRetry = new Set(['GET', 'HEAD', 'OPTIONS']);

type TokenResponse = {
	access_token?: string;
	refresh_token?: string;
	expires_in?: number;
};

function cookieOptions(event: RequestEvent, maxAge = 60 * 60 * 24 * 7) {
	return {
		httpOnly: true,
		secure: event.url.protocol === 'https:',
		sameSite: 'lax' as const,
		path: '/',
		maxAge
	};
}

function accessMaxAge(expiresIn?: number): number {
	return Number.isFinite(expiresIn) && expiresIn! > 0
		? Math.min(Math.floor(expiresIn!), 60 * 60 * 24 * 7)
		: 15 * 60;
}

function apiBase(): string {
	return (API_BASE_URL || 'http://127.0.0.1:8000/api/v1').replace(/\/$/, '');
}

function jsonError(status: number, title: string, detail: string): Response {
	return Response.json({ status, title, detail }, { status });
}

async function refresh(event: RequestEvent): Promise<string | null> {
	const token = event.cookies.get(refreshCookie);
	if (!token) return null;
	try {
		const response = await event.fetch(`${apiBase()}/auth/refresh`, {
			method: 'POST',
			headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' }
		});
		if (!response.ok) return null;
		const result = (await response.json()) as TokenResponse;
		if (!result.access_token) return null;
		event.cookies.set(accessCookie, result.access_token, cookieOptions(event, accessMaxAge(result.expires_in)));
		if (result.refresh_token) {
			event.cookies.set(refreshCookie, result.refresh_token, cookieOptions(event));
		}
		return result.access_token;
	} catch {
		return null;
	}
}

export async function proxyToApi(event: RequestEvent): Promise<Response> {
	const method = event.request.method.toUpperCase();
	const path = event.params.path?.split('/').filter(Boolean).map(encodeURIComponent).join('/') ?? '';
	const target = `${apiBase()}/${path}${event.url.search}`;
	const isLogin = path === 'auth/login' && method === 'POST';
	const isLogout = path === 'auth/logout' && method === 'POST';
	const options = cookieOptions(event);

	if (!isLogin && !isLogout) {
		const origin = event.request.headers.get('origin');
		if (!safeToRetry.has(method) && origin && origin !== event.url.origin) {
			return jsonError(403, 'Requête refusée', 'La requête doit provenir de cette application.');
		}
	}

	let access = event.cookies.get(accessCookie);
	if (path === 'auth/refresh') {
		access = event.cookies.get(refreshCookie);
	}
	if (!isLogin && !access) {
		return jsonError(401, 'Connexion requise', 'Connectez-vous pour accéder à cette ressource.');
	}

	const forward = async (bearer: string | undefined) => {
		const headers = new Headers(event.request.headers);
		headers.delete('cookie');
		headers.delete('host');
		headers.delete('content-length');
		if (bearer) headers.set('authorization', `Bearer ${bearer}`);
		else headers.delete('authorization');
		const body = ['GET', 'HEAD'].includes(method) ? undefined : await event.request.arrayBuffer();
		return event.fetch(target, { method, headers, body, redirect: 'manual' });
	};

	let upstream: Response;
	try {
		upstream = await forward(access);
		if (upstream.status === 401 && !isLogin && !isLogout && safeToRetry.has(method)) {
			const refreshed = await refresh(event);
			if (refreshed) upstream = await forward(refreshed);
		}
	} catch {
		return jsonError(503, 'API indisponible', 'Le serveur métier ne répond pas. Réessayez plus tard.');
	}

	if (isLogin && upstream.ok) {
		let tokens: TokenResponse;
		try {
			tokens = (await upstream.clone().json()) as TokenResponse;
		} catch {
			return jsonError(502, 'Contrat de connexion invalide', 'L’API doit renvoyer access_token et refresh_token.');
		}
		if (!tokens.access_token || !tokens.refresh_token) {
			return jsonError(502, 'Contrat de connexion invalide', 'L’API doit renvoyer access_token et refresh_token.');
		}
		event.cookies.set(accessCookie, tokens.access_token, cookieOptions(event, accessMaxAge(tokens.expires_in)));
		event.cookies.set(refreshCookie, tokens.refresh_token, options);
		return Response.json({ authenticated: true }, { status: upstream.status });
	}

	if (isLogout) {
		event.cookies.delete(accessCookie, { path: '/' });
		event.cookies.delete(refreshCookie, { path: '/' });
		if (upstream.ok || upstream.status === 401) return new Response(null, { status: 204 });
	}

	const responseHeaders = new Headers(upstream.headers);
	responseHeaders.delete('set-cookie');
	responseHeaders.delete('content-encoding');
	responseHeaders.delete('content-length');
	return new Response(upstream.body, {
		status: upstream.status,
		statusText: upstream.statusText,
		headers: responseHeaders
	});
}
