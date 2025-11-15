import {FieldValues, UseFormTrigger} from "react-hook-form";


export const formValidate = async <TFieldValues extends FieldValues>(trigger: UseFormTrigger<TFieldValues>) => {
    if (await trigger()) {
        return Promise.resolve();
    }
    return Promise.reject('form validate error');
};
