import { z } from "zod";

export const basicFormSchema = z.object({
    name: z.string().min(3, "Nama minimal 3 karakter!"),
    email: z.string().email("Format email tidak valid!"),
    gender: z.enum(["male", "female"]).refine((val) => val, {
        message: "Jenis kelamin wajib dipilih",
    }),
    agree: z.literal(true, {
        message: "Anda harus menyetujui syarat dan ketentuan",
    }),
});

export type BasicFormData = z.infer<typeof basicFormSchema>;
