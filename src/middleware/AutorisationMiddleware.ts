// Ce middleware authorizationMiddleware sert à vérifier que l’utilisateur qui fait la requête
//  est bien le propriétaire de la tâche qu’il veut modifier ou supprimer.

import { Request, Response, NextFunction } from "express";
import { TacheService } from "../services/TacheService.js";

const service = new TacheService();

export const authorizationMiddleware = async (req: Request, res: Response, next: NextFunction) => 
{
    // extrait l’id de l’utilisateur connecté depuis le token JWT décodé 
    const userIdFromToken = + (req as any).user.userId;

    // Il recupere la tache ciblé grace a l’id passé dans l’URL (req.params.id)
    const tache = await service.findTacheById(Number(req.params.id));

    if (!tache) 
    {
        return res.status(404).json({ message: "Tâche non trouvée" });
    }

    if(userIdFromToken !== tache.user_id ) // compare l'id de l'utilisateur connecté avec l'id d createur de la tache
    {
        return res.status(403).json({message: "Acces refusé"}); 
    }
    return next();
}