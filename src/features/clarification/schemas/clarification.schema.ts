import { z } from "zod";

import type {
    RequirementGap
} from "@/features/workflow/types/workflow.types";


export function createClarificationSchema(
    gaps: RequirementGap[]
) {

    return z.object({

        answers: z.record(
            z.string(),
            z.string().trim()
        )

    }).superRefine((data, context) => {

        for (const gap of gaps) {

            const answer =
                data.answers[gap.gapId];

            if (gap.blocking && !answer?.trim()) {

                context.addIssue({

                    code: "custom",

                    path: [
                        "answers",
                        gap.gapId
                    ],

                    message:
                        "This clarification is required."

                });

            }

        }

    });

}