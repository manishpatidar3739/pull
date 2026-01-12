import React, { useContext, useEffect, useState } from 'react';
import { View, StatusBar } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuth } from '../contexts/Auth';
import { navigationRef } from '../../rootNavigation.ts';
import { colors } from '../theme/colors';
import MyTabBar from './tabBar';

// Auth Screens
import WelcomeScreen from '../screens/authService/welcomeScreen';
import SignInScreen from '../screens/authService/signin';
import SignUpScreen from '../screens/authService/signup';
import OTPVerificationScreen from '../screens/authService/otpVerification';
import BasicInformationScreen from '../screens/authService/basicInformation';
import AlmostThereScreen from '../screens/authService/almostThere';
import ResetPasswordScreen from '../screens/authService/resetPassword';
import VerifyOTPScreen from '../screens/authService/verifyOTP';
import AuthChangePasswordScreen from '../screens/authService/changePassword';

// App Screens
import FeedScreen from '../screens/appService/feed';
import ExploreScreen from '../screens/appService/explore';
import NotificationsScreen from '../screens/appService/notifications';
import ProfileScreen from '../screens/appService/profile';
import MyStatsScreen from '../screens/appService/myStats';
import NotificationSettingsScreen from '../screens/appService/notificationSettings';
import ContactUsScreen from '../screens/appService/contactUs';
import HelpSupportScreen from '../screens/appService/helpSupport';
import ReportIssueScreen from '../screens/appService/reportIssue';
import SettingsScreen from '../screens/appService/settings';
import ChangePasswordScreen from '../screens/appService/changePassword';
import ChangeEmailScreen from '../screens/appService/changeEmail';
import VerifyEmailScreen from '../screens/appService/verifyEmail';
import FavoritesScreen from '../screens/appService/favorites';
import PullOfTheDayScreen from '../screens/appService/pullOfTheDay';
import EditProfileScreen from '../screens/appService/editProfile';
import OtherUserProfileScreen from '../screens/appService/otherUserProfile/index.tsx';
import FollowersScreen from '../screens/appService/followers';
import ExploreDetailScreen from '../screens/appService/exploreDetail';
import FindFriendsScreen from '../screens/appService/findFriends';
import CreatePullScreen from '../screens/appService/createPull';
import BlockedUsersListingScreen from '../screens/appService/blockedUsers';
import PullResultDetailScreen from '../screens/appService/pullResultDetail';
import NewGroupScreen from '../screens/appService/newGroup';
import CreateGroupDetailsScreen from '../screens/appService/createGroupDetails';
import ChatScreen from '../screens/appService/chat';
import GroupInfoScreen from '../screens/appService/groupInfo';

const Tab: any = createBottomTabNavigator();
const AuthStack: any = createStackNavigator();
const AppStack: any = createStackNavigator();
const Stack: any = createStackNavigator();

// Dummy component for the center button
const CreateScreen = () => null;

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
      <Tab.Screen name="Feed" component={FeedScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Create" component={CreateScreen} />
      <Tab.Screen name="Notifications" component={NotificationsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

// Auth Stack
const AuthStackScreen = () => {
  return (
    <AuthStack.Navigator
      screenOptions={{ headerShown: false }}
    // initialRouteName="SignIn"
    >
      <AuthStack.Screen component={SignInScreen} name="SignIn" />
      <AuthStack.Screen component={SignUpScreen} name="SignUp" />
      <AuthStack.Screen component={ResetPasswordScreen} name="ResetPassword" />
      <AuthStack.Screen component={VerifyOTPScreen} name="VerifyOTP" />
      <AuthStack.Screen component={BasicInformationScreen} name="BasicInformation" />
      <AuthStack.Screen component={AuthChangePasswordScreen} name="ChangePassword" />
      <AuthStack.Screen component={OTPVerificationScreen} name="OTPVerification" />
      <AuthStack.Screen component={AlmostThereScreen} name="AlmostThere" />
      <AuthStack.Screen component={WelcomeScreen} name="WelcomeScreen" />
    </AuthStack.Navigator>
  );
};

// App Stack
const AppStackScreen = () => {
  return (
    <AppStack.Navigator screenOptions={{ headerShown: false }}>
      <AppStack.Screen component={TabStack} name="MainTabs" />
      <AppStack.Screen component={MyStatsScreen} name="MyStats" />
      <AppStack.Screen component={NotificationSettingsScreen} name="NotificationSettings" />
      <AppStack.Screen component={ContactUsScreen} name="ContactUs" />
      <AppStack.Screen component={HelpSupportScreen} name="HelpSupport" />
      <AppStack.Screen component={ReportIssueScreen} name="ReportIssue" />
      <AppStack.Screen component={SettingsScreen} name="Settings" />
      <AppStack.Screen component={ChangePasswordScreen} name="ChangePasswordApp" />
      <AppStack.Screen component={ChangeEmailScreen} name="ChangeEmail" />
      <AppStack.Screen component={VerifyEmailScreen} name="VerifyEmail" />
      <AppStack.Screen component={FavoritesScreen} name="Favorites" />
      <AppStack.Screen component={OtherUserProfileScreen} name="OtherUserPofile" />
      <AppStack.Screen component={PullOfTheDayScreen} name="PullOfTheDay" />
      <AppStack.Screen component={EditProfileScreen} name="EditProfile" />
      <AppStack.Screen component={FollowersScreen} name="Followers" />
      <AppStack.Screen component={ExploreDetailScreen} name="ExploreDetail" />
      <AppStack.Screen component={FindFriendsScreen} name="FindFriends" />
      <AppStack.Screen component={CreatePullScreen} name="CreatePull" />
      <AppStack.Screen component={BlockedUsersListingScreen} name="BlockedUsers" />
      <AppStack.Screen component={PullResultDetailScreen} name="PullResultDetail" />
      <AppStack.Screen component={NewGroupScreen} name="NewGroup" />
      <AppStack.Screen component={CreateGroupDetailsScreen} name="CreateGroupDetails" />
      <AppStack.Screen component={ChatScreen} name="Chat" />
      <AppStack.Screen component={GroupInfoScreen} name="GroupInfo" />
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

  const MyTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: '#000000', // Set background to black (or darkBlueBg)
    },
  };

  return (
    <NavigationContainer ref={navigationRef} theme={MyTheme}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />
      {loading || isLoading ? (
        <View
          style={{
            flex: 1,
            backgroundColor: '#000000', // Force black background during loading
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
      )
      }
    </NavigationContainer >
  );
};

export default Route;
