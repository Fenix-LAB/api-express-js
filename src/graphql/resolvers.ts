import prisma from '../config/database';

export const resolvers = {
  users: async () => {
    return await prisma.user.findMany();
  },
  user: async ({ id }: { id: number }) => {
    return await prisma.user.findUnique({
      where: { id }
    });
  },
  createUser: async ({ name }: { name: string }) => {
    return await prisma.user.create({
      data: { name }
    });
  },
  updateUser: async ({ id, name }: { id: number; name: string }) => {
    return await prisma.user.update({
      where: { id },
      data: { name }
    });
  },
  deleteUser: async ({ id }: { id: number }) => {
    return await prisma.user.delete({
      where: { id }
    });
  }
};
