import { apiClient } from "@/lib/axios";
import type { WorkflowSubmission,workflowSubmissionResponse, WorkflowResult } from "../types/workflow.types";
import type { projectInput } from "../schemas/workflow.schema";

export async function startWorkflow(
    input: projectInput
): Promise<WorkflowSubmission> {
    const response = await apiClient.post<WorkflowSubmission>("/workflow/run", input);
    return response.data;


}

export async function getWorkflowStatus(workflowId: string, signal?: AbortSignal) : Promise<workflowSubmissionResponse>{
 
    const response = await apiClient.get<workflowSubmissionResponse>(
        `/workflow/status/${workflowId}`,
        {signal});
    return response.data;
}

export async function getWorkflowResult(
    workflowId: string,
    signal?: AbortSignal
): Promise<WorkflowResult> {

    const response =
        await apiClient.get<WorkflowResult>(
            `/workflow/${encodeURIComponent(workflowId)}`,
            { signal }
        );

    return response.data;
}