import { ApiError, apiRequest, collection } from '#lib/api/client.js';
import type { ClaimSummary } from '#lib/api/types.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ fetch }) => {
	try {
		const result = await apiRequest<ClaimSummary[] | { items?: ClaimSummary[]; results?: ClaimSummary[] }>(fetch, 'manager/claims');
		return { claims: collection(result), error: '' };
	} catch (cause) {
		return { claims: [], error: cause instanceof ApiError ? cause.message : 'Impossible de charger la file de revue.' };
	}
};
