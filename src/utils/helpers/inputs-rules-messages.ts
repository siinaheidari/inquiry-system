export const inputsRulesMessages = {
  requiredInput: {
    vars: ['inputName']
  },
  requiredSelectBox: {
    vars: ['inputName']
  },
  requiredRadio: {
    vars: ['inputName']
  },
  requiredChose: {
    vars: ['inputName']
  },
  requiredUpload: {
    vars: ['inputName']
  },
  URLInvalid: {
    vars: ['inputName']
  },
  invalidEmail: {
    vars: []
  },
  invalidNationalCode: {
    vars: []
  },
  mustBeNumber: {
    vars: ['inputName']
  },
  length: {
    vars: ['inputName', 'length']
  },
  lengthNumber: {
    vars: ['inputName', 'length']
  },
  minLength: {
    vars: ['inputName', 'length']
  },
  minLengthEntry: {
    vars: ['length']
  },
  maxLength: {
    vars: ['inputName', 'length']
  },
  requiredTermsAndCondition: {
    vars: []
  },
  passwordsDoNotMatch: {
    vars: []
  },
  mobileStartWith: {
    vars: []
  },
  minLengthAmount: {
    vars: ['inputName', 'length']
  },
  maxLengthAmount: {
    vars: ['inputName', 'length']
  },
  imageUploadTypeError: {
    vars: ['inputName', 'types']
  },
  imageUploadRequired: {
    vars: ['inputName']
  },
  inputStartWith: {
    vars: ['inputName', 'startWith']
  },
  imageUploadSizeError: {
    vars: ['inputName', 'size']
  },
  inValidJson: {
    vars: []
  },
  'Password must contain at least one uppercase English letter': {
    vars: []
  },
  'Password must contain at least one number': {
    vars: []
  },
  'Please enter the correct password format': {
    vars: []
  }
} as const;
