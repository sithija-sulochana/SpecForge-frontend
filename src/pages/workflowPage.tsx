import { useParams } from "react-router";

import {
    Tabs,
    TabsList,
    TabsTrigger,
    TabsContent
} from "@/components/ui/tabs";

import {
    Alert,
    AlertTitle,
    AlertDescription
} from "@/components/ui/alert";

import { Button } from "@/components/ui/button";

import { Skeleton } from "@/components/ui/skeleton";

import { useWorkflowStatus }
    from "@/features/workflow/hooks/useWorkflowStatus";

import { useWorkflowResult }
    from "@/features/workflow/hooks/useWorkflowResult";

import { shouldStopPolling }
    from "@/features/workflow/constant/workflow.constants";

import WorkflowProgress
    from "@/features/workflow/components/WorkflowProgress";

import AgentPipeline
    from "@/features/workflow/components/AgentPipeline";

import WorkflowSummary
    from "@/features/workflow/components/WorkflowSummary";

import ClarificationForm
    from "@/features/clarification/components/ClarificationForm";

import RequirementsTable
    from "@/features/requirements/components/RequirementsTable";

import WorkspaceHeader
    from "@/components/layout/WorkspaceHeader";

import { getApiErrorMessage }
    from "@/lib/apiError";


export default function WorkflowPage() {

    const { workflowId } = useParams();

    const id = workflowId ?? "";


    const statusQuery = useWorkflowStatus(id);

    const status = statusQuery.data;


    const resultQuery = useWorkflowResult(

        id,

        Boolean(
            status &&
            shouldStopPolling(status.status)
        ),

        status?.status

    );


    // Do not display results from an outdated workflow phase.

    const result =
        status &&
        resultQuery.data?.status === status.status

            ? resultQuery.data

            : undefined;


    const waiting =
        status?.status === "WAITING_FOR_CLARIFICATION";


    const showClarification =
        waiting &&
        result?.gapAnalysisResult?.requiresClarification;


    const refreshing =
        statusQuery.isFetching ||
        resultQuery.isFetching;


    async function refreshWorkspace() {

        const refreshed = await statusQuery.refetch();

        if (
            refreshed.data &&
            refreshed.data.status === status?.status &&
            shouldStopPolling(refreshed.data.status)
        ) {

            await resultQuery.refetch();

        }

    }


    if (!workflowId) {

        return <p>Invalid workflow identifier.</p>;

    }


    return (

        <div className="relative min-h-screen
                        bg-background text-foreground">

            <div className="pointer-events-none absolute
                            inset-x-0 top-0 h-96
                            bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.12),transparent_70%)]" />


            <div className="relative z-10">

                <WorkspaceHeader

                    onRefresh={() => {
                        void refreshWorkspace();
                    }}

                    refreshing={refreshing}

                />


                <main className="mx-auto max-w-7xl
                                 space-y-6 px-5 py-8">


                    {statusQuery.isPending && !status && (

                        <div className="space-y-4">

                            <Skeleton className="h-10 w-64" />

                            <Skeleton className="h-5 w-48" />

                            <Skeleton className="h-36 w-full" />

                            <Skeleton className="h-80 w-full" />

                        </div>

                    )}


                    {statusQuery.isError && (

                        <Alert variant="destructive">

                            <AlertTitle>

                                Unable to retrieve workflow status

                            </AlertTitle>

                            <AlertDescription>

                                {getApiErrorMessage(
                                    statusQuery.error
                                )}

                                <Button
                                    variant="outline"
                                    className="mt-3"
                                    onClick={() => {
                                        void statusQuery.refetch();
                                    }}
                                >

                                    Retry

                                </Button>

                            </AlertDescription>

                        </Alert>

                    )}


                    {status && (

                        <>

                            <div>

                                <p className="text-sm text-accent">

                                    Workspace / Overview

                                </p>

                                <h1 className="mt-2 text-4xl
                                               font-semibold
                                               tracking-tight">

                                    {status.projectName ||
                                        "Generating your project"}

                                </h1>

                                <p className="mt-2 break-all
                                              font-mono text-xs
                                              text-muted-foreground">

                                    {status.workflowId}

                                </p>

                            </div>


                            {status.errorMessage && (

                                <Alert variant="destructive">

                                    <AlertTitle>

                                        Workflow execution failed

                                    </AlertTitle>

                                    <AlertDescription>

                                        {status.errorMessage}

                                    </AlertDescription>

                                </Alert>

                            )}


                            {resultQuery.isError && (

                                <Alert variant="destructive">

                                    <AlertTitle>

                                        Unable to retrieve details

                                    </AlertTitle>

                                    <AlertDescription>

                                        {getApiErrorMessage(
                                            resultQuery.error
                                        )}

                                        <Button
                                            variant="outline"
                                            className="mt-3"
                                            onClick={() => {
                                                void resultQuery.refetch();
                                            }}
                                        >
                                            Retry
                                        </Button>

                                    </AlertDescription>

                                </Alert>

                            )}


                            <WorkflowSummary result={result} />


                            <Tabs
                                defaultValue="overview"
                                className="space-y-6"
                            >

                                <TabsList className="flex h-auto
                                                     flex-wrap">

                                    <TabsTrigger value="overview">

                                        Overview

                                    </TabsTrigger>


                                    <TabsTrigger
                                        value="requirements"
                                        disabled={!result?.extractionResult}
                                    >

                                        Requirements

                                    </TabsTrigger>

                                </TabsList>


                                <TabsContent value="overview">

                                    <div className="grid grid-cols-1
                                                    items-start gap-6
                                                    lg:grid-cols-5">

                                        <div className="space-y-6
                                                        lg:col-span-3">

                                            <WorkflowProgress
                                                status={status}
                                            />

                                            <AgentPipeline
                                                status={status.status}
                                            />

                                        </div>


                                        <div className="space-y-6
                                                        lg:col-span-2">

                                            {waiting &&
                                                resultQuery.isPending && (

                                                <Skeleton className="h-72 w-full" />

                                            )}


                                            {showClarification &&
                                                result?.gapAnalysisResult && (

                                                <ClarificationForm
                                                    key={`${id}:${result.clarificationRound ?? "current"}`}
                                                    workflowId={id}
                                                    gaps={
                                                        result.gapAnalysisResult.gaps
                                                    }
                                                />

                                            )}


                                            {result?.writerResult && (

                                                <Alert>

                                                    <AlertTitle>

                                                        SRS draft available

                                                    </AlertTitle>

                                                    <AlertDescription>

                                                        {result.writerResult.sections.length}
                                                        {" document sections generated."}

                                                        {" Stakeholder approval is required."}

                                                    </AlertDescription>

                                                </Alert>

                                            )}


                                            {!waiting &&
                                                !result?.writerResult && (

                                                <div className="rounded-xl
                                                                border border-border
                                                                bg-card p-6">

                                                    <h3 className="font-medium">

                                                        Workflow information

                                                    </h3>

                                                    <p className="mt-3 text-sm
                                                                  leading-relaxed
                                                                  text-muted-foreground">

                                                        Review the agent pipeline
                                                        for current execution status.
                                                        Additional questions and
                                                        document information will
                                                        appear here.

                                                    </p>

                                                </div>

                                            )}

                                        </div>

                                    </div>

                                </TabsContent>


                                <TabsContent value="requirements">

                                    {result?.extractionResult && (

                                        <RequirementsTable

                                            requirements={
                                                result.extractionResult.requirements
                                            }

                                        />

                                    )}

                                </TabsContent>

                            </Tabs>

                        </>

                    )}

                </main>

            </div>

        </div>

    );

}