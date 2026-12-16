import type{ WorkflowStatus } from "@/features/workflow/types/workflow.types";


export const STOP_STATUSES = new Set<WorkflowStatus>([
     "WAITING_FOR_CLARIFICATION",

    "SRS_REVIEWED",

    "HUMAN_REVIEW_REQUIRED",

    "FAILED"
])

export function shouldStopPolling(status: WorkflowStatus): boolean {

    return STOP_STATUSES.has(status);

}