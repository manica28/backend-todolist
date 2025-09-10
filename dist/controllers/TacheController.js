import { TacheService } from "../services/TacheService.js";
import { MessageZod, StatusZod } from "../validaor/Validator.js";
const service = new TacheService();
export class TacheController {
    static async getAll(_req, res) {
        try {
            // ✅ Corrigé: getAllTaches au lieu de getAllUsers
            const bovTaches = await service.getAllTaches();
            res.json(bovTaches);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    static async findById(req, res) {
        try {
            const id = Number(req.params.id);
            // ✅ Corrigé: findTacheById au lieu de findUserById
            const bovTache = await service.findTacheById(id);
            if (!bovTache) {
                return res.status(404).json({ error: "Tâche non trouvée" });
            }
            return res.json(bovTache);
        }
        catch (error) {
            return res.status(400).json({ error: error.message });
        }
    }
    static async create(req, res) {
        try {
            const data = MessageZod.parse(req.body);
            const newTache = await service.createTache(data);
            return res.status(201).json(newTache);
        }
        catch (error) {
            console.error("Error creating tache:", error);
            const errors = error.errors ?? [{ message: error.message }];
            return res.status(400).json({ errors });
        }
    }
    static async update(req, res) {
        try {
            const id = Number(req.params.id);
            const bovdata = MessageZod.parse(req.body);
            // ✅ Corrigé: updateTache au lieu de updateUser
            const bovTache = await service.updateTache(id, bovdata);
            res.json(bovTache);
        }
        catch (error) {
            const errors = error.errors ?? [{ message: error.message }];
            res.status(400).json({ errors });
        }
    }
    static async delete(req, res) {
        try {
            const id = Number(req.params.id);
            // ✅ Corrigé: deleteTache au lieu de deleteUser 
            await service.deleteTache(id);
            res.status(204).send();
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    static async updateStatus(req, res) {
        try {
            const id = Number(req.params.id);
            const { status } = StatusZod.parse(req.body);
            const bovupdatedTask = await service.updateStatus(id, status);
            res.json(bovupdatedTask);
        }
        catch (error) {
            const errors = error.errors ?? [{ message: error.message }];
            res.status(400).json({ errors });
        }
    }
    static async uploadImage(req, res) {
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
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}
//# sourceMappingURL=TacheController.js.map