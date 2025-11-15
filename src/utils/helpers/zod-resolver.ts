import { Resolver } from "react-hook-form";
import { ZodType } from "zod";
import { set } from "lodash";
import { removeEmptyKeys } from "react-tesna-utils";

export const zodResolver =
  <T extends ZodType>(schema: T): Resolver<any> =>
  async (values) => {
    const removedEmptyKeys = removeEmptyKeys(values);

    const result = await schema.safeParseAsync(removedEmptyKeys);

    if (result.success) {
      return {
        values: {},
        errors: {},
      };
    }

    if (result.error?.issues?.length) {
      const errors = result.error?.issues?.reduce<any>((acc, error) => {
        const errorMessageParse = error?.message?.includes('{"key":')
          ? JSON?.parse(error?.message)
          : error?.message;

        if (error.path?.length) {
          acc = set(acc, error?.path, {
            type: error.code,
            message: errorMessageParse,
          });
        }

        return acc;
      }, {});

      return {
        values: {},
        errors,
      };
    }

    return {
      values: {},
      errors: {},
    };
  };
