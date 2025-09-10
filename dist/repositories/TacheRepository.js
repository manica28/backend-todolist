import { PrismaClient } from '@prisma/client';
export class TacheRepository {
    prisma = new PrismaClient();
    async findAll() {
        return this.prisma.bovTache.findMany({
            include: {
                user: true // ✅ Inclut les infos de l'utilisateur
            }
        });
    }
    async findById(id) {
        return this.prisma.bovTache.findUnique({
            where: { id },
        });
    }
    async create(data) {
        return this.prisma.bovTache.create({
            data
        });
    }
    async update(id, data) {
        return this.prisma.bovTache.update({
            where: { id },
            data,
            include: {
                user: true // ✅ Inclut les infos de l'utilisateur
            }
        });
    }
    async delete(id) {
        await this.prisma.bovTache.delete({
            where: { id }
        });
    }
    async updateStatus(id, status) {
        return this.prisma.bovTache.update({
            where: { id },
            data: { status },
            include: {
                user: true // ✅ Inclut les infos de l'utilisateur
            }
        });
    }
    // ✅ Nouvelle méthode pour récupérer les tâches par utilisateur
    async findByUserId(userId) {
        return this.prisma.bovTache.findMany({
            where: { user_id: userId },
            include: {
                user: true
            }
        });
    }
}
//# sourceMappingURL=TacheRepository.js.map