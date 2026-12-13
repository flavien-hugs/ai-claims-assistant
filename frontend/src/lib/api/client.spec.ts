import { describe, expect, it } from 'vitest';
import { ApiError, collection, errorMessage } from './client.js';

describe('API response helpers', () => {
	it('accepts array and paginated collection responses', () => {
		expect(collection([1, 2])).toEqual([1, 2]);
		expect(collection({ items: ['claim'] })).toEqual(['claim']);
		expect(collection({ results: ['claim'] })).toEqual(['claim']);
		expect(collection({})).toEqual([]);
	});

	it('maps common HTTP failures to human-readable French messages', () => {
		expect(errorMessage(401)).toContain('session a expiré');
		expect(errorMessage(403)).toContain('pas accès');
		expect(errorMessage(503)).toContain('indisponible');
	});

	it('retains API error metadata for correlation without echoing request content', () => {
		const error = new ApiError('Réessayez plus tard.', 503, 'SERVICE_UNAVAILABLE', 'trace-123');
		expect(error.status).toBe(503);
		expect(error.code).toBe('SERVICE_UNAVAILABLE');
		expect(error.traceId).toBe('trace-123');
		expect(error.message).toBe('Réessayez plus tard.');
	});
});
