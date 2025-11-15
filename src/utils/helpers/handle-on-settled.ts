import {THandleOnSettled} from '@/utils/helpers/types/handle-on-settled';
import {addToast, cn} from '@heroui/react';


export const handleOnSettled = ({
                                    toastType,
                                    message,
                                    toastId,

                                }: THandleOnSettled) => {
    // const findMessage = requestMessages.find(item => item?.text === message);
    return addToast({
        description: message,
        color: toastType,
        classNames: {
            base: cn([
                "standalone:!mt-10",

            ]),
        }
    })

    return (`${toastType}-${message}-${toastId}` as any);
};