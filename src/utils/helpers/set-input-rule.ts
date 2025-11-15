import {inputsRulesMessages} from "@/utils/helpers/inputs-rules-messages";
import {TInputRuleSettings, TMessagesKey} from "@/utils/helpers/types/set-input-rule";

export const setInputRule = <T extends TMessagesKey>(
  key: T,
  vars?: { [key in typeof inputsRulesMessages[T]['vars'][number]]: string | number | unknown },
  settings: TInputRuleSettings = {
    translateVars: true
  }
) => {
  const messageText = {
    key,
    vars,
    settings
  };

  return JSON.stringify(messageText);
};
