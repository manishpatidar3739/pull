import React, { useState } from 'react';

export const UserContext = React.createContext<any>({
  userData: null,
  setUserData: () => { },
  isLoading: false,
  setIsLoading: () => { },
  unreadCount: 0,
  setUnreadCount: () => { },
});

export const UserProvider = (props: any) => {
  const [userData, setUserData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const configData = React.useMemo(() => ({
    userData,
    setUserData,
    isLoading,
    setIsLoading,
    unreadCount,
    setUnreadCount,
  }), [userData, isLoading, unreadCount]);

  return <UserContext.Provider value={configData}>{props.children}</UserContext.Provider>;
};

