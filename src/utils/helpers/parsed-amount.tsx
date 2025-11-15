export const parsedAmount = (amount: string) => amount?.replace(/\D/g, '').replace(/^[0+]/, '');
