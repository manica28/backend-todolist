import { BovTache } from "@prisma/client";
import type { IRepository } from './IRepository.js';
export declare class TacheRepository implements IRepository<BovTache> {
    private prisma;
    findAll(): Promise<BovTache[]>;
    findById(id: number): Promise<BovTache | null>;
    create(data: Omit<BovTache, "id">): Promise<BovTache>;
    update(id: number, data: Partial<BovTache>): Promise<BovTache>;
    delete(id: number): Promise<void>;
    updateStatus(id: number, status: "EN_COURS" | "TERMINEE"): Promise<BovTache>;
    findByUserId(userId: number): Promise<BovTache[]>;
}
//# sourceMappingURL=TacheRepository.d.ts.map