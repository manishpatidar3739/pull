import React, { useState } from 'react';

let data: any[] = [];
export const UserContext = React.createContext(data);

export const UserProvider = (props: any) => {
  const [userData, setUserData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const configData: any = {
    userData,
    setUserData,
    isLoading,
    setIsLoading,
  };

  return <UserContext.Provider value={configData}>{props.children}</UserContext.Provider>;
};

