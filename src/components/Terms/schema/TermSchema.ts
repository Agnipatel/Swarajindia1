import { z } from "zod";

export const termsSchema = z.object({
    content: z.string().min(1, "Terms & Conditions are required"),
})

export type TTerms = z.infer<typeof termsSchema>