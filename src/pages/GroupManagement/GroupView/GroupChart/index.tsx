import React, { useEffect, useState } from 'react';
import { useGroupChartApi } from 'src/api/groupChart';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { 
  TextField, 
  MenuItem, 
  useTheme, 
  Box, 
  CircularProgress,
  Typography 
} from '@mui/material';

const timeRanges = ['week', 'month', '3month'] as const;

interface GroupChartDataItem {
  date: string;
  groups: Record<string, string>;
}

const GroupChartPage: React.FC = () => {
  const { fetchGroupChartData } = useGroupChartApi();
  const [data, setData] = useState<GroupChartDataItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [timeRange, setTimeRange] = useState<(typeof timeRanges)[number]>('month');
  const [allGroups, setAllGroups] = useState<string[]>([]);
  const theme = useTheme();

  const loadData = async (range: typeof timeRange) => {
    setLoading(true);
    setError(null);
    try {
      const groupData = await fetchGroupChartData(range);
      setData(groupData);
      
      
      if (groupData.length > 0) {
        setAllGroups(Object.keys(groupData[0].groups));
      } else {
        setAllGroups([]);
      }
    } catch (err) {
      setError('Failed to load group chart data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData(timeRange);
  }, [timeRange]);

  const formatXAxisTick = (date: string) => {
    const d = new Date(date);
    switch (timeRange) {
      case 'week':
        return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      case 'month':
        return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      case '3month':
        return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      default:
        return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  const formatTooltipDate = (date: string) => {
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const colors = [
    theme.palette.primary.main,
    theme.palette.secondary.main,
    theme.palette.error.main,
    theme.palette.warning.main,
    theme.palette.info.main,
    theme.palette.success.main,
    '#8884d8',
    '#82ca9d',
    '#ffc658',
    '#a4de6c',
    '#d0ed57',
    '#ff8042',
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <Box
          sx={{
            background: theme.palette.background.paper,
            p: 1,
            border: `1px solid ${theme.palette.divider}`,
            borderRadius: 1,
            boxShadow: theme.shadows[1],
          }}
        >
          <Typography variant="subtitle2" fontWeight="bold">
            {formatTooltipDate(label)}
          </Typography>
          {payload
            .sort((a: any, b: any) => b.value - a.value)
            .map((item: any, index: number) => (
              <Typography 
                key={index} 
                variant="body2"
                sx={{ color: item.color }}
              >
                {item.name}: {Number(item.value).toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2
                })}
              </Typography>
            ))}
        </Box>
      );
    }
    return null;
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3, display: 'flex', alignItems: 'center' }}>
        <TextField
          select
          label="Time Range"
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value as typeof timeRange)}
          size="small"
          disabled={loading}
          sx={{ minWidth: 120 }}
        >
          {timeRanges.map(range => (
            <MenuItem key={range} value={range}>
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      {loading ? (
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: 400 
        }}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: 400,
          color: 'error.main'
        }}>
          <Typography>{error}</Typography>
        </Box>
      ) : (
        <Box sx={{ height: 500 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} />
              <XAxis 
                dataKey="date" 
                tickFormatter={formatXAxisTick}
                tick={{ fill: theme.palette.text.primary }}
              />
              <YAxis 
                domain={[0, 'auto']} 
                tickFormatter={(v) => v.toLocaleString()} 
                width={80}
                tick={{ fill: theme.palette.text.primary }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              {allGroups.map((groupName, index) => (
                <Area
                  key={groupName}
                  type="monotone"
                  dataKey={`groups.${groupName}`}
                  name={groupName}
                  stackId="1"
                  stroke={colors[index % colors.length]}
                  fill={colors[index % colors.length]}
                  strokeWidth={2}
                  connectNulls
                  isAnimationActive={false}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        </Box>
      )}
    </Box>
  );
};

export default GroupChartPage;