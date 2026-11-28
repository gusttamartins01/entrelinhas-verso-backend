export type ValidationFieldError = {
	field: string;
	message: string;
};

export type Role = {
	id: number;
	name: string;
};

export type User = {
	id: number;
	name: string;
	username: string;
	email: string;
	phone?: string | null;
	password: string;
	bio?: string | null;
	avatar?: string | null;
	isActive: boolean;
	emailVerifiedAt?: Date | null;
	roleId: number;
	createdAt: Date | string;
	updatedAt: Date | string;
};

export type ArtistProfile = {
	id: number;
	userId: number;
	biography?: string | null;
	coverImage?: string | null;
	createdAt: Date | string;
	updatedAt: Date | string;
};
