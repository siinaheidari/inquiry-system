import {AxiosRequestConfig, AxiosResponse} from 'axios';
import {cache} from 'react';
import axiosInstance from "@/utils/axios/axios-instance";
import baseUrl from "@/utils/axios/base-url";

export type TDefaultResponse<T = any> = {
    hasError:boolean,
    message: string,
    response:T,
    output?:T,
}


export const apiCall = cache(async <TResponse = any>({
                                                                           url,
                                                                           method = 'post',
                                                                           data,
                                                                           params,
                                                                           type="wallet",
                                                                           headers,
                                                                           ...rest
                                                                       }: AxiosRequestConfig&{type?:"auth"|"wallet"}): Promise<TDefaultResponse<TResponse>> => {

    const result = await axiosInstance.request(
        {
            baseURL: type == 'auth' ? baseUrl?.authURL : baseUrl?.walletURL,
            method,
            url,
            params,
            data,
            headers,
            ...rest
        }
    );

    return result?.data;
});
