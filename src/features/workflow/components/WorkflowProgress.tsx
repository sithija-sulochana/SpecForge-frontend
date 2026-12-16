import { Activity, LoaderCircle }
    from "lucide-react";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card";

import { Progress } from "@/components/ui/progress";

import type {
    WorkflowStatusResponse
} from "../types/workflow.types";

interface Props{
    status : WorkflowStatusResponse;
}

export default function workflowProgress({status}:Props) {
      const waiting =status.status === "WAITING_FOR_CLARIFICATION";
      const compiled = status.status === "SRS_REVIEWED" || status.status === "HUMAN_REVIEW_REQUIRED";
      const failed = status.status === "FAILED";
      const running = !waiting && !compiled && !failed;

      return (

        <Card className="border-border bg-card">

            <CardHeader>

                <CardTitle className="flex items-center gap-2">

                    <Activity className="size-5 text-accent" />

                    Workflow execution

                </CardTitle>

            </CardHeader>

            <CardContent className="space-y-5">

                <div className="flex flex-wrap
                                items-center justify-between gap-3">

                    <div className="flex items-center gap-2">

                        {running && (

                            <LoaderCircle
                                className="size-4 animate-spin
                                           text-primary
                                           motion-reduce:animate-none"
                            />

                        )}

                        <span className="text-sm font-medium">

                            {status.status.replaceAll("_", " ")}

                        </span>

                    </div>

                    {status.progress !== null && (

                        <span className="text-lg font-semibold
                                         tabular-nums text-accent">

                            {status.progress}%

                        </span>

                    )}

                </div>


                {status.progress !== null && (

                    <Progress
                        value={status.progress}
                        className="h-2"
                        aria-label="Workflow stage progress"
                    />

                )}


                <p className="text-sm leading-relaxed
                              text-muted-foreground">

                    {status.message}

                </p>


                <p className="text-xs text-muted-foreground">

                    Progress represents workflow stages,
                    not estimated remaining time.

                </p>

            </CardContent>

        </Card>

    );
}