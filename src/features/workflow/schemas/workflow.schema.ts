import {z} from "zod";

export const projectInputSchema  = z.object({
    description: z.string().trim().min(1, "Description is required").max(10000, "Description must be less than 10000 characters"),
});
export type projectInput = z.infer<typeof projectInputSchema>;