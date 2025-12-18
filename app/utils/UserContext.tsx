import React, { useState } from 'react';

export const UserContext = React.createContext<any>({
  userData: null,
  setUserData: () => { },
  isLoading: false,
  setIsLoading: () => { },
});

export const UserProvider = (props: any) => {
  const [userData, setUserData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const configData = React.useMemo(() => ({
    userData,
    setUserData,
    isLoading,
    setIsLoading,
  }), [userData, isLoading]);

  return <UserContext.Provider value={configData}>{props.children}</UserContext.Provider>;
};

