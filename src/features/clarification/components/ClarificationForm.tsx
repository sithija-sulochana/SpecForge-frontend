import { useMemo } from "react";

import { useForm, useWatch } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import {
    MessageSquareWarning,
    ArrowRight,
    LoaderCircle
} from "lucide-react";

import { toast } from "sonner";

import {
    Card,
    CardHeader,
    CardTitle,
    CardContent
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

import type {
    RequirementGap
} from "@/features/workflow/types/workflow.types";

import {
    createClarificationSchema
} from "../schemas/clarification.schema";

import {
    useSubmitClarification
} from "../hooks/useSubmitClarification";

import { getApiErrorMessage }
    from "@/lib/apiError";


interface Props {
    workflowId: string;
    gaps: RequirementGap[];
}
interface FormValues{
    answers: Record<string, string>;
}

export default function ClarificationForm({ workflowId, gaps }: Props) {
    const schemea = useMemo(()=>createClarificationSchema(gaps),[gaps]);
    const form = useForm<FormValues>({
        resolver: zodResolver(schemea),
        defaultValues: {
            answers: Object.fromEntries(
                gaps.map(gap => [gap.gapId, ""])
            )
        }
    });
    const mutation = useSubmitClarification(workflowId);
    const answers = useWatch({
        control: form.control,
        name: "answers"
    }) ?? {};
    const blockingGaps = gaps.filter(gap => gap.blocking);
    const answeredCount = blockingGaps.filter(gap => Boolean(answers[gap.gapId]?.trim())).length;

    const allRequiredAnswered = answeredCount === blockingGaps.length;
    const submitting = form.formState.isSubmitting || mutation.isPending;


    async function onSubmit(data: FormValues) {
        const submitAnswers  = gaps.filter(gap => Boolean(data.answers[gap.gapId]?.trim())).map(gap =>({
            gapId: gap.gapId,
            answer: data.answers[gap.gapId].trim()
        }))
        if(submitAnswers.length === 0){
            toast.error("Please provide at least one clarification answer.");
            return;
        }
        try{
            await mutation.mutateAsync({
                answers: submitAnswers
            });
            toast.success("Clarifications submitted successfully.");

        }catch(error){
            const message = getApiErrorMessage(error);
            toast.error(message);
        }
    }
     return (

        <Card className="border-amber-400/25">

            <CardHeader>

                <CardTitle className="flex items-center gap-2">

                    <MessageSquareWarning
                        className="size-5 text-amber-400"
                    />

                    Stakeholder clarification

                </CardTitle>

                <p className="text-sm text-muted-foreground">

                    Resolve the following questions before
                    continuing SRS generation.

                </p>

            </CardHeader>


            <CardContent>

                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-4"
                >

                    {gaps.map(gap => {

                        const error =
                            form.formState.errors.answers?.[
                                gap.gapId
                            ];

                        return (

                            <div
                                key={gap.gapId}
                                className="space-y-4 rounded-xl
                                           border border-border
                                           bg-background/50 p-4"
                            >

                                <div className="flex flex-wrap
                                                items-center
                                                justify-between gap-2">

                                    <span className="font-mono
                                                     text-xs text-accent">

                                        {gap.gapId}

                                    </span>

                                    <Badge
                                        variant="outline"
                                        className={
                                            gap.blocking
                                                ? "border-amber-400/30 text-amber-400"
                                                : "text-muted-foreground"
                                        }
                                    >

                                        {gap.blocking
                                            ? "Required"
                                            : "Optional"}

                                    </Badge>

                                </div>


                                <Label
                                    htmlFor={gap.gapId}
                                    className="text-sm leading-relaxed"
                                >

                                    {gap.clarificationQuestion}

                                </Label>


                                <p className="text-xs leading-relaxed
                                              text-muted-foreground">

                                    {gap.reason}

                                </p>


                                <Textarea
                                    id={gap.gapId}
                                    placeholder="Provide your clarification..."
                                    rows={3}
                                    disabled={submitting}
                                    aria-invalid={Boolean(error)}
                                    {...form.register(
                                        `answers.${gap.gapId}`
                                    )}
                                />


                                {error && (

                                    <p
                                        role="alert"
                                        className="text-xs text-red-400"
                                    >

                                        {error.message}

                                    </p>

                                )}


                                <p className="text-xs
                                              text-muted-foreground">

                                    Related requirements:{" "}

                                    {gap.requirementIds.join(", ")
                                        || "General project scope"}

                                </p>

                            </div>

                        );

                    })}


                    <div className="flex flex-wrap
                                    items-center justify-between
                                    gap-4 border-t border-border pt-4">

                        <p className="text-xs text-muted-foreground">

                            {answeredCount}/{blockingGaps.length}
                            {" required answers completed"}

                        </p>


                        <Button
                            type="submit"
                            disabled={
                                submitting ||
                                !allRequiredAnswered
                            }
                        >

                            {submitting ? (

                                <>
                                    <LoaderCircle
                                        className="size-4 animate-spin"
                                    />
                                    Resuming...
                                </>

                            ) : (

                                <>
                                    Submit & resume
                                    <ArrowRight className="size-4" />
                                </>

                            )}

                        </Button>

                    </div>

                </form>

            </CardContent>

        </Card>

    );

}