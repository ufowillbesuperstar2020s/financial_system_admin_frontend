import { useCallback } from 'react';
import useAxios from './index';

export type AddressInfo = {
  to_address: string;
  count: number;
  name: string | null;
};

const useOnChainSwap = () => {
  const { axiosInstance } = useAxios();
  
  const getAddressInfo = useCallback(async () => {
    const response = await axiosInstance.get<AddressInfo[]>('https://server23.looter.ai/onchain_swap_info/api/address-info');
    return response.data;
  }, [axiosInstance]);

  const updateContractName = useCallback(async (contract_address: string, name: string) => {
    await axiosInstance.post('https://server23.looter.ai/onchain_swap_info/api/update-contract-name', {
      contract_address,
      name
    });
  }, [axiosInstance]);

  return {
    getAddressInfo,
    updateContractName
  };
};

export default useOnChainSwap;