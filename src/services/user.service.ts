import prisma from '../config/database';

export class UserService {
  async createUser(name: string) {
    return await prisma.user.create({
      data: { name }
    });
  }

  async getAllUsers() {
    return await prisma.user.findMany();
  }

  async getUserById(id: number) {
    return await prisma.user.findUnique({
      where: { id }
    });
  }

  async updateUser(id: number, name: string) {
    return await prisma.user.update({
      where: { id },
      data: { name }
    });
  }

  async deleteUser(id: number) {
    return await prisma.user.delete({
      where: { id }
    });
  }
}
