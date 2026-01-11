import { z } from "zod";

export const basicFormSchema = z.object({
    name: z.string().min(3, "3 characters minimum!"),
    email: z.string().email("Invalid email format!"),
    gender: z.enum(["male", "female"]).refine((val) => val, {
        message: "Gender must be selected",
    }),
    agree: z.literal(true, {
        message: "You must agree to the terms and conditions",
    }),
});

export type BasicFormData = z.infer<typeof basicFormSchema>;
