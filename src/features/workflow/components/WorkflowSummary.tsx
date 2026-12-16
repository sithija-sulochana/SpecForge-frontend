import {
    ListChecks,
    MessageSquareWarning,
    Timer
} from "lucide-react";

import {
    Card,
    CardContent
} from "@/components/ui/card";

import type {
    WorkflowResult
} from "../types/workflow.types";


interface Props {
    result?: WorkflowResult;
}

export default function WorkflowSummary({ result }: Props) {
     const requirements =
        result?.extractionResult?.requirements.length;

    const blockingGaps =
        result?.gapAnalysisResult?.gaps
            .filter(gap => gap.blocking).length;

    const metrics = result?.executionMetrics;

    const duration = metrics?.reduce(
        (sum, metric) => sum + metric.durationMs,
        0
    );


    const items = [

        {
            title: "Requirements",
            value: requirements ?? "—",
            icon: ListChecks
        },

        {
            title: "Blocking gaps",
            value: blockingGaps ?? "—",
            icon: MessageSquareWarning
        },

        {
            title: "Agent time",
            value: duration === undefined
                ? "—"
                : `${(duration / 1000).toFixed(1)}s`,
            icon: Timer
        }

    ];


    return (

        <div className="grid grid-cols-1
                        gap-4 sm:grid-cols-3">

            {items.map(item => {

                const Icon = item.icon;

                return (

                    <Card key={item.title}>

                        <CardContent className="space-y-3 p-5">

                            <Icon className="size-5 text-accent" />

                            <p className="text-sm
                                          text-muted-foreground">

                                {item.title}

                            </p>

                            <p className="text-3xl font-semibold
                                          tracking-tight tabular-nums">

                                {item.value}

                            </p>

                        </CardContent>

                    </Card>

                );

            })}

        </div>

    );
}