import {defaultShouldDehydrateQuery, isServer, MutationCache, QueryClient,} from '@tanstack/react-query';

import {TFunction} from "i18next";
import {handleOnSettled} from './handle-on-settled';
import {ONE_MINUTE} from "react-tesna-utils";
import { TDefaultResponse } from '../axios/api-call';

// Type guard function
const isTDefaultResponse = (data: any): data is TDefaultResponse<any> => data && data?.status === 'success' && typeof data.message === 'string';

const mutationCache = (t: TFunction<['requestMessages']>) => new MutationCache({
  onSettled(data: TDefaultResponse<any> | unknown, error, _, __, mutation) {
    const showMessage = mutation?.meta?.showMessage ?? true;

    let requestMessage = {
      success: true,
      error: true
    };

    if (typeof showMessage === 'boolean') {
      requestMessage = {
        success: showMessage,
        error: showMessage
      };
    } else {
      requestMessage = {
        ...requestMessage,
        ...showMessage
      };
    }

    if (isTDefaultResponse(data)) {
      if (requestMessage?.success) {
        handleOnSettled({
          toastType: 'success',
          toastId: `mutationRequestSuccess/${mutation?.options?.mutationKey?.toString()}`,
          // @ts-ignore
          customMessage: mutation?.meta?.customSuccessMessage as string,
          message: data?.message,
          t
        });
      }
    } else if (error?.message) {
      if (requestMessage?.error) {
        handleOnSettled({
          // @ts-ignore
          toastType: 'error',
          toastId: `mutationRequestError/${mutation?.options?.mutationKey?.toString()}`,
          customMessage: mutation?.meta?.customErrorMessage as string,
          message: error?.message,
          t
        });
      }
    }
  }
});

function makeQueryClient(t: TFunction<'requestMessages'>) {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: ONE_MINUTE,
        retry: false,
        refetchOnWindowFocus: false
      },
      mutations: {
        retry: false
      },
      dehydrate: {
        // include pending queries in dehydration
        shouldDehydrateQuery: (query) =>
          defaultShouldDehydrateQuery(query) ||
          query.state.status === 'pending',
      },
    },
    mutationCache: mutationCache(t)
  });
}

let browserQueryClient: QueryClient | undefined = undefined;

export function getQueryClient(t?: TFunction<'requestMessages'>) {
  if (isServer) {
    // Server: always make a new query client
    return makeQueryClient(t as TFunction<'requestMessages'>);
  } else {
    // Browser: make a new query client if we don't already have one
    // This is very important, so we don't re-make a new client if React
    // suspends during the initial render. This may not be needed if we
    // have a suspense boundary BELOW the creation of the query client
    if (!browserQueryClient) browserQueryClient = makeQueryClient(t as TFunction<'requestMessages'>);
    return browserQueryClient;
  }
}