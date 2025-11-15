'use server';


import {cookies} from "next/headers";


export const saveTheme = async (primaryColor: string) => {
    const cookieStore = await cookies();
    const expiresAt = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000);


    cookieStore.delete("primaryColor");

    cookieStore.set("primaryColor", primaryColor, {
        httpOnly: true,
        expires: expiresAt,
        secure: process?.env?.NODE_ENV === "production",
    });
    return primaryColor;
};

export const getTheme = async (): Promise<string | undefined> => {
    const cookieStore = await cookies();
    const color = cookieStore.get("primaryColor")?.value;
    return color || undefined;
};