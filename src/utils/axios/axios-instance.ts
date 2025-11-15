'use client'

import axios, {AxiosError} from "axios";
import baseURL from '@/utils/axios/base-url';
import {getSession} from "@/utils/helpers/session-storage";
import {signOut} from "@/utils/helpers/signout";

const axiosInstance = axios.create({
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json'
    },
});


axiosInstance.interceptors.request.use(
    async (config) => {
        const session = await getSession();
        if (session?.tokenInfo?.accessToken) {
            config.headers.Authorization = `Bearer ${session?.tokenInfo?.accessToken}`;
        }
        return config;
    },
    async (error: AxiosError): Promise<never> => Promise.reject(error)
);


axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {

        if (error.response?.status === 401) {
            signOut()

        }
        return Promise.reject(error);
    }
);

export default axiosInstance;