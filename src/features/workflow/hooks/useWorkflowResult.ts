import { useQuery } from "@tanstack/react-query";

import { getWorkflowResult }
    from "../api/workflow.api";


export function useWorkflowResult(
    workflowId: string,
    enabled: boolean,
    status?: string
) {

    return useQuery({

        queryKey: [
            "workflow",
            workflowId,
            "result",
            status
        ],

        queryFn: ({ signal }) =>
            getWorkflowResult(workflowId, signal),

        enabled: Boolean(workflowId) && enabled,

        staleTime: 0,

        retry: 1

    });

}