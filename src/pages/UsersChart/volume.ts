export type TimeRange = '24h' | '72h' | 'week' | 'month' | '3month';
export type Chain = 
  | 'eth' | 'sol'  | 'avax' | 'blast' 
  | 'base' | 'arb' | 'bsc'| 'abs' 
  | 'all';

export type FilterType = 'referrer' | 'group' | 'user';
export interface VolumeDataPoint {
  timestamp: number;
  time?: string;
  sol: number;
  eth: number;
  avax: number;
  blast: number;
  base: number;
  arb: number;
  // ftm: number;
  bsc: number;
  // sep: number;
  abs: number;
  // ber: number;
  total: number;
  transactions?: number;
  users?: number;
}

export interface VolumeDataParams {
  timeRange?: TimeRange;
  chain?: Chain;
  filterType?: FilterType;
  filterValue?: string;
}

export interface VolumeDataResponse {
  status: boolean;
  data: VolumeDataPoint[];
  message?: string;
}

export const CHAIN_COLORS: Record<Exclude<Chain, 'all'>, string> = {
  eth: '#ea629f',
  sol: '#00FFAA',
  avax: '#E84142',
  blast: '#FCFC03',
  base: '#eae162',
  arb: '#28A0F0',
  // ftm: '#1969FF',
  bsc: '#0e07a3',
  // sep: '#44e813',
  abs: '#FF0000',
  // ber: '#47053f'
};