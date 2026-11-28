import { z } from 'zod';

export const createUserSchema = z.object({
	name: z
		.string('Entrada inválida: esperava-se um texto.')
		.trim()
		.min(2, 'O nome deve possuir ao menos 2 caracteres.')
		.max(100, 'O nome deve possuir no máximo 100 caracteres.'),

	username: z
		.string('Entrada inválida: esperava-se um texto.')
		.trim()
		.min(6, 'O username deve possuir ao menos 6 caracteres.')
		.max(30, 'O username deve possuir no máximo 30 caracteres.')
		.regex(/^[a-zA-Z0-9_]+$/, 'Utilize apenas letras, números e underscores.'),

	email: z.email('Endereço de e-mail inválido.'),

	phone: z
		.string()
		.trim()
		.min(8, 'Número de telefone inválido.')
		.max(15, 'Número de telefone muito longo.')
		.nullable()
		.optional(),

	password: z
		.string()
		.min(8, 'A senha deve possuir ao menos 8 caracteres.')
		.max(100, 'A senha deve possuir no máximo 100 caracteres.'),

	bio: z
		.string()
		.trim()
		.max(500, 'A biografia deve possuir no máximo 500 caracteres.')
		.nullable()
		.optional()
});

export const updateUserSchema = createUserSchema.partial();

export type CreateUser = z.infer<typeof createUserSchema>;
export type UpdateUser = z.infer<typeof updateUserSchema>;
