import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().min(2, { message: "Name is required" }),
  phone: z.string().min(10, { message: "Contact number is required" }),
  email: z.string().email({ message: "Email is required and must be valid" }),
  country: z.string().nonempty({ message: "Country is required" }),
  quantity: z.string().nonempty({ message: "Quantity is required" }),
  address: z.string().min(5, { message: "Address is required" }),
  requirement_details: z.string().min(5, { message: "Requirement details are required" }),
});

export type TEnquiryData = z.infer<typeof enquirySchema>;
