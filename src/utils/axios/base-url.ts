
const baseURL = {
  authURL: process.env.NEXT_PUBLIC_APP_AUTH_URL+'/api' as string,
  walletURL: process.env.NEXT_PUBLIC_APP_WALLET_URL+'/api/v1' as string,
  baseUrl: process.env.NEXT_PUBLIC_APP_BACKEND_URL as string,
  imageUrl: 'https://files.satpay.ir' as string,
};
export default baseURL;
