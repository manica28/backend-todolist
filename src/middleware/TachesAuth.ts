// Le middleware canModifyOrDeleteTache (dans TachesAuth.ts) sert à vérifier si l’utilisateur
//  qui fait la requête a le droit de modifier ou supprimer une tâche.

import { Request, Response, NextFunction } from "express";
import { TacheService } from "../services/TacheService.js";

export async function canModifyOrDeleteTache(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const userId = Number(req.headers["x-user-id"]); //Il lit l’id utilisateur depuis le header HTTP x-user-id (à remplacer par le système d’authentification réel).
    const tacheId = Number(req.params.id); // Il utilise l’id de la tâche passé dans l’URL (req.params.id) pour la retrouver en base.

    const service = new TacheService();
    const tache = await service.findTacheById(tacheId);

    if (!tache) {
        return res.status(404).json({ error: "Tache non trouvee" });
    }

    if (tache.user_id !== userId && tache.delegue_id !== userId) // Il autorise l’action si l’utilisateur est soit le créateur de la tâche (user_id), soit le délégataire (delegue_id).
    {
        return res.status(403).json({ error: "Acces refuse" });
    }

    // ✅ Ici on return bien une Promise<void>
    return next();
}
