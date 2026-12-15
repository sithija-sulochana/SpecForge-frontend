export type WorkflowStatus =
    | "PENDING"
    | "QUEUED"
    | "RESUME_QUEUED"
    | "RESUMING"
    | "EXTRACTING"
    | "ANALYZING"
    | "GAP_ANALYZING"
    | "WAITING_FOR_CLARIFICATION"
    | "READY_FOR_SRS"
    | "GENERATING_SRS"
    | "SRS_DRAFT_READY"
    | "REVIEWING_SRS"
    | "REVISING_SRS"
    | "SRS_REVIEWED"
    | "HUMAN_REVIEW_REQUIRED"
    | "FAILED";
    
export interface WorkflowSubmission {
    workflowId: string;
    status: WorkflowStatus;
}

export interface workflowSubmissionResponse{
    workflowId: string;
    projectName: string | null;
    status : WorkflowStatus;
    progress : number | null;
    message : string ;
    errorMessage : string | null;
}
export interface EvidenceReference {
    evidenceId: string;
    sourceQuote: string;
}

export interface RequirementItem {

    id: string;

    title: string;

    description: string;

    type: string;

    priority: string;

    confidence: number;

    sourceQuote: string;

    source: string;

    evidenceReferences: EvidenceReference[];
}

export interface ExtractionResult {

    projectName: string;

    actors: string[];

    requirements: RequirementItem[];

    assumptions: string[];

    openQuestions: string[];
}
export interface RequirementGap {

    gapId: string;

    requirementIds: string[];

    type: string;

    severity: string;

    description: string;

    reason: string;

    clarificationQuestion: string;

    blocking: boolean;

    confidence: number;
}

export interface GapAnalysisResult {

    projectName: string;

    gaps: RequirementGap[];

    requiresClarification: boolean;
}
export interface StageExecutionMetric {

    stage: string;

    startedAt: string;

    durationMs: number;

    successful: boolean;

    errorMessage: string | null;
}