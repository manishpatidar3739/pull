import React from 'react';
import { Platform, StatusBar, LogBox } from 'react-native';
import Navigation from './app/navigation/navigation';
import { AuthProvider } from './app/contexts/Auth';
import { UserProvider } from './app/utils/UserContext';
import FlashMessage from 'react-native-flash-message';

const App = () => {
  LogBox.ignoreLogs(['Warning: ...']); // Ignore log notification by message
  LogBox.ignoreAllLogs(); // Ignore all log notifications

  return (
    <>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />
      <UserProvider>
        <AuthProvider>
          <Navigation />
          <FlashMessage />
        </AuthProvider>
      </UserProvider>
    </>
  );
};

export default App;
