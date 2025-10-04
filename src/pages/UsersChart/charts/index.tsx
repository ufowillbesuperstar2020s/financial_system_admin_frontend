import React, { useEffect, useState } from 'react';
import { newUser } from 'src/api/newUserRequest';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { TextField, MenuItem, CircularProgress, Typography, Box } from '@mui/material';
import { format } from 'date-fns';

enum ViewMode {
  BY_SIGNUP = "By Signup",
  BY_TX = "By First Trade"
}

enum TimeRange {
  WEEK = 'week',
  MONTH = 'month',
  THREE_MONTH = '3month'
}

const RANGE_DAYS: Record<TimeRange, number> = {
  [TimeRange.WEEK]: 7,
  [TimeRange.MONTH]: 30,
  [TimeRange.THREE_MONTH]: 90,
};
interface UserMetric {
  date: string;
  timestamp: number;
  current: number;
  solana: number;
  ethereum: number;
  avalanche: number;
  blast: number;
  base: number;
  arbitrum: number;
  bsc: number;
  abstract: number;
  hyperevm: number;
}

const CHAIN_COLORS = {
  abstract: '#FF6B6B',
  hyperevm: '#00FFA3',
  solana: '#9945FF',
  ethereum: '#627EEA',
  base: '#0052FF',
  bsc: '#F3BA2F',
  avalanche: '#E84142',
  blast: '#FCFCFD',
  arbitrum: '#28A0F0',
};

const UsersMetricsChart: React.FC = () => {
  const { fetchGroupChartData } = newUser();
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.BY_SIGNUP);
  const [timeRange, setTimeRange] = useState<TimeRange>(TimeRange.WEEK);
  const [data, setData] = useState<UserMetric[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadData = async (range: TimeRange): Promise<void> => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchGroupChartData(range);

      const chartData: UserMetric[] = response.map((item: any) => ({
        date: item.date,
        timestamp: new Date(item.date).getTime(),
        current: Number(item.current),        
        solana: Number(item.chainVolumes.solana || 0),
        ethereum: Number(item.chainVolumes.ethereum || 0),
        avalanche: Number(item.chainVolumes.avalanche || 0),
        blast: Number(item.chainVolumes.blast || 0),
        base: Number(item.chainVolumes.base || 0),
        arbitrum: Number(item.chainVolumes.arbitrum || 0),
        bsc: Number(item.chainVolumes.bsc || 0),
        abstract: Number(item.chainVolumes.abstract || 0),
        hyperevm: Number(item.chainVolumes.hyperevm || 0),
      }));
      
      const sortedData = [...chartData].sort((a, b) => a.timestamp - b.timestamp);
      setData(sortedData);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load chart data';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData(timeRange);
  }, [timeRange]);

  const formatTooltipValue = (value: number, name: string): [string, string] => {
    return [value.toLocaleString(), name];
  };

  return (
    <div>
      <Box display="flex" gap={2} mb={2}>
        <TextField
          select
          label="View By"
          value={viewMode}
          onChange={(e) => setViewMode(e.target.value as ViewMode)}
          size="small"
        >
          {Object.values(ViewMode).map((mode) => (
            <MenuItem key={mode} value={mode}>
              {mode}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          select
          label="Time Range"
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value as TimeRange)}
          size="small"
        >
          {Object.values(TimeRange).map((range) => (
            <MenuItem key={range} value={range}>
              {range === TimeRange.THREE_MONTH ? '3 Month' : range.charAt(0).toUpperCase() + range.slice(1)}
            </MenuItem>
          ))}
        </TextField>
      </Box>
      {loading && <CircularProgress />}
      {error && <Typography color="error">{error}</Typography>}

      {!loading && !error && (
        <ResponsiveContainer width="100%" height={400}>
          <AreaChart data={data}>
            <XAxis 
              dataKey="timestamp" 
              tickFormatter={(timestamp) => {
                const date = new Date(timestamp);
                return format(date, 'MMM d');
              }}
              scale="time"
              type="number"
              domain={['dataMin', 'dataMax']}
            />
            <YAxis />
            <Tooltip
              formatter={formatTooltipValue}
              labelFormatter={(timestamp) => {
                const date = new Date(timestamp);
                return `Date: ${format(date, 'MMM d, yyyy')}`;
              }}
            />
            <Legend />
            {viewMode === ViewMode.BY_SIGNUP ? (
              <Area
                type="monotone"
                dataKey="current"
                stroke="#8884d8"
                name={`Last ${timeRange}`}
                fill="none"
              />
            ) : (
              <>
                {Object.entries(CHAIN_COLORS).map(([chain, color]) => (
                  <Area
                    key={chain}
                    type="monotone"
                    dataKey={chain}
                    stackId="1"
                    stroke={color}
                    fill={color}
                    name={chain.charAt(0).toUpperCase() + chain.slice(1)}
                  />
                ))}
              </>
            )}
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};

export default UsersMetricsChart;
