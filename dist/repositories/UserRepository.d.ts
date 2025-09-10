import { BovUser } from "@prisma/client";
export declare class UserRepository {
    private prisma;
    findAll(): Promise<BovUser[]>;
    findById(id: number): Promise<BovUser | null>;
    create(data: Omit<BovUser, "id">): Promise<BovUser>;
    update(id: number, data: Partial<BovUser>): Promise<BovUser>;
    delete(id: number): Promise<void>;
    getByLogin(login: string): Promise<{
        id: number;
        nom: string;
        prenom: string;
        login: string;
        password: string;
    } | null>;
}
//# sourceMappingURL=UserRepository.d.ts.map