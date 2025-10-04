export interface User {
  id: string;
  full_name: string;
  username: string;
  priority_tip: string;
  snipe_slippage: number;
  created_at: Date;
  referral_id: string;
  beta_tester: boolean;
  alpha_user: boolean;
  weekly_trade_count: string;
  weekly_trade_volume: number;
  referred_by: string;
  rev_share_percent_user_invite: number;
  rev_share_percent_token_call: number;
  rev_total_amount: string;
  rev_second_total_amount: string;
  rev_weekly_amount: string;
  rev_second_weekly_amount: string;
  rev_weekly_share_amount: string;
  group_name: string;
}
