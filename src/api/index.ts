import axios from 'axios';
import { useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from 'src/store';
import { setToken } from 'src/store/authSlice';
import useAuthRequests from './authRequests';

const BASE_URL = process.env.REACT_APP_BASE_URL;

const useAxios = () => {
  const { token } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();

  const axiosInstance = useRef(
    axios.create({
      baseURL: BASE_URL,
      headers: { 'Content-Type': 'application/json' }
    })
  );

  const { getRefreshToken } = useAuthRequests();

  const isTokenExpired = () => {
    return token.expiry_date !== 0 && token.expiry_date < Date.now();
  };

  useEffect(() => {
    const requestInterceptor = axiosInstance.current.interceptors.request.use(
      async (config) => {
        if (!token.id_token) {
          return config; // Skip authorization if no token
        }

        if (isTokenExpired()) {
          const newToken = await getRefreshToken(token.refresh_token);
          if (newToken) {
            dispatch(setToken(newToken.token)); // Update token in the Redux store
            config.headers.Authorization = `Bearer ${newToken.token.id_token}`;
          }
        } else {
          config.headers.Authorization = `Bearer ${token.id_token}`;
        }

        return config;
      }
    );

    // Clean up interceptor on component unmount
    return () => {
      axiosInstance.current.interceptors.request.eject(requestInterceptor);
    };
  }, [token, dispatch, getRefreshToken]); // Dependencies ensure proper updates

  return { axiosInstance: axiosInstance.current };
};

export default useAxios;
