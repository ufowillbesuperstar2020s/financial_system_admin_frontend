import GroupEditPage from './GroupEditPage';
import { GroupEditProvider } from './GroupEditProvider';

export const GroupEdit = () => (
  <GroupEditProvider>
    <GroupEditPage />
  </GroupEditProvider>
);

export default GroupEdit;
