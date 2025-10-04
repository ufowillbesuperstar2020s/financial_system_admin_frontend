import { useEffect, useState } from 'react';
import LoadingOverlay from 'react-loading-overlay-ts';
import { toast } from 'react-toastify';
import {
  Box,
  CardHeader,
  Divider,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Tooltip
} from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { ChainId, getChainConfig } from 'src/config';

interface Wallet {
  name: string;
  address: string;
  chainId: ChainId;
  usdValue?: string;
  error?: string;
  wallet_id?: string;
}

const BIRDEYE_API_KEY = 'xxx';
const LOW_BALANCE = 500;

const PRICE_TOKENADDRESS = {
  [ChainId.Solana]: 'So11111111111111111111111111111111111111112',
  [ChainId.Ethereum]: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2',
  [ChainId.Bsc]: '0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c'
};

const CHAIN_GROUPS = {
  ETHEREUM_BASED: [ChainId.Ethereum, ChainId.Abstract, ChainId.Base],
  BSC: [ChainId.Bsc],
  SOLANA: [ChainId.Solana]
};

const WalletTable = () => {
  const [loading, setLoading] = useState(true);
  const [wallets, setWallets] = useState<Wallet[]>([
    {
      name: 'Expenses Wallet',
      address: '9RYzScdD37VhReUPjgjAYkghVpfGHYfxwP19JwJWQDX4',
      chainId: ChainId.Solana,
      wallet_id: 'expenses-wallet'
    },
    {
      name: 'Solana Ref Wallet',
      address: 'FgQW1AaK8WCictAn9BRAX3VYPQDhBnXzsXCQSfEufNL',
      chainId: ChainId.Solana
    },
    {
      name: 'ETH Ref Share Wallet',
      address: '0x57f392dfe7b7f415b0e24bdb204baa0977eb6f45',
      chainId: ChainId.Ethereum,
      wallet_id:'eth-wallet'
    },
    {
      name: 'ABS Ref Share Wallet',
      address: '0x57f392dfe7b7f415b0e24bdb204baa0977eb6f45',
      chainId: ChainId.Abstract,
      wallet_id:'abs-wallet'
    },
    {
      name: 'Base Ref Share Wallet',
      address: '0x57f392dfe7b7f415b0e24bdb204baa0977eb6f45',
      chainId: ChainId.Base,
      wallet_id: 'base-wallet'
    },
    {
      name: 'BSC Ref Share Wallet',
      address: '0x57f392dfe7b7f415b0e24bdb204baa0977eb6f45',
      chainId: ChainId.Bsc,
      wallet_id: 'bsc-wallet'
    }
  ]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Address copied !!!', {
      position: 'top-right',
      autoClose: 1500
    });
  };

  const openExplorer = (address: string, chainId: ChainId) => {
    const chainConfig = getChainConfig(chainId);
    window.open(`${chainConfig.explorerUrl}/address/${address}`, '_blank');
  };

  const fetchExpensesWalletTotal = async (address: string) => {
    try {
      const response = await fetch(
        `https://public-api.birdeye.so/v1/wallet/token_list?wallet=${address}`,
        {
          method: 'GET',
          headers: {
            'accept': 'application/json',
            'x-chain': 'solana',
            'X-API-KEY': BIRDEYE_API_KEY
          }
        }
      );
      
      const data = await response.json();
      if (!data.success) {
        throw new Error('Failed to fetch wallet total');
      }
      return data.data.totalUsd.toFixed(2);
    } catch (error) {
      console.error('Error fetching expenses wallet total:', error);
      throw error;
    }
  };

  const fetchTokenPrice = async (chainId: ChainId) => {
    try {
      const tokenAddress = CHAIN_GROUPS.ETHEREUM_BASED.includes(chainId)
        ? PRICE_TOKENADDRESS[ChainId.Ethereum]
        : PRICE_TOKENADDRESS[chainId];
      
      const chainConfig = getChainConfig(chainId);
      const response = await fetch(
        `https://public-api.birdeye.so/defi/price?address=${tokenAddress}`,
        {
          method: 'GET',
          headers: {
            'accept': 'application/json',
            'x-chain': chainConfig.name.toLowerCase(),
            'X-API-KEY': BIRDEYE_API_KEY
          }
        }
      );
      
      const data = await response.json();
      if (!data.success) {
        throw new Error('Failed to fetch price');
      }
      return data.data.value as number;
    } catch (error) {
      console.error(`Error fetching ${chainId} price:`, error);
      throw error;
    }
  };

  const fetchSolanaBalance = async (address: string) => {
    try {
      const response = await fetch('https://solana-rpc.publicnode.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          jsonrpc: '2.0',
          id: 1,
          method: 'getBalance',
          params: [address]
        })
      });
      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error.message);
      }
      
      const chainConfig = getChainConfig(ChainId.Solana);
      const balance = data.result.value / 10**chainConfig.decimal;
      const price = await fetchTokenPrice(ChainId.Solana);
      return (balance * price).toFixed(2);
    } catch (error) {
      console.error('Error fetching Solana balance:', error);
      throw error;
    }
  };

  const fetchOtherBalance = async (address: string, chainId: ChainId) => {
    try {
      let rpcUrl;
      switch (chainId) {
        case ChainId.Ethereum:
          rpcUrl = 'https://ethereum-rpc.publicnode.com';
          break;
        case ChainId.Abstract:
          rpcUrl = 'https://api.mainnet.abs.xyz';
          break;
        case ChainId.Base:
          rpcUrl = 'https://base-rpc.publicnode.com';
          break;
        case ChainId.Bsc:
          rpcUrl = 'https://bsc-rpc.publicnode.com';
          break;
        default:
          throw new Error('Unsupported chain');
      }

      const response = await fetch(rpcUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          jsonrpc: '2.0',
          id: 1,
          method: 'eth_getBalance',
          params: [address, 'latest']
        })
      });
      const data = await response.json();
      if (data.error) {
        throw new Error(data.error.message);
      }
      
      const chainConfig = getChainConfig(chainId);
      const wei = parseInt(data.result, 16);
      const balance = wei / 10**chainConfig.decimal;
      
      const priceChainId = CHAIN_GROUPS.ETHEREUM_BASED.includes(chainId) 
        ? ChainId.Ethereum 
        : chainId;
      const price = await fetchTokenPrice(priceChainId);
      return (balance * price).toFixed(2);
    } catch (error) {
      console.error(`error ${chainId} balance:`, error);
      throw error;
    }
  };

  const fetchBalances = async () => {
    setLoading(true);
    try {
      const updatedWallets = await Promise.all(
        wallets.map(async (wallet) => {
          try {
            let usdValue;
            if (wallet.wallet_id === 'expenses-wallet') {
              usdValue = await fetchExpensesWalletTotal(wallet.address);
            } else if (wallet.chainId === ChainId.Solana) {
              usdValue = await fetchSolanaBalance(wallet.address);
            } else {
              usdValue = await fetchOtherBalance(wallet.address, wallet.chainId);
            }
            return { 
              ...wallet, 
              usdValue,
              error: undefined 
            };
          } catch (error) {
            return { ...wallet, balance: undefined, error: error.message };
          }
        })
      );
      setWallets(updatedWallets);
    } catch (error) {
      toast.error('failed to fetch wallet balances', {
        position: 'top-right',
        autoClose: 1500
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBalances();
  }, []);

  return (
    <Paper>
      <CardHeader title="Wallet Balances (USD)" />
      <Divider />
      <Box display="flex" justifyContent="center">
        <TableContainer style={{ maxWidth: '100%' }}>
          <LoadingOverlay
            active={loading}
            spinner
            styles={{
              wrapper: (base) => ({
                ...base,
                width: '100%'
              })
            }}
          >
            <Table sx={{ overflowX: 'auto', width: '100%' }}>
              <TableHead style={{ height: '80px', width: '100%' }}>
                <TableRow style={{ width: '100%' }}>
                  <TableCell align="center">No</TableCell>
                  <TableCell align="center">Wallet Name</TableCell>
                  <TableCell align="center">Address</TableCell>
                  <TableCell align="center">USD Value</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {wallets.map((wallet, index) => {
                  const isLowBalance = wallet.usdValue && parseFloat(wallet.usdValue) < LOW_BALANCE;
                  return (
                    <TableRow hover key={`row-${wallet.wallet_id || wallet.address}`}>
                      <TableCell align="center">{index + 1}</TableCell>
                      <TableCell align="center">{wallet.name}</TableCell>
                      <TableCell align="center" sx={{ wordBreak: 'break-all' }}>
                        <Box display="flex" alignItems="center" justifyContent="center">
                          <span 
                            style={{ cursor: 'pointer', textDecoration: 'underline' }}
                            onClick={() => openExplorer(wallet.address, wallet.chainId)}
                          >
                            {wallet.address}
                          </span>
                          <Tooltip title="Copy address">
                            <IconButton
                              size="small"
                              onClick={() => copyToClipboard(wallet.address)}
                              sx={{ ml: 1 }}
                            >
                              <ContentCopyIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </TableCell>
                      <TableCell align="center">
                        {wallet.error ? (
                          <Tooltip title={wallet.error}>
                            <span style={{ color: 'red' }}>Error</span>
                          </Tooltip>
                        ) : wallet.usdValue ? (
                          <span style={{ color: isLowBalance ? 'red' : 'inherit' }}>
                            ${wallet.usdValue}
                          </span>
                        ) : (
                          'Loading........'
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </LoadingOverlay>
        </TableContainer>
      </Box>
    </Paper>
  );
};

export default WalletTable;