import CryptoJS from 'crypto-js';

const getSecretKey = () => process.env.ENCRYPTION_KEY || 'default_secret';

export const encryptData = (data: string): string => {
  return CryptoJS.AES.encrypt(data, getSecretKey()).toString();
};

export const decryptData = (encryptedData: string): string => {
  const bytes = CryptoJS.AES.decrypt(encryptedData, getSecretKey());
  return bytes.toString(CryptoJS.enc.Utf8);
};
