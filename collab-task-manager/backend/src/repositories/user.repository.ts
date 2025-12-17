import prisma from "../utils/prisma";

export const findUserByEmail = (email: string) => {
  return prisma.user.findUnique({
    where: { email },
  });
};

export const createUser = (data: {
  email: string;
  password: string;
  name: string;
}) => {
  return prisma.user.create({
    data,
  });
};
