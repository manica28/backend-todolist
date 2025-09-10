import { z } from "zod";
import { ErreurMessages } from "../utils/messageErreur.js";
export const MessageZod = z.object({
    nom: z.string().min(1, ErreurMessages.missingUserName),
    description: z.string().min(4).max(50),
    user_id: z.number(),
    delegue_id: z.number().nullable().optional(),
    imageUrl: z.string()
});
export const StatusZod = z.object({
    status: z.enum(["EN_COURS", "TERMINEE"]),
});
//# sourceMappingURL=Validator.js.map