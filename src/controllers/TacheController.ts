import { Request, Response } from "express";
import { TacheService } from "../services/TacheService.js";
import { MessageZod, StatusZod } from "../validaor/Validator.js"; 
import { BovTache } from "@prisma/client";

const service = new TacheService();

export class TacheController {
    static async getAll(_req: Request, res: Response) {
        try {
            // ✅ Corrigé: getAllTaches au lieu de getAllUsers
            const bovTaches = await service.getAllTaches();
            res.json(bovTaches);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    static async findById(req: Request, res: Response) {
        try {
            const id: number = Number(req.params.id);
            // ✅ Corrigé: findTacheById au lieu de findUserById
            const bovTache = await service.findTacheById(id);
            if (!bovTache) {
                return res.status(404).json({ error: "Tâche non trouvée" });
            }
            return res.json(bovTache);
        } catch (error: any) {
            return res.status(400).json({ error: error.message });
        }
    }
    static async create(req: Request, res: Response) {
        try{
            const data = MessageZod.parse(req.body) as Omit<BovTache, "id">;
            const newTache = await service.createTache(data);
            return res.status(201).json(newTache);
        } catch (error: any) 
        {
            console.error("Error creating tache:", error);
            const errors = error.errors ?? [{ message: error.message }];
            return res.status(400).json({ errors });
        }
    }

    static async update(req: Request, res: Response) {
        try {
            const id: number = Number(req.params.id);
            const bovdata = MessageZod.parse(req.body) as Partial<Omit<BovTache, "id">>;
            // ✅ Corrigé: updateTache au lieu de updateUser
            const bovTache = await service.updateTache(id, bovdata);
            res.json(bovTache);
        } catch (error: any) {
            const errors = error.errors ?? [{ message: error.message }];
            res.status(400).json({ errors });
        }
    }

    static async delete(req: Request, res: Response) {
        try {
            const id: number = Number(req.params.id);
            // ✅ Corrigé: deleteTache au lieu de deleteUser 
            await service.deleteTache(id);
            res.status(204).send();
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    static async updateStatus(req: Request, res: Response) {
        try {
            const id: number = Number(req.params.id);
            const { status } = StatusZod.parse(req.body);
            const bovupdatedTask = await service.updateStatus(id, status);
            res.json(bovupdatedTask);
        } catch (error: any) {
            const errors = error.errors ?? [{ message: error.message }];
            res.status(400).json({ errors });
        }
    }


    static async uploadImage(req: Request, res: Response) {
    try {
        const tacheId = Number(req.params.id);
        const imageUrl = `/uploads/${req.file?.filename}`;

        const tache = await service.updateTache(tacheId, {
            imageUrl: imageUrl
        });

        res.json({
            message: "Image uploadée avec succès",
            tache
        });
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
}

}