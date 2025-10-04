export type Trade = {
  id: number;
  wallet_id: number;
  full_name: string;
  username: string;
  user_id: bigint;
  wallet_address: string;
  tx_hash: string;
  gas_cost: string;
  token_address: string;
  chain_id: number;
  native_amount: string;
  token_amount: string;
  type: string;
  order_type: string;
  order_id: string;
  fee_amount: string;
  created_at: Date;
};
