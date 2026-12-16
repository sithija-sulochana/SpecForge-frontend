import {
    ScanText,
    BrainCircuit,
    Search,
    FilePenLine,
    ShieldCheck,
    CheckCircle2,
    LoaderCircle,
    Circle
} from "lucide-react";

import {
    Card,
    CardHeader,
    CardTitle,
    CardContent
} from "@/components/ui/card";

import type {
    WorkflowStatus
} from "../types/workflow.types";


const agents = [
    {
        name: "Extraction Agent",
        description: "Extract evidence-backed requirements",
        icon: ScanText
    },
    {
        name: "Analyst Agent",
        description: "Analyze rules and dependencies",
        icon: BrainCircuit
    },
    {
        name: "Gap Analysis Agent",
        description: "Identify missing information",
        icon: Search
    },
    {
        name: "SRS Writer Agent",
        description: "Generate specification sections",
        icon: FilePenLine
    },
    {
        name: "Critic Agent",
        description: "Review document quality",
        icon: ShieldCheck
    }
];
function getActiveIndex(status:WorkflowStatus):number{
     switch (status) {

        case "EXTRACTING":
            return 0;

        case "ANALYZING":
            return 1;

        case "GAP_ANALYZING":
            return 2;

        case "GENERATING_SRS":
        case "REVISING_SRS":
            return 3;

        case "REVIEWING_SRS":
            return 4;

        default:
            return -1;
    }
}
function getCompletedCount(
    status: WorkflowStatus
): number {

    switch (status) {

        case "ANALYZING":
            return 1;

        case "GAP_ANALYZING":
            return 2;

        case "WAITING_FOR_CLARIFICATION":
        case "READY_FOR_SRS":
        case "GENERATING_SRS":
        case "REVISING_SRS":
            return 3;

        case "SRS_DRAFT_READY":
        case "REVIEWING_SRS":
            return 4;

        case "SRS_REVIEWED":
        case "HUMAN_REVIEW_REQUIRED":
            return 5;

        default:
            return 0;
    }

}

interface Props {
    status: WorkflowStatus;
}


export default function AgentPipeline({
    status
}: Props) {

    const activeIndex = getActiveIndex(status);

    const completedCount = getCompletedCount(status);

    const failed = status === "FAILED";


    return (

        <Card>
            <CardHeader>
                <CardTitle>AI agent pipeline</CardTitle>
            </CardHeader>

            <CardContent className="space-y-3">
                {failed && (

                    <p className="text-sm text-red-400">

                        Execution failed. Consult the workflow
                        error and recorded execution metrics.

                    </p>

                )}


                {agents.map((agent, index) => {

                    const Icon = agent.icon;

                    const active = index === activeIndex;

                    const completed =
                        index < completedCount && !active;


                    return (

                        <div
                            key={agent.name}
                            className={`flex items-center gap-4
                                rounded-xl border p-4
                                transition-colors duration-300
                                ${active
                                    ? "border-primary/40 bg-primary/10"
                                    : "border-border bg-background/40"
                                }`}
                        >

                            <div className="flex size-11 shrink-0
                                            items-center justify-center
                                            rounded-lg bg-muted">

                                <Icon
                                    className={`size-5 ${
                                        active
                                            ? "text-accent"
                                            : "text-muted-foreground"
                                    }`}
                                />

                            </div>


                            <div className="min-w-0 flex-1">

                                <h3 className="text-sm font-medium">

                                    {agent.name}

                                </h3>

                                <p className="mt-1 text-xs
                                              text-muted-foreground">

                                    {agent.description}

                                </p>

                            </div>


                            {completed ? (

                                <CheckCircle2
                                    className="size-5 text-green-400"
                                    aria-label="Completed"
                                />

                            ) : active ? (

                                <LoaderCircle
                                    className="size-5 animate-spin
                                               text-accent
                                               motion-reduce:animate-none"
                                    aria-label="Running"
                                />

                            ) : (

                                <Circle
                                    className="size-4 text-muted-foreground/40"
                                    aria-label={
                                        failed
                                            ? "Status unavailable"
                                            : "Pending"
                                    }
                                />

                            )}

                        </div>

                    );

                })}

            </CardContent>

        </Card>

    );

}