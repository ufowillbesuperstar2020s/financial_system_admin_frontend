import { ChangeEvent, useEffect, useState } from 'react';
import LoadingOverlay from 'react-loading-overlay-ts';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  Box, Button, Card, Checkbox, Divider, FormControlLabel,
  Table, TableBody, TableCell, TableContainer, TableHead,
  TablePagination, TableRow, TextField, Typography, Toolbar
} from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';

import abstractXpData from 'src/api/abstractXpData';
import { Point } from 'src/models/point';
import { convertToCSV, downloadCSV } from 'src/utils/csvUtils';

const AbstractXpTable = () => {
  const { pointRequest } = abstractXpData();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialPage = parseInt(searchParams.get('page') || '1') - 1;
  const initialLimit = parseInt(searchParams.get('limit') || '10');
  const [page, setPage] = useState<number>(initialPage);
  const [gotoPage, setGotoPage] = useState((initialPage + 1).toString());
  const [limit, setLimit] = useState<number>(initialLimit);
  const [loading, setLoading] = useState(true);
  const [pointData, setPointData] = useState<Point[]>([]);
  const [totalCounts, setTotalCounts] = useState(0);
  const [includeCurrentWeek, setIncludeCurrentWeek] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const getPoint = async () => {
    setLoading(true);
    try {
      const response = await pointRequest(page, limit, includeCurrentWeek);
      setPointData(response.data);
      setTotalCounts(response.totalCount);
      setSearchParams({
        page: (page + 1).toString(),
        limit: limit.toString()
      });
    } catch (error) {
      console.error(error);
      toast.error('Failed to get point data.', {
        position: 'top-right',
        autoClose: 1500
      });
    } finally {
      setLoading(false);
    }
    setGotoPage((page + 1).toString());
  };

  useEffect(() => {
    getPoint();
  }, [page, limit, includeCurrentWeek]);

  const handlePageChange = (_event: any, newPage: number): void => {
    setPage(newPage);
  };

  const handleLimitChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setPage(0);
    setLimit(parseInt(event.target.value));
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const response = await pointRequest(0, 10000, false, true);
      
      const headers = [
        { key: 'user_id', label: 'User ID' },
        { key: 'name', label: 'Username' },
        { key: 'agw_address', label: 'Global Wallet Address' },
        { key: 'eth', label: 'Trade Volume (ETH)' },
        { key: 'usd', label: 'Trade Volume (USD)' },
        { key: 'count', label: 'Trade Count' }
      ];

      const formattedData = response.data.map(item => {
        return {
          user_id: item.user_id,
          name: item.name,
          agw_address: item.agw_address || '',
          eth: item.eth.toFixed(4),
          usd: item.usd.toFixed(2),
          count: item.count
        };
      });

      const startDate = new Date(response.time_from * 1000).toISOString().split('T')[0];
      const endDate = new Date(response.time_to * 1000).toISOString().split('T')[0];
      
      downloadCSV(
        convertToCSV(formattedData, headers),
        `TradeVolume_${startDate}_to_${endDate}.csv`
      );
    } catch (error) {
      toast.error('Export failed', { position: 'top-right' });
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <Card>
      <Toolbar sx={{ justifyContent: 'space-between', p: 2 }}>
        <FormControlLabel
          control={
            <Checkbox 
              checked={includeCurrentWeek}
              onChange={(e) => {
                setIncludeCurrentWeek(e.target.checked);
                setPage(0);
              }}
              disabled={isExporting}
            />
          }
          sx={{px: 3}}
          label="Show current week volume data"
        />
        <Button
          variant="contained"
          color="primary"
          startIcon={<DownloadIcon />}
          onClick={handleExport}
          disabled={pointData.length === 0 || loading || isExporting}
        >
          {isExporting ? 'Exporting...' : 'Export CSV'}
        </Button>
      </Toolbar>

      <Divider />
      <TableContainer>
        <LoadingOverlay active={loading} spinner>
          <Table>
            {pointData.length > 0 ? (
              <>
                <TableHead>
                  <TableRow>
                    <TableCell align="center">User Id</TableCell>
                    <TableCell align="center">Username</TableCell>
                    <TableCell align="center">Global wallet address</TableCell>
                    <TableCell align="center">Trade Volume (ETH)</TableCell>
                    <TableCell align="center">Trade Volume (USD)</TableCell>
                    <TableCell align="center">Counts</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {pointData.map((point) => {
                    return (
                      <TableRow hover key={point.user_id}>
                        <TableCell align="center">{point.user_id}</TableCell>
                        <TableCell align="center">{point.name}</TableCell>
                        <TableCell align="center">{point.agw_address}</TableCell>
                        <TableCell align="center">{point.eth.toFixed(4)}</TableCell>
                        <TableCell align="center">${point.usd.toFixed(2)}</TableCell>
                        <TableCell align="center">{point.count}</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </>
            ) : (
              <TableBody>
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    {loading ? 'Loading...' : 'No data available'}
                  </TableCell>
                </TableRow>
              </TableBody>
            )}
          </Table>
        </LoadingOverlay>
      </TableContainer>

      <Box p={2} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
        <TablePagination
          component="div"
          count={totalCounts}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleLimitChange}
          page={page}
          rowsPerPage={limit}
          rowsPerPageOptions={[5, 10, 25, 30]}
        />
      </Box>
    </Card>
  );
};

export default AbstractXpTable;