export type TimeRange = 'week' | 'month' | '3month';  

export type Chain = 
  | 'ethereum' | 'solana' | 'avalanche' | 'blast' 
  | 'base' | 'arbitrum' | 'bsc' | 'abstract' | 'hyperevm'
  | 'all';

export type FilterType = 'referrer' | 'group' | 'user';  


export interface DominanceDataPoint {
  timestamp: number;
  time?: string;
  sol: number;
  chainVolumes: {
    ethereum: number;
    avalanche: number;
    blast: number;
    base: number;
    arbitrum: number;
    bsc: number;
    abstract: number;
    hyperevm: number;
  }
  total: number;
}


export interface DominanceDataParams {
  timeRange?: TimeRange;
  chain?: Chain;
}


export interface DominanceDataResponse {
  status: boolean;
  data: DominanceDataPoint[];
  message?: string;
}

export const CHAIN_COLORS: Record<Exclude<Chain, 'all'>, string> = {
  ethereum: '#ea629f',
  solana: '#00FFAA',
  avalanche: '#E84142',
  blast: '#FCFC03',
  base: '#eae162',
  arbitrum: '#28A0F0',
  bsc: '#0e07a3',
  abstract: '#FF0000',
  hyperevm: '#FF8C00'
};

interface CustomTooltipProps {
  active?: boolean;
  payload?: any[];
  label?: number;
  chain: string;
  timeRange: string;
  originalData: DominanceDataPoint[];
}

export type { CustomTooltipProps }; 