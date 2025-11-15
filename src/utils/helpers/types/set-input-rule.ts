import {inputsRulesMessages} from "@/utils/helpers/inputs-rules-messages";

export type TMessagesKey = keyof typeof inputsRulesMessages;

export type TInputRuleSettings = {
  translateVars: boolean
}
