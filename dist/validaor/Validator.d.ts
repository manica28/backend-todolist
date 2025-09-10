import { z } from "zod";
export declare const MessageZod: z.ZodObject<{
    nom: z.ZodString;
    description: z.ZodString;
    user_id: z.ZodNumber;
    delegue_id: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    imageUrl: z.ZodString;
}, z.core.$strip>;
export declare const StatusZod: z.ZodObject<{
    status: z.ZodEnum<{
        EN_COURS: "EN_COURS";
        TERMINEE: "TERMINEE";
    }>;
}, z.core.$strip>;
//# sourceMappingURL=Validator.d.ts.map