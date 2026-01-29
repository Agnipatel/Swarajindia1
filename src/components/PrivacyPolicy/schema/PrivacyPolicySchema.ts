import { z } from "zod";

export const privacyPolicySchema = z.object({
    content: z.string().min(1, { message: "Privacy policy is required" }),
});

export type TPrivacyPolicy = z.infer<typeof privacyPolicySchema>;

