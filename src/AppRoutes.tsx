import { Navigate, Route, Routes } from 'react-router';
import Login from './pages/Login';
import ProtectedRoute from './ProtectedRoute';
import Layout from './layouts';
import Dashboard from './pages/Dashboard';
import UserManagement from './pages/UserManagement';
import UserProfile from './pages/UserProfile';
import TradeManagement from './pages/TradeManagement';
import { useSelector } from 'react-redux';
import { RootState } from './store';
import GroupView from './pages/GroupManagement/GroupView';
import GroupEdit from './pages/GroupManagement/GroupEdit';
import GroupAdd from './pages/GroupManagement/GroupAdd';
import Impersonation from './pages/Impersonation';
import Volume from './pages/Volume';
import Dominance from './pages/Dominance';
import ImpersonationAdd from './pages/Impersonation/ImpersonationAdd';
import UsersChart from './pages/UsersChart';
import AbstractXp from './pages/AbstractXP';
import TurnoverUser from './pages/TurnoverUser';
import UserReferral from './pages/UserReferral';
import OnChainSwap from './pages/OnChainSwap';
import ClaimBoard from './pages/LooterHolder';
const AppRoutes = () => {
  const { logged } = useSelector((state: RootState) => state.user);
  return (
    <Routes>
      <Route
        index
        element={
          <Navigate to={logged ? '/management/dashboard' : '/login'} replace />
        }
      />
      <Route path="login" element={<Login />} />
      <Route element={<ProtectedRoute />}>
        <Route path="management" element={<Layout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="volume" element={<Volume />} />
          <Route path="Dominance" element={<Dominance />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="claim" element={<ClaimBoard />} />
          <Route path="users/:userID" element={<UserProfile />} />
          <Route path="trades" element={<TradeManagement />} />
          <Route path="group" element={<GroupView />} />
          <Route path="group/add" element={<GroupAdd />} />
          <Route path="group/:id" element={<GroupEdit />} />
          <Route path="impersonation" element={<Impersonation />} />
          <Route path="impersonation/add" element={<ImpersonationAdd />} />
          <Route path="userschart" element={<UsersChart />} />
          <Route path="turnover" element={<TurnoverUser />} />
          <Route path="user_referral" element={<UserReferral />} />
          <Route path="onchainSwap" element={<OnChainSwap />} />
          <Route path="points" element={<AbstractXp />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default AppRoutes;
