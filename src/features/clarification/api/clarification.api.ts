import { apiClient } from "@/lib/axios";

import type {
    WorkflowSubmission
} from "@/features/workflow/types/workflow.types";


export interface ClarificationAnswer {

    gapId: string;

    answer: string;
}


export interface ClarificationRequest {

    answers: ClarificationAnswer[];
}


export async function submitClarification(

    workflowId: string,

    request: ClarificationRequest

): Promise<WorkflowSubmission> {

    const response =
        await apiClient.post<WorkflowSubmission>(

            `/workflow/${encodeURIComponent(workflowId)}/clarify`,

            request

        );

    return response.data;

}