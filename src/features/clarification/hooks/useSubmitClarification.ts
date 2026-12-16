import {
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import {
    submitClarification,
    type ClarificationRequest
} from "../api/clarification.api";

import type {
    WorkflowStatusResponse
} from "@/features/workflow/types/workflow.types";

export function useSubmitClarification(workflowId: string){
    const queryClient = useQueryClient();
    const statusKey = ["workflow", workflowId, "status"];
    return useMutation({
        mutationFn: (request:ClarificationRequest) => submitClarification(workflowId, request),
        retry: false,
        onSuccess: async (submission) => {
            await queryClient.cancelQueries({ queryKey: statusKey });
            queryClient.setQueryData<WorkflowStatusResponse>(statusKey, previous => {
                if(!previous){
                    return undefined;
                }
                return {
                    ...previous,
                    status: submission.status,
                    progress: 0,
                    message:
                            "Clarification accepted. Resuming workflow.",

                    errorMessage: null
                }
            });
            await queryClient.cancelQueries({ queryKey: ["workflow", workflowId, "result"] });
            await queryClient.removeQueries({ queryKey: ["workflow", workflowId, "result"] });
            await queryClient.invalidateQueries({ queryKey: statusKey });
        }
    })
}