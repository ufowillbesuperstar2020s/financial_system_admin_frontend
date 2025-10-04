import { useState, useContext } from 'react'; // Added useState for dropdown toggle
import { useDispatch } from 'react-redux';
import { NavLink as RouterLink, useNavigate } from 'react-router-dom';

import {
  AccountBalance,
  Dashboard,
  LockOpen,
  TableChart
} from '@mui/icons-material';
import BarChartIcon from '@mui/icons-material/BarChart';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';
import AdfScanner from '@mui/icons-material/AdfScanner';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import { Button, List, ListItem, Collapse } from '@mui/material';
import { googleLogout } from '@react-oauth/google';

import { SidebarContext } from 'src/contexts/SidebarContext';
import { initialAuthState, setToken } from 'src/store/authSlice';
import { setLoginStatus } from 'src/store/userSlice';
import { MenuWrapper, SubMenuWrapper } from '../StyledWrapper';

function SidebarMenu() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { closeSidebar } = useContext(SidebarContext);

  const [openAnalytics, setOpenAnalytics] = useState(false);

  return (
    <>
      <MenuWrapper>
        <List component="div">
          <SubMenuWrapper>
            <List component="div">
              <ListItem component="div">
                <Button
                  disableRipple
                  component={RouterLink}
                  onClick={closeSidebar}
                  to="/management/dashboard"
                  startIcon={<Dashboard />}
                >
                  Dashboard
                </Button>
              </ListItem>
            </List>

            <List component="div">
              <ListItem component="div">
                <Button
                  onClick={() => setOpenAnalytics(!openAnalytics)}
                  startIcon={<BarChartIcon />}
                  fullWidth
                >
                  Analytics
                </Button>
              </ListItem>
              <Collapse in={openAnalytics} timeout="auto" unmountOnExit>
                <List component="div">
                  <ListItem component="div">
                    <Button
                      disableRipple
                      component={RouterLink}
                      onClick={closeSidebar}
                      to="/management/volume"
                    >
                      Bot Usage
                    </Button>
                  </ListItem>
                  <ListItem component="div">
                    <Button
                      disableRipple
                      component={RouterLink}
                      onClick={closeSidebar}
                      to="/management/dominance"
                    >
                      Dominance
                    </Button>
                  </ListItem>
                  <ListItem component="div">
                    <Button
                      disableRipple
                      component={RouterLink}
                      onClick={closeSidebar}
                      to="/management/userschart"
                    >
                      New Users
                    </Button>
                  </ListItem>
                  <ListItem component="div">
                    <Button
                      disableRipple
                      component={RouterLink}
                      onClick={closeSidebar}
                      to="/management/user_referral"
                    >
                      User Referral
                    </Button>
                  </ListItem>
                  <ListItem component="div">
                    <Button
                      disableRipple
                      component={RouterLink}
                      onClick={closeSidebar}
                      to="/management/turnover"
                    >
                      TurnOver Users
                    </Button>
                  </ListItem>
                  <ListItem component="div">
                    <Button
                      disableRipple
                      component={RouterLink}
                      onClick={closeSidebar}
                      to="/management/onchainswap"
                    >
                      OnChain Swaps
                    </Button>
                  </ListItem>
                </List>
              </Collapse>
            </List>

            {/* Other Menu Items */}
            <List component="div">
              <ListItem component="div">
                <Button
                  disableRipple
                  component={RouterLink}
                  onClick={closeSidebar}
                  to="/management/users"
                  startIcon={<PersonOutlineIcon />}
                >
                  Users
                </Button>
              </ListItem>
            </List>
            <List component="div">
              <ListItem component="div">
                <Button
                  disableRipple
                  component={RouterLink}
                  onClick={closeSidebar}
                  to="/management/claim"
                  startIcon={<EmojiEventsIcon />}
                >
                  Looter Holder
                </Button>
              </ListItem>
            </List>
            <List component="div">
              <ListItem component="div">
                <Button
                  disableRipple
                  component={RouterLink}
                  onClick={closeSidebar}
                  to="/management/group"
                  startIcon={<TableChart />}
                >
                  Groups
                </Button>
              </ListItem>
            </List>
            <List component="div">
              <ListItem component="div">
                <Button
                  disableRipple
                  component={RouterLink}
                  onClick={closeSidebar}
                  to="/management/trades"
                  startIcon={<AccountBalance />}
                >
                  Trades
                </Button>
              </ListItem>
            </List>
            <List component="div">
              <ListItem component="div">
                <Button
                  disableRipple
                  component={RouterLink}
                  onClick={closeSidebar}
                  to="/management/impersonation"
                  startIcon={<PeopleOutlineIcon />}
                >
                  Impersonations
                </Button>
              </ListItem>
            </List>
            <List component="div">
              <ListItem component="div">
                <Button
                  disableRipple
                  component={RouterLink}
                  onClick={closeSidebar}
                  to="/management/points"
                  startIcon={<AdfScanner />}
                >
                  Abstract XP
                </Button>
              </ListItem>
            </List>
            <List component="div">
              <ListItem component="div">
                <Button
                  color="primary"
                  fullWidth
                  onClick={() => {
                    googleLogout();
                    dispatch(setLoginStatus(''));
                    dispatch(setToken(initialAuthState.token));
                    navigate(`/login`);
                  }}
                >
                  <LockOpen sx={{ mr: 1, ml: -1 }} />
                  Sign out
                </Button>
              </ListItem>
            </List>
          </SubMenuWrapper>
        </List>
      </MenuWrapper>
    </>
  );
}

export default SidebarMenu;
