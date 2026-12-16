export type WorkflowStatus =
    | "PENDING"
    | "QUEUED"
    | "EXTRACTING"
    | "ANALYZING"
    | "GAP_ANALYZING"
    | "WAITING_FOR_CLARIFICATION"
    | "READY_FOR_SRS"
    | "GENERATING_SRS"
    | "SRS_DRAFT_READY"
    | "REVIEWING_SRS"
    | "REVISING_SRS"
    | "RESUME_QUEUED"
    | "RESUMING"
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
export interface SrsSection {

    sectionNumber: number;

    type: string;

    title: string;

    content: string;

    requirementIds: string[];
}

export interface SrsWriterResult {

    projectName: string;

    version: string;

    sections: SrsSection[];
}

export interface WorkflowResult {

    workflowId: string;

    projectName: string | null;

    status: WorkflowStatus;

    extractionResult: ExtractionResult | null;

    analystResult: unknown;

    gapAnalysisResult: GapAnalysisResult | null;

    writerResult: SrsWriterResult | null;

    criticResult: unknown;

    revisionCount: number;

    errorMessage: string | null;

    executionMetrics?: StageExecutionMetric[];

    clarificationRound?: number;
}
export interface WorkflowStatusResponse {

    workflowId: string;

    projectName: string | null;

    status: WorkflowStatus;

    progress: number | null;

    message: string;

    errorMessage: string | null;
}