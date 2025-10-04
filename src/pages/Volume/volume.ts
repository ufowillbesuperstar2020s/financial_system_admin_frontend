export type TimeRange = '24h' | '72h' | 'week' | 'month' | '3month' |'custom';
export type Chain = 
  | 'ethereum' | 'solana'  | 'avalanche' | 'blast' 
  | 'base' | 'arbitrum' | 'bsc'| 'abstract' | 'hyperevm'
  | 'all';

export type FilterType = 'referrer' | 'group' | 'user';
export interface VolumeDataPoint {
  timestamp: number;
  time?: string;
  chainVolumes: {
    solana: number;
    ethereum: number;
    avalanche: number;
    blast: number;
    base: number;
    arbitrum: number;
    // ftm: number;
    bsc: number;
    // sep: number;
    abstract: number;
    hyperevm: number;
    // ber: number;
  }  
  total: number;
  transactions?: number;
  users?: number;
}

export interface VolumeDataParams {
  timeRange?: TimeRange;
  chain?: Chain;
  filterType?: FilterType;
  filterValue?: string;
  startDate?: string;
  endDate?: string;
}

export interface VolumeDataResponse {
  status: boolean;
  data: VolumeDataPoint[];
  message?: string;
}

export const CHAIN_COLORS: Record<Exclude<Chain, 'all'>, string> = {
  ethereum: '#ea629f',
  solana: '#00FFAA',
  avalanche: '#E84142',
  blast: '#FCFC03',
  base: '#eae162',
  arbitrum: '#28A0F0',
  // ftm: '#1969FF',
  bsc: '#0e07a3',
  // sep: '#44e813',
  abstract: '#FF0000',
  hyperevm: '#FF7F00',
  // ber: '#47053f'
};