import { BovTache } from "@prisma/client";
import { TacheRepository } from "../repositories/TacheRepository.js";

export class TacheService {
    private repo: TacheRepository;

    constructor() {
        this.repo = new TacheRepository();
    }

    // ✅ Corrigé: getAllTaches au lieu de getAllUsers
    getAllTaches(): Promise<BovTache[]> {
        return this.repo.findAll();
    }

    // ✅ Corrigé: findTacheById au lieu de findUserById
    findTacheById(id: number): Promise<BovTache | null> {
        return this.repo.findById(id);
    }

    // ✅ Corrigé: createTache au lieu de createUser
    createTache(data: Omit<BovTache, "id">): Promise<BovTache> {
        return this.repo.create(data);
    }

    // ✅ Corrigé: updateTache au lieu de updateUser
    updateTache(id: number, data: Partial<Omit<BovTache, "id">>): Promise<BovTache> {
        return this.repo.update(id, data);
    }

    // ✅ Corrigé: deleteTache au lieu de deleteUser
    async deleteTache(id: number): Promise<void> {
        await this.repo.delete(id);
    }

    updateStatus(id: number, status: "EN_COURS" | "TERMINEE"): Promise<BovTache> {
        return this.repo.updateStatus(id, status); 
    }

    // ✅ Ajout: méthode pour récupérer les tâches par utilisateur
    getTachesByUserId(userId: number): Promise<BovTache[]> {
        return this.repo.findByUserId(userId);
    }
}