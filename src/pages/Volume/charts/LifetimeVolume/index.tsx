import React from 'react';
import {
  Box,
  CircularProgress,
  Typography
} from '@mui/material';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';

import { format } from 'date-fns';
import { VolumeDataPoint, Chain, CHAIN_COLORS, TimeRange } from '../../volume';

interface LifetimeVolumeProps {
  data: VolumeDataPoint[];
  loading: boolean;
  chain: Chain;
  timeRange: TimeRange;
  viewBy: 'volume' | 'transactions' | 'users';
}


interface CustomTooltipProps {
  active?: boolean;
  payload?: any[];
  label?: number;
  chain: Chain;
  timeRange: TimeRange;
  viewBy: 'volume' | 'transactions' | 'users';
}

const CustomTooltip: React.FC<CustomTooltipProps> = ({
  active,
  payload,
  label,
  chain,
  timeRange,
  viewBy
}) => {
  if (!active || !payload || !payload.length) return null;

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    if (timeRange === '24h' || timeRange === '72h') {
      const hours = date.getUTCHours().toString().padStart(2, '0');
      const minutes = date.getUTCMinutes().toString().padStart(2, '0');
      const month = date.getUTCMonth() + 1;
      const day = date.getUTCDate();
      return `${month}/${day} ${hours}:${minutes} UTC`;
    }
    return format(new Date(timestamp), 'MMM d, yyyy');
  };

  const formatValue = (value: number) => {
    if (viewBy === 'volume') {
      return value.toLocaleString('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
    }
    return value.toLocaleString('en-US');
  };


  return (
    <Box
      sx={{
        background: 'white',
        border: '1px solid #ddd',
        borderRadius: '4px',
        padding: '8px',
        boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
      }}
    >
      <Typography variant="subtitle1" fontWeight="bold" color="black" gutterBottom>
        {formatDate(label)}
      </Typography>

      {chain === 'all' ? (
        <>
          {payload
            .sort((a, b) => b.value - a.value)
            .map((item) => (
              <Box key={item.name} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Box
                    sx={{
                      width: '12px',
                      height: '12px',
                      backgroundColor: item.color,
                      mr: 1,
                      borderRadius: '2px'
                    }}
                  />
                  <Typography variant="body2" color="black">{item.name}:</Typography>
                </Box>
                <Typography variant="body2" fontWeight="bold" color="black">
                  {formatValue(item.value)}
                </Typography>
              </Box>
            ))}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2, pt: 1, borderTop: '1px solid #eee' }}>
            <Typography variant="body2" fontWeight="bold" color="black">Total:</Typography>
            <Typography variant="body2" fontWeight="bold" color="black">
              {formatValue(payload.reduce((sum, item) => sum + item.value, 0))}
            </Typography>
          </Box>
        </>
      ) : (
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="body2">{chain.toUpperCase()}:</Typography>
          <Typography variant="body2" fontWeight="bold" color="black">
            {formatValue(payload[0].value)}
          </Typography>
        </Box>
      )}
    </Box>
  );
};

const LifetimeVolume: React.FC<LifetimeVolumeProps> = ({
  data,
  loading,
  chain,
  timeRange,
  viewBy
}) => {
  
  const xAxisFormatter = (unixTime: number) => {
    const date = new Date(unixTime);
    if (timeRange === '24h' || timeRange === '72h') {
      const hours = date.getUTCHours().toString().padStart(2, '0');
      const minutes = date.getUTCMinutes().toString().padStart(2, '0');
      const month = date.getUTCMonth() + 1;
      const day = date.getUTCDate();
      return `${month}/${day} ${hours}:${minutes}`;
    }
    return format(date, 'MMM d');
  };

  const getXAxisTicks = () => {
    if (timeRange !== '24h' && timeRange !== '72h') return undefined;

    const ticks: number[] = [];
    const interval = 3;

    for (let i = 0; i < sortedData.length; i += interval) {
      ticks.push(sortedData[i].timestamp);
    }

    const lastTimestamp = sortedData[sortedData.length - 1]?.timestamp;
    if (ticks[ticks.length - 1] !== lastTimestamp) {
      ticks.push(lastTimestamp);
    }

    return ticks;
  };

  const chainNameMap: { [key: string]: string } = {
    ethereum: 'Ethereum',
    solana: 'Solana',
    avalanche: 'Avalanche',
    blast: 'Blast',
    base: 'Base',
    arbitrum: 'Arbitrum',
    // ftm: 'Fantom',
    // sep: 'Sepolia',
    abstract: 'Abstract',
    // ber: 'Berachain',
    bsc: 'BSC',
    all: 'All Chains'
  };

  if (loading && !data.length) {
    return <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 400 }}><CircularProgress /></Box>;
  }

  if (!data.length) {
    return <Box sx={{ textAlign: 'center', padding: 2 }}><Typography variant="body1" color="textSecondary">No data available</Typography></Box>;
  }
  const totalVolume = data.reduce((sum, item) => sum + (item.total || 0), 0);
  const normalizedData = data.map((item) => {
    
    const flatChains: { [key: string]: number } = {};
    Object.entries(item.chainVolumes).forEach(([chainName, value]) => {
      
      flatChains[chainName] = value;
    });

    return {
      ...item,
      ...flatChains,
    };
  });

  const sortedData = [...normalizedData].sort((a, b) => a.timestamp - b.timestamp);
  
  return (
    <Box sx={{ width: '100%', height: 400 }}>
       <Typography variant="h6" sx={{ mb: 2 }}>
         Total Volume: {totalVolume.toLocaleString('en-US', {
           style: 'currency',
           currency: 'USD',
           minimumFractionDigits: 2,
           maximumFractionDigits: 2
         })}
       </Typography>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={sortedData}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
          <XAxis
            dataKey="timestamp"
            tickFormatter={xAxisFormatter}
            scale="time"
            type="number"
            domain={['dataMin', 'dataMax']}
            ticks={getXAxisTicks()}
          />
          <YAxis
            tickFormatter={(value) => viewBy === 'volume' ? `$${value.toLocaleString()}` : value.toLocaleString()}
            width={90}
          />
          <Tooltip content={<CustomTooltip chain={chain} timeRange={timeRange} viewBy={viewBy} />} />
          <Legend
            formatter={(value) => {
              const fullChainName = chainNameMap[value as string];
              return fullChainName || value;
            }}
          />

          {(
            chain === 'all' ? (
              Object.entries(CHAIN_COLORS)
                // .filter(([chainKey]) => sortedData[0]?.[chainKey as keyof VolumeDataPoint] !== undefined)
                .map(([chainKey, color]) => (
                  <Area
                    key={chainKey}
                    type="monotone"
                    dataKey={chainKey}
                    stackId="1"
                    stroke={color}
                    fill={color}
                    name={chainNameMap[chainKey]}
                    dot={false}
                    activeDot={{ r: 4 }}
                    connectNulls={true}
                  />
                ))
            ) : (
              <Area
                type="monotone"
                dataKey={chain}
                stackId="1"
                stroke={CHAIN_COLORS[chain]}
                fill={CHAIN_COLORS[chain]}
                name={chainNameMap[chain]}
                dot={false}
                activeDot={{ r: 4 }}
                connectNulls={true}
              />
            )
          )}
        </AreaChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default LifetimeVolume;
