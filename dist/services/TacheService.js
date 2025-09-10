import { TacheRepository } from "../repositories/TacheRepository.js";
export class TacheService {
    repo;
    constructor() {
        this.repo = new TacheRepository();
    }
    // ✅ Corrigé: getAllTaches au lieu de getAllUsers
    getAllTaches() {
        return this.repo.findAll();
    }
    // ✅ Corrigé: findTacheById au lieu de findUserById
    findTacheById(id) {
        return this.repo.findById(id);
    }
    // ✅ Corrigé: createTache au lieu de createUser
    createTache(data) {
        return this.repo.create(data);
    }
    // ✅ Corrigé: updateTache au lieu de updateUser
    updateTache(id, data) {
        return this.repo.update(id, data);
    }
    // ✅ Corrigé: deleteTache au lieu de deleteUser
    async deleteTache(id) {
        await this.repo.delete(id);
    }
    updateStatus(id, status) {
        return this.repo.updateStatus(id, status);
    }
    // ✅ Ajout: méthode pour récupérer les tâches par utilisateur
    getTachesByUserId(userId) {
        return this.repo.findByUserId(userId);
    }
}
//# sourceMappingURL=TacheService.js.map