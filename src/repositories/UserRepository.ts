
import { PrismaClient } from '@prisma/client';
import  { BovUser } from "@prisma/client";

export class UserRepository {
    private prisma: PrismaClient = new PrismaClient();

    async findAll(): Promise<BovUser[]> 
    {
        return this.prisma.bovUser.findMany();
    }

    async findById(id: number): Promise<BovUser | null> {
        return this.prisma.bovUser.findUnique({
            where: { id }
        });
    }

    async create(data: Omit<BovUser, "id">): Promise<BovUser> {
        return this.prisma.bovUser.create({
            data
        });
    }

    async update(id: number, data: Partial<BovUser>): Promise<BovUser> {
        return this.prisma.bovUser.update({
            where: { id },
            data
        });
    }

    async delete(id: number): Promise<void> {
        await this.prisma.bovUser.delete({
            where: { id }
        });
    }

   async getByLogin(login:string)
   {
    return this.prisma.bovUser.findUnique({
        where:{login}
    }); 
   }

   

   
}

