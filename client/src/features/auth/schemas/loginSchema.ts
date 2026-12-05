import {z} from "zod";

export const loginSchema = z.object({
    email:z.string().min(1,"required"),

    password:z.string().min(1,"required").min(6,"at least six characters")
});
export type LoginFormData = z.infer<typeof loginSchema>;
