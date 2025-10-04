import axios from 'axios';

const authEndpoint = '/auth';
const BASE_URL = process.env.REACT_APP_BASE_URL;

type TokenReturnType = {
  isError: boolean;
  token?: {
    access_token: string;
    expiry_date: number;
    id_token: string;
    refresh_token: string;
    scope: string;
    token_type: string;
  };
  message?: string;
};

type MeReturnType = { email: string; canDelete: boolean };
const useAuthRequests = () => {
  const getToken = (code): Promise<TokenReturnType> =>
    axios
      .post(`${BASE_URL}${authEndpoint}`, { code })
      .then((response) => ({ isError: false, token: response.data }))
      .catch((error) => {
        console.log(error);
        return {
          isError: true,
          message: 'Failed to sign in with google.'
        };
      });

  const getRefreshToken = (refreshToken): Promise<TokenReturnType> =>
    axios
      .post(`${BASE_URL}${authEndpoint}/refresh-token`, { refreshToken })
      .then((response) => ({ isError: false, token: response.data }))
      .catch(() => ({
        isError: true,
        message: 'Failed to get refresh token.'
      }));

  
  const getMe = (idToken: string): Promise<MeReturnType> =>
    axios
      .get(`${BASE_URL}${authEndpoint}/me`, {
        headers: { Authorization: `Bearer ${idToken}` }
      })
      .then((response) => response.data);

  return { getToken, getRefreshToken, getMe }; 
};

export default useAuthRequests;
