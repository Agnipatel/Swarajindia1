import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, { message: "Name is required" }),
  phone: z.string().min(10, { message: "Contact number is required" }),
  email: z.string().email({ message: "Invalid email address" }),
  country: z.string().min(1, { message: "Country is required" }),
  message: z.string().min(5, { message: "Message must be at least 5 characters" }),
});

export type TContactData = z.infer<typeof contactSchema>;