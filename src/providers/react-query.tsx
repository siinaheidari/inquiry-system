"use client";

import {FC, PropsWithChildren} from "react";
import {MutationCache, QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {ReactQueryDevtools} from "@tanstack/react-query-devtools";

import {handleOnSettled} from "@/utils/helpers/handle-on-settled";



const mutationCache = () => new MutationCache({
    onSettled(data: any, error: any, variables, context, mutation) {
        if (data) {
            handleOnSettled({
                toastType: "success",
                toastId: `mutationRequestSuccess/${mutation?.options?.mutationKey?.toString()}`,
                message: data?.data?.message||"Success",

            });
        } else if (error?.response) {
            handleOnSettled({
                toastType: "danger",
                toastId: `mutationRequestError/${mutation?.options?.mutationKey?.toString()}`,
                message: error?.response?.data?.output||"Error",

            });
        }
    }
});

function makeQueryClient() {
    return new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: 60 * 1000,
                gcTime: 60 * 1000 * 2,
                retry: false,
                refetchOnWindowFocus: false
            },
            mutations: {
                retry: false
            }
        },
        mutationCache: mutationCache()
    });
}

let browserQueryClient: QueryClient | undefined = undefined;

function getQueryClient() {
    if (typeof window === "undefined") {

        return makeQueryClient();
    } else {

        if (!browserQueryClient) browserQueryClient = makeQueryClient();
        return browserQueryClient;
    }
}

const ReactQuery: FC<PropsWithChildren> = ({children}) => {

    const queryClient = getQueryClient();

    return (
        <QueryClientProvider client={queryClient}>
            {children}
            <ReactQueryDevtools initialIsOpen={false}/>
        </QueryClientProvider>
    );
};

export default ReactQuery;
