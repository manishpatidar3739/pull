import React, { useContext, useEffect, useState } from 'react';
import { View, StatusBar } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuth } from '../contexts/Auth';
import { navigationRef } from '../../rootNavigation';
import { colors } from '../theme/colors';
import MyTabBar from './tabBar';

// Auth Screens
import WelcomeScreen from '../screens/authService/welcomeScreen';
import SignInScreen from '../screens/authService/signin';

// App Screens
import HomeScreen from '../screens/appService/home';
import ProfileScreen from '../screens/appService/profile';

const Tab: any = createBottomTabNavigator();
const AuthStack: any = createStackNavigator();
const AppStack: any = createStackNavigator();
const Stack: any = createStackNavigator();

// Tab Navigation
const TabStack = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarHideOnKeyboard: true,
        headerShown: false,
      }}
      tabBar={(props: any) => <MyTabBar {...props} />}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

// Auth Stack
const AuthStackScreen = () => {
  return (
    <AuthStack.Navigator 
      screenOptions={{ headerShown: false }}
      initialRouteName="SignIn"
    >
      <AuthStack.Screen component={SignInScreen} name="SignIn" />
      <AuthStack.Screen component={WelcomeScreen} name="WelcomeScreen" />
    </AuthStack.Navigator>
  );
};

// App Stack
const AppStackScreen = () => {
  return (
    <AppStack.Navigator screenOptions={{ headerShown: false }}>
      <AppStack.Screen component={TabStack} name="MainTabs" />
    </AppStack.Navigator>
  );
};

// Main Navigation Route
const Route = () => {
  const { authData, loading } = useAuth();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate splash screen delay
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, [authData]);

  return (
    <NavigationContainer ref={navigationRef}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />
      {loading || isLoading ? (
        <View
          style={{
            flex: 1,
            backgroundColor: colors.commonThemeColor,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Add your splash screen logo here */}
        </View>
      ) : (
        <Stack.Navigator screenOptions={{ headerShown: false, gestureEnabled: false }}>
          {authData ? (
            <Stack.Screen name="App" component={AppStackScreen} />
          ) : (
            <Stack.Screen name="Auth" component={AuthStackScreen} />
          )}
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
};

export default Route;

