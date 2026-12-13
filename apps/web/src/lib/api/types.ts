export type ClaimStatus =
	| 'DRAFT'
	| 'SUBMITTED'
	| 'PROCESSING'
	| 'INFORMATION_REQUIRED'
	| 'READY_FOR_REVIEW'
	| 'UNDER_REVIEW'
	| 'DECISION_RECORDED'
	| 'CLOSED'
	| string;

export interface ClaimSummary {
	id: string;
	reference?: string | null;
	claim_type: string;
	status: ClaimStatus;
	claimant_id?: string;
	incident_date?: string | null;
	incident_place?: string | null;
	created_at: string;
	updated_at?: string;
}

export interface TranscriptSuggestion {
	text: string;
	status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'NEEDS_REVIEW' | string;
	source_document_id: string;
	language?: string | null;
}

export interface ClaimDocument {
	id: string;
	filename: string;
	content_type: string;
	size_bytes: number;
	status: string;
	created_at: string;
	transcript?: TranscriptSuggestion | null;
}

export interface ClaimDetail extends ClaimSummary {
	claimant_id: string;
	description: string;
	documents?: ClaimDocument[];
}

export interface TimelineEntry {
	id: string;
	action: string;
	created_at: string;
	actor_label?: string | null;
}

export interface ApiErrorBody {
	title?: string;
	detail?: string;
	code?: string;
	trace_id?: string;
}
