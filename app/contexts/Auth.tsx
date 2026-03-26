import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthData, authService } from './authService';
import { UserContext } from '../utils/UserContext';
import { setGlobalSignOutFunction } from '../utils/useAuthSignOut';
import { apiCall } from '../utils/httpClient';
import API_ENDPOINTS from '../utils/apiEndPoints';
import { getStoredFcmToken } from '../utils/fcmHelper';

type AuthContextData = {
  authData?: AuthData;
  loading: boolean;
  signIn(token: string): Promise<void>;
  signOut(): void;
};

// Create the Auth Context with the data type specified
const AuthContext = createContext<AuthContextData>({} as AuthContextData);

const AuthProvider = ({ children }: any) => {
  const [authData, setAuthData] = useState<AuthData>();
  const [loading, setLoading] = useState(true);
  const { setUserData }: any = useContext(UserContext);

  useEffect(() => {
    // Load authentication data from AsyncStorage on app start
    loadStorageData();
  }, []);

  async function loadStorageData(): Promise<void> {
    try {
      const authDataSerialized = await AsyncStorage.getItem('@AuthData');
      if (authDataSerialized) {
        const _authData: AuthData = JSON.parse(authDataSerialized);
        setAuthData(_authData);
      }

      // Load global user data
      const userDataSerialized = await AsyncStorage.getItem('userData');
      if (userDataSerialized) {
        setUserData(JSON.parse(userDataSerialized));
      }
    } catch (error) {
      console.log('Error loading auth data:', error);
    } finally {
      setLoading(false);
    }
  }

  const signIn = async (token: string) => {
    const _authData = await authService.signIn(token);
    setAuthData(_authData);
    AsyncStorage.setItem('@AuthData', JSON.stringify(_authData));
  };

  const signOut = async () => {
    try {
      const fcmToken = await getStoredFcmToken();
      
      let accessToken = await AsyncStorage.getItem('userToken');
      // Some parts of the codebase store token as JSON stringified with quotes
      if (accessToken && accessToken.startsWith('"') && accessToken.endsWith('"')) {
        accessToken = JSON.parse(accessToken);
      }
      
      // Fallback to reading from userData if userToken is not available
      if (!accessToken) {
        const userDataStr = await AsyncStorage.getItem('userData');
        if (userDataStr) {
          try {
            const userData = JSON.parse(userDataStr);
            accessToken = userData?.data?.tokens?.access || null;
          } catch (e) {}
        }
      }

      const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : {};

      if (fcmToken) {
        await apiCall('POST', API_ENDPOINTS.USER_LOGOUT, { registration_id: fcmToken }, headers);
      }
    } catch (error) {
      console.log('Error during API logout:', error);
    }
    setAuthData(undefined);
    await AsyncStorage.removeItem('@AuthData');
    setUserData(null);
    await AsyncStorage.removeItem('userData');
    await AsyncStorage.removeItem('userToken');
  };

  // Register signOut function globally for use in token expiry handler
  useEffect(() => {
    setGlobalSignOutFunction(signOut);
  }, []);

  return (
    // @ts-ignore
    <AuthContext.Provider value={{ authData, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook to facilitate access to the AuthContext
function useAuth(): AuthContextData {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}

export { AuthContext, AuthProvider, useAuth };

