import React, {
  createContext,
  useContext,
  ReactNode,
  SetStateAction,
  Dispatch
} from 'react';

interface GroupContextType {
  activeMenu: boolean;
  setActiveMenu: Dispatch<SetStateAction<boolean>>;
}

export const GroupContext = createContext<GroupContextType>({
  activeMenu: true,
  setActiveMenu: () => {}
});

type ContextProviderProps = {
  children?: ReactNode;
};

export const GroupProvider = ({ children }: ContextProviderProps) => {
  return (
    <GroupContext.Provider
      value={{ activeMenu: true, setActiveMenu: () => {} }}
    >
      {children}
    </GroupContext.Provider>
  );
};

export const useStateContext = () => useContext(GroupContext);
