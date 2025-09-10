import { BovUser } from "@prisma/client";
import { UserRepository } from "../repositories/UserRepository.js";

export class UserService{
    private repo: UserRepository ;

    constructor()
    {
        this.repo = new UserRepository();
    }

    async getAllUsers(): Promise<BovUser[]> {
        return this.repo.findAll();
    }

    async findUserById(id: number): Promise<BovUser | null> {
        return this.repo.findById(id);
    }

    async createUser(data: Omit<BovUser, "id">): Promise<BovUser> {
        return this.repo.create(data);
    }

    async updateUser(id: number, data: Partial<Omit<BovUser, "id">>): Promise<BovUser> {
        return this.repo.update(id, data);
    }

    async deleteUser(id: number): Promise<void> {
        await this.repo.delete(id);
    }


    async getByLogin(login:string):Promise<BovUser | null> {
        return this.repo.getByLogin(login);
    }


}