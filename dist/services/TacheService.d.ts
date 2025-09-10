import { BovTache } from "@prisma/client";
export declare class TacheService {
    private repo;
    constructor();
    getAllTaches(): Promise<BovTache[]>;
    findTacheById(id: number): Promise<BovTache | null>;
    createTache(data: Omit<BovTache, "id">): Promise<BovTache>;
    updateTache(id: number, data: Partial<Omit<BovTache, "id">>): Promise<BovTache>;
    deleteTache(id: number): Promise<void>;
    updateStatus(id: number, status: "EN_COURS" | "TERMINEE"): Promise<BovTache>;
    getTachesByUserId(userId: number): Promise<BovTache[]>;
}
//# sourceMappingURL=TacheService.d.ts.map