import { useMutation } from "@tanstack/react-query";

import { startWorkflow } from "../api/workflow.api";

export function useStartWorkflow() {

    return useMutation({

        mutationFn: startWorkflow,

        retry: false

    });

}