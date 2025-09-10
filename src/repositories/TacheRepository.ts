import { PrismaClient } from '@prisma/client';
import { BovTache } from "@prisma/client";
import type { IRepository } from './IRepository.js';

export class TacheRepository implements IRepository<BovTache> {
    private prisma: PrismaClient = new PrismaClient();

    async findAll(): Promise<BovTache[]> {
        return this.prisma.bovTache.findMany({
            include: {
                user: true // ✅ Inclut les infos de l'utilisateur
            }
        }); 
    }

    async findById(id: number): Promise<BovTache | null> {
        return this.prisma.bovTache.findUnique({
            where: { id },
            
        });
    }

    async create(data: Omit<BovTache, "id">): Promise<BovTache> {
        return this.prisma.bovTache.create({
            data
        });
    }

    async update(id: number, data: Partial<BovTache>): Promise<BovTache> {
        return this.prisma.bovTache.update({
            where: { id },
            data,
            include: {
                user: true // ✅ Inclut les infos de l'utilisateur
            }
        });
    }

    async delete(id: number): Promise<void> {
        await this.prisma.bovTache.delete({
            where: { id }
        });
    }

    async updateStatus(id: number, status: "EN_COURS" | "TERMINEE"): Promise<BovTache> {
        return this.prisma.bovTache.update({
            where: { id },
            data: { status },
            include: {
                user: true // ✅ Inclut les infos de l'utilisateur
            }
        });
    }

    // ✅ Nouvelle méthode pour récupérer les tâches par utilisateur
    async findByUserId(userId: number): Promise<BovTache[]> {
        return this.prisma.bovTache.findMany({
            where: { user_id: userId },
            include: {
                user: true
            }
        });
    }
}