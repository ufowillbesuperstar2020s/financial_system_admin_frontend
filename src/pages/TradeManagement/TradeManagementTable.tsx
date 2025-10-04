import { ChangeEvent, useEffect, useState } from 'react';
import LoadingOverlay from 'react-loading-overlay-ts';
import { toast } from 'react-toastify';
import {
  Box,
  Button,
  Card,
  CardHeader,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';

import useTradeRequests from 'src/api/tradeRequests';
import { Trade } from 'src/models/trade';
import {
  findDiffBetweenDates,
  formatNativeAmount,
  getOmittedAddress
} from 'src/utils';
import { ChainId, getChainConfig } from 'src/config';
import { useSearchParams } from 'react-router-dom';

const useStyles = makeStyles(() => ({
  hoverStyle: {
    cursor: 'pointer'
  },
  filterInput: {
    width: '110px',
    minWidth: '90px',
    '& input': {
      fontSize: '12px',
      padding: '6px 8px',
      textAlign: 'center'
    }
  },
  tableHeadCell: {
    textAlign: 'center',
    verticalAlign: 'middle',
    padding: '6px 8px',
    whiteSpace: 'nowrap'
  },
  tableBodyCell: {
    textAlign: 'center',
    verticalAlign: 'middle',
    padding: '6px 8px',
    whiteSpace: 'nowrap'
  }
}));

type Filters = {
  id?: string;
  user_id?: string;
  username?: string;
  full_name?: string;
  referred_by?: string;
  chain_name?: string;
  wallet_address?: string;
  token_address?: string;
  order_type?: string;
  order_id?: string;
};

type TradeWithUser = Trade & {
  username?: string | null;
  full_name?: string | null;
  referred_by?: string | number | null;
};

const TradesManagementTable = () => {
  const { getTradesRequest } = useTradeRequests();
  const [page, setPage] = useState(0);
  const [gotoPage, setGotoPage] = useState('');
  const [limit, setLimit] = useState(10);
  const [loading, setLoading] = useState(true);
  const [tradesData, setTradesData] = useState<TradeWithUser[]>([]);
  const [totalCounts, setTotalCounts] = useState(0);
  const [filters, setFilters] = useState<Filters>({});
  const [tempFilters, setTempFilters] = useState<Filters>({});
  const [searchParams] = useSearchParams();
  const filter = searchParams.get('userId') || '';
  useEffect(() => {
    if (filter) {
      setTempFilters((prev) => ({ ...prev, user_id: filter }));
    }
  }, [filter]);

  useEffect(() => {
    const getTradeList = async () => {
      setLoading(true);
      try {
        const tradesList = await getTradesRequest(page, limit, filters);
        setTradesData(tradesList.data);
        setTotalCounts(tradesList.totalCount);
      } catch {
        toast.error('Failed to get trade data.', {
          position: 'top-right',
          autoClose: 1500
        });
      } finally {
        setLoading(false);
      }
      setGotoPage(page + 1 + '');
    };

    getTradeList();
  }, [page, limit, filters]);

  const classes = useStyles();

  const handlePageChange = (event: any, newPage: number): void => {
    setPage(newPage);
  };

  const handleLimitChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setPage(0);
    setLimit(parseInt(event.target.value));
  };

  const openEtherscanTransaction = (
    addressType: string,
    transactionHash: string,
    chainId: ChainId
  ) => {
    const chainConfig = getChainConfig(chainId);
    let url = `${chainConfig.explorerUrl}/tx/${transactionHash}`;
    if (addressType === 'address') {
      url = `${chainConfig.explorerUrl}/address/${transactionHash}`;
    }
    window.open(url, '_blank');
  };

  const handleFilterChange = (field: keyof Filters, value: string) => {
    setTempFilters(prev => ({ ...prev, [field]: value }));
  };
  const handleKeyDown = (e: any) => {
    if (e.key === 'Enter') {
      applyFilters();
    }
  };

  const applyFilters = () => {

    const trimmed: Filters = {};
    Object.entries(tempFilters).forEach(([k, v]) => {
      if (typeof v === 'string') {
        const val = v.trim();
        if (val !== '') (trimmed as any)[k] = val;
      }
    });

    setFilters(trimmed);
    setPage(0);
  };

  const resetFilters = () => {
    setTempFilters({});
    setFilters({});
    setPage(0);
  };

  return (
    <Card>
      <CardHeader
        action={
          <Box style={{ display: 'flex', gap: '10px' }}>
            <Button 
            variant="contained" 
            color="primary" 
            onClick={applyFilters}
            >
              Apply Filters
            </Button>
            <Button 
           variant="outlined" 
           onClick={resetFilters}
            >
              Reset
            </Button>
          </Box>
        }
        title="Recent Orders"
      />
      <Divider />
      <TableContainer>
        <LoadingOverlay
          active={loading}
          spinner
          styles={{
            wrapper: (base) => ({
              ...base,
              width: 'fit-content'
            })
          }}
        >
          <Table sx={{ overflowX: 'auto', width: 'max-content' }}>
            <TableHead style={{ height: '80px' }}>
              <TableRow>
              <TableCell className={classes.tableHeadCell}>No</TableCell>
                <TableCell className={classes.tableHeadCell}>
                  <TextField
                    className={classes.filterInput}
                    placeholder="User Id"
                    value={tempFilters.user_id || ''}
                    onChange={(e) => handleFilterChange('user_id', e.target.value)}
                    onKeyDown={handleKeyDown}
                    size="small"
                  />
                </TableCell>
                <TableCell className={classes.tableHeadCell}>
                  <TextField
                    className={classes.filterInput}
                    placeholder="Username"
                    value={tempFilters.username || ''}
                    onChange={(e) => handleFilterChange('username', e.target.value)}
                    onKeyDown={handleKeyDown}
                    size="small"
                  />
                </TableCell>
                <TableCell className={classes.tableHeadCell}>
                  <TextField
                    className={classes.filterInput}
                    placeholder="Full Name"
                    value={tempFilters.full_name || ''}
                    onChange={(e) => handleFilterChange('full_name', e.target.value)}
                    onKeyDown={handleKeyDown}
                    size="small"
                  />
                </TableCell>
                <TableCell className={classes.tableHeadCell}>
                  <TextField
                    className={classes.filterInput}
                    placeholder="Referred By"
                    value={tempFilters.referred_by || ''}
                    onChange={(e) => handleFilterChange('referred_by', e.target.value)}
                    onKeyDown={handleKeyDown}
                    size="small"
                  />
                </TableCell>
                <TableCell className={classes.tableHeadCell}>Created At</TableCell>
                <TableCell className={classes.tableHeadCell}>
                  <TextField
                    className={classes.filterInput}
                    placeholder="Chain Name"
                    value={tempFilters.chain_name || ''}
                    onChange={(e) => handleFilterChange('chain_name', e.target.value)}
                    onKeyDown={handleKeyDown}
                    size="small"
                  />
                </TableCell>
                <TableCell className={classes.tableHeadCell}>
                  <TextField
                    className={classes.filterInput}
                    placeholder="Wallet Address"
                    value={tempFilters.wallet_address || ''}
                    onChange={(e) => handleFilterChange('wallet_address', e.target.value)}
                    onKeyDown={handleKeyDown}
                    size="small"
                  />
                </TableCell>
                <TableCell className={classes.tableHeadCell}>Tx Hash</TableCell>
                <TableCell className={classes.tableHeadCell}>
                  <TextField
                    className={classes.filterInput}
                    placeholder="Token Address"
                    value={tempFilters.token_address || ''}
                    onChange={(e) => handleFilterChange('token_address', e.target.value)}
                    onKeyDown={handleKeyDown}
                    size="small"
                  />
                </TableCell>
                <TableCell className={classes.tableHeadCell}>Native Amount</TableCell>
                <TableCell className={classes.tableHeadCell}>Token Amount</TableCell>
                <TableCell className={classes.tableHeadCell}>Type</TableCell>
                <TableCell className={classes.tableHeadCell}>
                  <TextField
                    className={classes.filterInput}
                    placeholder="Order Type"
                    value={tempFilters.order_type || ''}
                    onChange={(e) => handleFilterChange('order_type', e.target.value)}
                    onKeyDown={handleKeyDown}
                    size="small"
                  />
                </TableCell>
                <TableCell className={classes.tableHeadCell}>
                  <TextField
                    className={classes.filterInput}
                    placeholder="Order Id"
                    value={tempFilters.order_id || ''}
                    onChange={(e) => handleFilterChange('order_id', e.target.value)}
                    onKeyDown={handleKeyDown}
                    size="small"
                  />
                </TableCell>
                <TableCell className={classes.tableHeadCell}>Gas Cost</TableCell>
                <TableCell className={classes.tableHeadCell}>Wallet Id</TableCell>
                <TableCell className={classes.tableHeadCell}>Fee Amount</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {tradesData.map((trade, index) => (
                <TableRow hover key={trade.id}>
                  <TableCell className={classes.tableBodyCell}>{page * limit + index + 1}</TableCell>
                  <TableCell className={classes.tableBodyCell}>{trade.user_id}</TableCell>
                  <TableCell className={classes.tableBodyCell}>{trade.username}</TableCell>
                  <TableCell className={classes.tableBodyCell}>{trade.full_name}</TableCell>
                  <TableCell className={classes.tableBodyCell}>
                    {trade.referred_by && String(trade.referred_by) !== '0' ? String(trade.referred_by) : '-'}
                  </TableCell>
                  <TableCell className={classes.tableBodyCell}>
                    {findDiffBetweenDates(new Date(trade.created_at), new Date())}
                  </TableCell>
                  <TableCell className={classes.tableBodyCell} align='center'>{getChainConfig(trade.chain_id).name}</TableCell>
                  <TableCell
                    className={classes.hoverStyle}
                    onClick={() => openEtherscanTransaction('address', trade.wallet_address, trade.chain_id)}
                  >
                    {getOmittedAddress(trade.wallet_address)}
                  </TableCell>
                  <TableCell
                    className={classes.hoverStyle}
                    onClick={() => openEtherscanTransaction('tx_hash', trade.tx_hash, trade.chain_id)}
                  >
                    {trade.tx_hash.substring(0, 18)}...
                  </TableCell>
                  <TableCell
                    className={classes.hoverStyle}
                    onClick={() => openEtherscanTransaction('address', trade.token_address, trade.chain_id)}
                  >
                    {getOmittedAddress(trade.token_address)}
                  </TableCell>
                  <TableCell className={classes.tableBodyCell}>
                    {formatNativeAmount(Math.abs(+trade.native_amount), trade.chain_id)} {getChainConfig(trade.chain_id).symbol}
                  </TableCell>
                  <TableCell className={classes.tableBodyCell} align='center'>{trade.token_amount}</TableCell>
                  <TableCell className={classes.tableBodyCell}>{trade.type}</TableCell>
                  <TableCell className={classes.tableBodyCell} align='center'>{trade.order_type}</TableCell>
                  <TableCell className={classes.tableBodyCell} align='center'>{trade.order_id}</TableCell>
                  <TableCell className={classes.tableBodyCell}>
                    {formatNativeAmount(Math.abs(+trade.gas_cost), trade.chain_id)} {getChainConfig(trade.chain_id).symbol}
                  </TableCell>
                  <TableCell className={classes.tableBodyCell} align='center'>{trade.wallet_id}</TableCell>
                  <TableCell className={classes.tableBodyCell}>
                    {formatNativeAmount(Math.abs(+trade.fee_amount), trade.chain_id)} {getChainConfig(trade.chain_id).symbol}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </LoadingOverlay>
      </TableContainer>
      <Box
         p={2}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end'
        }}
      >
        <TablePagination
          component="div"
          count={totalCounts}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleLimitChange}
          page={page}
          rowsPerPage={limit}
          rowsPerPageOptions={[5, 10, 25, 30]}
        />
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <TextField
            value={gotoPage}
            onChange={(e) => setGotoPage(e.target.value)}
          />
          <Button
            sx={{ marginLeft: 1 }}
            disabled={
              !gotoPage ||
              +gotoPage === 0 ||
              +gotoPage > Math.ceil(totalCounts / limit) ||
              +gotoPage === page + 1
            }
            onClick={() => setPage(+gotoPage - 1)}
          >
            <Typography>Go to page</Typography>
          </Button>
        </Box>
      </Box>
    </Card>
  );
};

export default TradesManagementTable;