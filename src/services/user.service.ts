import { publicUserSelect } from '../constants/publicUserSelect.select.ts';
import { NotFoundError } from '../errors/index.ts';
import prisma from '../lib/prisma.ts';
import type { CreateUser, UpdateUser } from '../schemas/user.schema.ts';
import type { Page, PublicUser } from '../types.ts';

const PAGE_SIZE = 10;

type RoleName = 'user' | 'admin';

export async function findAllUser({ page }: Page): Promise<PublicUser[]> {
	const currentPage = Number.isInteger(page) && page > 0 ? page : 1;

	const users = await prisma.user.findMany({
		select: publicUserSelect,
		orderBy: {
			createdAt: 'desc'
		},
		skip: (currentPage - 1) * PAGE_SIZE,
		take: PAGE_SIZE
	});

	return users;
}

export async function findUserById(id: number): Promise<PublicUser> {
	const user = await prisma.user.findUnique({
		where: { id },
		select: publicUserSelect
	});

	if (!user) throw new NotFoundError(`User with ID ${id} not found.`);

	return user;
}

export async function insertUser(
	data: CreateUser,
	roleName: RoleName = 'user'
): Promise<PublicUser> {
	return prisma.user.create({
		data: {
			...data,
			role: { connect: { name: roleName } }
		},
		select: publicUserSelect
	});
}

export async function modifyUser(
	id: number,
	data: UpdateUser
): Promise<PublicUser> {
	await findUserById(id);

	return await prisma.user.update({
		where: { id },
		data,
		select: publicUserSelect
	});
}

export async function removeUser(id: number): Promise<void> {
	await findUserById(id);

	await prisma.user.delete({
		where: { id }
	});
}
