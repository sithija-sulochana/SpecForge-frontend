import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
    ArrowUpRight,
    Sparkles,
    LoaderCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { useStartWorkflow } from "../hooks/useStartWorkflow";
import { getApiErrorMessage }from "@/lib/apiError";
import {projectInputSchema,type projectInput} from "../schemas/workflow.schema";


const examples = [
    {
        title: "Tutoring platform",
        description:
            "A university tutoring platform where students " +
            "book sessions with available mentors. Mentors " +
            "manage availability and administrators manage users."
    },
    {
        title: "Inventory system",
        description:
            "An inventory management system where employees " +
            "track products, record stock movements and " +
            "receive low-stock alerts."
    },
    {
        title: "Appointment booking",
        description:
            "An appointment booking system where customers " +
            "reserve available time slots and staff " +
            "manage their schedules."
    }
];


export default function ProjectInputForm() {
    const navigate = useNavigate();
    const startMutation = useStartWorkflow();

    const form = useForm<projectInput>({

        resolver: zodResolver(projectInputSchema),

        defaultValues: {
            description: ""
        }

    });

    const description = useWatch({
        control: form.control,
        name: "description"
    }) ?? "";

    const {
        errors,
        isSubmitting
    } = form.formState;


    async function onSubmit(data: projectInput) {
        if(startMutation.isPending)return;

        try{
            const result = await startMutation.mutateAsync(data);
            toast.success("Project submitted successfuly !")
            navigate(
            `/workflows/${result.workflowId}`
        );
        }catch(error){
            toast.error(getApiErrorMessage(error))
        }


    }


    return (
        <div className="w-full">

            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="group rounded-2xl border
                           border-white/15 bg-[#191320]/85
                           p-4 shadow-2xl shadow-black/30
                           backdrop-blur-xl transition-colors
                           duration-300
                           focus-within:border-violet-500/60
                           sm:p-5"
            >

                <Label
                    htmlFor="description"
                    className="mb-4 flex items-center
                               gap-2 text-sm font-medium
                               text-violet-200"
                >

                    <Sparkles className="size-4" />

                    What are you building?

                </Label>


                <Textarea
                    id="description"
                    placeholder="Describe your software idea, intended users, business rules or project requirements..."
                    rows={5}
                    maxLength={10000}
                    aria-invalid={!!errors.description}
                    aria-describedby="description-error"
                    disabled={isSubmitting}
                    {...form.register("description")}
                    className="min-h-32 resize-y border-0
                               bg-transparent p-0 text-base
                               leading-relaxed text-zinc-100
                               shadow-none
                               placeholder:text-zinc-500
                               focus-visible:ring-0
                               focus-visible:ring-offset-0
                               dark:bg-transparent"
                />


                {errors.description && (
                    <p
                        id="description-error"
                        role="alert"
                        className="mt-2 text-sm text-red-400"
                    >
                        {errors.description.message}
                    </p>
                )}


                {/* Form footer */}
                <div className="mt-4 flex flex-wrap
                                items-center justify-between
                                gap-3 border-t
                                border-white/10 pt-4">

                    <span className="text-xs text-zinc-500">

                        {description.length.toLocaleString()}
                        {" / 10,000 characters"}

                    </span>


                    <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="gap-2 rounded-lg
                                   bg-violet-600 px-5 py-5
                                   text-sm font-semibold
                                   text-white
                                   hover:bg-violet-500"
                    >

                        {isSubmitting ? (
                            <>
                            
                                <LoaderCircle
                                    className="size-4 animate-spin"
                                />
                                Submitting...
                            </>

                        ) : (

                            <>
                                Generate SRS
                                <ArrowUpRight className="size-4" />
                            </>

                        )}
                    </Button>

                </div>

            </form>


            {/* Example project descriptions */}
            <div className="mt-4 flex flex-wrap
                            items-center justify-center gap-2">

                <span className="text-xs text-zinc-400">
                    Try an idea:
                </span>

                {examples.map(example => (

                    <button
                        key={example.title}
                        type="button"
                        disabled={isSubmitting}
                        onClick={() => {

                            form.setValue(
                                "description",
                                example.description,
                                {
                                    shouldValidate: true,
                                    shouldDirty: true
                                }
                            );

                            form.setFocus("description");

                        }}
                        className="rounded-lg border
                                   border-white/10
                                   bg-white/5 px-3 py-2
                                   text-xs text-zinc-300
                                   transition-colors
                                   hover:border-violet-400/40
                                   hover:bg-violet-500/10
                                   hover:text-violet-200"
                    >

                        {example.title}

                    </button>

                ))}

            </div>

        </div>
    );
}