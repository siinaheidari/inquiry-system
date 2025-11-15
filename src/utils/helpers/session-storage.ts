'use server';


import {cookies} from 'next/headers';
import {IUser} from "@/common/types/user";



export const removeSession = async (): Promise<void> => {
    const cookieStore = await cookies();
    cookieStore.delete('auth');
};

export const saveSession = async (auth: IUser) => {
    const cookieStore = await cookies()
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    cookieStore.delete('auth');

    cookieStore.set('auth', JSON.stringify(auth), {
        httpOnly: true,
        expires: expiresAt,
        secure: process?.env?.NODE_ENV === 'production'
    });
    return auth;
};


export const getSession = async (): Promise<IUser | undefined> => {
    const cookieStore = await cookies();
    const auth = cookieStore.get('auth')?.value;
    if (auth) {
        return JSON.parse(auth) as IUser;
    }
    return undefined;
};