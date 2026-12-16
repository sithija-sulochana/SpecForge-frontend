import { useQuery } from "@tanstack/react-query";

import { getWorkflowStatus } from "../api/workflow.api";

import { shouldStopPolling } from "../constant/workflow.constants";

export function useWorkflowStatus(workflowId:String){
    return useQuery({
        queryKey: ["workflow", workflowId, "status"],
        queryFn: ({ signal }) => getWorkflowStatus(workflowId, signal),
        enabled: Boolean(workflowId),
        retry : 1,
        refetchInterval: (query) => {
         
            if(query.state.status == "error"){
                return false;
            }
            const status = query.state.data?.status;
            if(status && shouldStopPolling(status)){
                return false;
            }
            return 2000;
        },
        refetchOnWindowFocus: true
    })
};