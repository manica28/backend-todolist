import { BovUser } from "@prisma/client";
export declare class UserService {
    private repo;
    constructor();
    getAllUsers(): Promise<BovUser[]>;
    findUserById(id: number): Promise<BovUser | null>;
    createUser(data: Omit<BovUser, "id">): Promise<BovUser>;
    updateUser(id: number, data: Partial<Omit<BovUser, "id">>): Promise<BovUser>;
    deleteUser(id: number): Promise<void>;
    getByLogin(login: string): Promise<BovUser | null>;
}
//# sourceMappingURL=UserService.d.ts.map