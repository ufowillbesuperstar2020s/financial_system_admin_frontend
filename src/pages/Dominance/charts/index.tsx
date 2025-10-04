import React from 'react';
import { DominanceDataPoint, CHAIN_COLORS, CustomTooltipProps } from '../type';
import { format } from 'date-fns';
import { Box, Typography } from '@mui/material';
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

const chainNameMap: Record<string, string> = {
  ethereum: 'Ethereum',
  solana: 'Solana',
  avalanche: 'Avalanche',
  blast: 'Blast',
  base: 'Base',
  arbitrum: 'Arbitrum',
  bsc: 'BSC',
  abstract: 'Abstract',
  hyperevm: 'HyperEVM',
  all: 'All Chains',
};


const CustomTooltip: React.FC<CustomTooltipProps> = ({
  active,
  payload,
  label,
  chain,
  timeRange,
  originalData
}) => {
  if (!active || !payload || !payload.length || !payload[0]) return null;

  const formatDate = (timestamp: number) => format(new Date(timestamp), 'MMM d, yyyy');

  const formatValue = (value: number) => {
    if (value === 0) return '0';
    if (value < 0.000001) return value.toFixed(9).replace(/\.?0+$/, '');
    return value.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 6
    });
  };


  const originalPoint = originalData.find((point) => point.timestamp === label);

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
            .map((item) => {
              const realValue = originalPoint ? originalPoint[item.dataKey] : undefined;
              const parsedRealValue = typeof realValue === 'string' ? parseFloat(realValue) : realValue;
              return (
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
                    {parsedRealValue !== undefined ? formatValue(parsedRealValue) : '-'}
                  </Typography>
                </Box>
              );
            })}
        </>
      ) : (
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="body2" fontWeight="bold" color="black">{chain.toUpperCase()}:</Typography>
          <Typography variant="body2" color="black">
            {originalPoint ? formatValue(typeof originalPoint[chain] === 'string' ? parseFloat(originalPoint[chain]) : originalPoint[chain]) : '-'}
          </Typography>
        </Box>
      )}
    </Box>
  );
};


interface LifetimeDominanceProps {
  data: DominanceDataPoint[];
  loading: boolean;
  chain: string;
  timeRange: string;
  scaleFactor: number;
}

const LifetimeDominance: React.FC<LifetimeDominanceProps> = ({
  data,
  loading,
  chain,
  timeRange,
  scaleFactor
}) => {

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

  const transformedData = sortedData.map((item) => {
    const newItem: Record<string, number> = { timestamp: item.timestamp };

    (Object.keys(CHAIN_COLORS) as (keyof DominanceDataPoint)[]).forEach((key) => {
      const rawValue = item[key];
      const numberValue = typeof rawValue === 'string' ? parseFloat(rawValue) : rawValue;
      newItem[key] = typeof numberValue === 'number' && !isNaN(numberValue) ? numberValue ** (1 / scaleFactor) : 0;
    });

    return newItem;
  });

  const xAxisFormatter = (unixTime: number) => format(new Date(unixTime), 'MMM d');

  const getXAxisTicks = () => {
    if (!['week', 'month', '3month'].includes(timeRange)) return undefined;
    const ticks: number[] = [];
    const interval = 1;
    for (let i = 0; i < sortedData.length; i += interval) {
      ticks.push(sortedData[i].timestamp);
    }
    const lastTimestamp = sortedData[sortedData.length - 1]?.timestamp;
    if (ticks[ticks.length - 1] !== lastTimestamp) {
      ticks.push(lastTimestamp);
    }
    return ticks;
  };

  // console.log('Original sortedData:', sortedData);
  // console.log('Transformed transformedData:', transformedData);
  // console.log('Chain selected:', chain);
  // console.log('Scale factor:', scaleFactor);
  // console.log('First transformed point:', transformedData[0]);
  // console.log('=====================================');

  if (data.length === 0) {
    return (
      <Box sx={{ width: '100%', height: 400, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Typography variant="h6" color="gray">waiting data available for {chainNameMap[chain]}</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ width: '100%', height: 400 }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={transformedData}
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
          <YAxis tickFormatter={(value) => `%${value.toLocaleString()}`} width={90} />

          <Tooltip 
            content={<CustomTooltip chain={chain} timeRange={timeRange} originalData={sortedData} />} 
          />          
          <Legend
            formatter={(value) => {
              const fullChainName = chainNameMap[value as string];
              return fullChainName || value;
            }}
          />

          {chain === 'all' ? (
            Object.entries(CHAIN_COLORS)
              // .filter(([chainKey]) => data[0]?.[chainKey as keyof DominanceDataPoint] !== undefined)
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
          )}
        </AreaChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default LifetimeDominance;
