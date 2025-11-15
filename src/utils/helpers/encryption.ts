
import CryptoJS from "crypto-js";

const SECRET_KEY =  process.env.NEXT_PUBLIC_APP_MAP_TOKEN;

export const encryptData = (data: object) => {
    const jsonData = JSON.stringify(data);
    // @ts-ignore
    const encrypted = CryptoJS.AES.encrypt(jsonData, SECRET_KEY).toString();
    return encodeURIComponent(encrypted);
};

export const decryptData = (cipherText: any) => {
    try {
        const decoded = decodeURIComponent(cipherText);
        // @ts-ignore
        const bytes = CryptoJS.AES.decrypt(decoded, SECRET_KEY);
        const decrypted = bytes.toString(CryptoJS.enc.Utf8);
        return JSON.parse(decrypted);
    } catch (e) {
        console.error("Decryption error:", e);
        return null;
    }
};
