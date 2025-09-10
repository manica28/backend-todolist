import { PrismaClient } from '@prisma/client';
export class UserRepository {
    prisma = new PrismaClient();
    async findAll() {
        return this.prisma.bovUser.findMany();
    }
    async findById(id) {
        return this.prisma.bovUser.findUnique({
            where: { id }
        });
    }
    async create(data) {
        return this.prisma.bovUser.create({
            data
        });
    }
    async update(id, data) {
        return this.prisma.bovUser.update({
            where: { id },
            data
        });
    }
    async delete(id) {
        await this.prisma.bovUser.delete({
            where: { id }
        });
    }
    async getByLogin(login) {
        return this.prisma.bovUser.findUnique({
            where: { login }
        });
    }
}
//# sourceMappingURL=UserRepository.js.map