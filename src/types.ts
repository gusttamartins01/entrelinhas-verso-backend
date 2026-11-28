export type ValidationFieldError = {
	field: string;
	message: string;
};

export type Page = { page: number };

export type Role = {
	id: number;
	name: string;
};

export type User = {
	id: number;
	name: string;
	username: string;
	email: string;
	password: string;
	phone?: string | null;
	bio?: string | null;
	avatar?: string | null;
	isActive: boolean;
	emailVerifiedAt?: Date | null;
	roleId: number;
	createdAt: Date | string;
	updatedAt: Date | string;
};

export type PublicUser = Pick<
	User,
	| 'id'
	| 'name'
	| 'username'
	| 'email'
	| 'phone'
	| 'bio'
	| 'avatar'
	| 'isActive'
	| 'emailVerifiedAt'
	| 'roleId'
	| 'createdAt'
	| 'updatedAt'
>;
export type ArtistProfile = {
	id: number;
	userId: number;
	biography?: string | null;
	coverImage?: string | null;
	createdAt: Date | string;
	updatedAt: Date | string;
};
