import React, { useContext, useEffect, useState } from 'react';
import { View, StatusBar, AppState, Platform } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import NetInfo from '@react-native-community/netinfo';
import messaging from '@react-native-firebase/messaging';
import PushNotification from 'react-native-push-notification';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { request, PERMISSIONS, requestNotifications } from 'react-native-permissions';
import { useAuth } from '../contexts/Auth';
import { navigationRef, navigate } from '../../rootNavigation';
import { colors } from '../theme/colors';
import MyTabBar from './tabBar';
import { apiCall } from '../utils/httpClient';
import apiEndPoints from '../utils/apiEndPoints';
import { UserContext } from '../utils/UserContext';
import { getAnonymizedContent } from '../utils/notificationAnonymizer';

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
import RateAppScreen from '../screens/appService/rateApp';
import SettingsScreen from '../screens/appService/settings';
import TermsAndConditionsScreen from '../screens/appService/settings/TermsAndConditionsScreen';
import AboutPullScreen from '../screens/appService/aboutPull';
import ChangePasswordScreen from '../screens/appService/changePassword';
import ChangeEmailScreen from '../screens/appService/changeEmail';
import VerifyEmailScreen from '../screens/appService/verifyEmail';
import FavoritesScreen from '../screens/appService/favorites';
import PullOfTheDayScreen from '../screens/appService/pullOfTheDay';
import EditProfileScreen from '../screens/appService/editProfile';
import OtherUserProfileScreen from '../screens/appService/otherUserProfile';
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
import PollDetailScreen from '../screens/appService/pollDetail';
import ReelsFeedScreen from '../screens/appService/reelsFeed';
import CommunityHomeScreen from '../screens/appService/communityHome';
import ManageGroupsScreen from '../screens/appService/manageGroups';
import EditCommunitySettingsScreen from '../screens/appService/editCommunitySettings';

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
      <AppStack.Screen component={RateAppScreen} name="RateApp" />
      <AppStack.Screen component={SettingsScreen} name="Settings" />
      <AppStack.Screen component={ChangePasswordScreen} name="ChangePasswordApp" />
      <AppStack.Screen component={ChangeEmailScreen} name="ChangeEmail" />
      <AppStack.Screen component={VerifyEmailScreen} name="VerifyEmail" />
      <AppStack.Screen component={FavoritesScreen} name="Favorites" />
      <AppStack.Screen component={OtherUserProfileScreen} name="OtherUserProfile" />
      <AppStack.Screen component={PullOfTheDayScreen} name="PullOfTheDay" />
      <AppStack.Screen component={EditProfileScreen} name="EditProfile" />
      <AppStack.Screen component={FollowersScreen} name="Followers" />
      <AppStack.Screen component={ExploreDetailScreen} name="ExploreDetail" />
      <AppStack.Screen component={FindFriendsScreen} name="FindFriends" />
      <AppStack.Screen component={CreatePullScreen} name="CreatePull" />
      <AppStack.Screen component={BlockedUsersListingScreen} name="BlockedUsers" />
      <AppStack.Screen component={TermsAndConditionsScreen} name="TermsCondition" />
      <AppStack.Screen component={AboutPullScreen} name="AboutPull" />
      <AppStack.Screen component={PullResultDetailScreen} name="PullResultDetail" />
      <AppStack.Screen component={PollDetailScreen} name="PollDetail" />
      <AppStack.Screen component={NewGroupScreen} name="NewGroup" />
      <AppStack.Screen component={CreateGroupDetailsScreen} name="CreateGroupDetails" />
      <AppStack.Screen component={ChatScreen} name="Chat" />
      <AppStack.Screen component={GroupInfoScreen} name="GroupInfo" />
      <AppStack.Screen component={ReelsFeedScreen} name="ReelsFeed" />
      <AppStack.Screen component={CommunityHomeScreen} name="CommunityHome" />
      <AppStack.Screen component={ManageGroupsScreen} name="ManageGroups" />
      <AppStack.Screen component={EditCommunitySettingsScreen} name="EditCommunitySettings" />
    </AppStack.Navigator>
  );
};

// Main Navigation Route
const Route = () => {
  const { authData, loading } = useAuth();
  const { userData, fetchUnreadCount }: any = useContext(UserContext);
  const [isLoading, setIsLoading] = useState(true);
  const [isConnected, toggleConnection] = useState<boolean | null>(true);
  const [isInternetReachable, toggleIsInternetReachable] = useState<boolean | null>(true);
  const [appState, setAppState] = useState(AppState.currentState);

  // handle internet is on or not
  useEffect(() => {
    const subscription = AppState.addEventListener('change', _handleAppStateChange);
    // Subscribe
    const noConnectionInfo = NetInfo.addEventListener((state: any) => {
      setTimeout(() => {
        toggleConnection(state.isConnected);
        if (state.isInternetReachable != null) {
          toggleIsInternetReachable(state.isInternetReachable);
        }
      }, 1000);
    });
    return () => {
      noConnectionInfo();
      subscription.remove();
    };
  }, []);

  const isNetworkAvailable = async () => {
    const response: any = await NetInfo.fetch();
    toggleConnection(response.isConnected);
    if (response.isInternetReachable != null) {
      toggleIsInternetReachable(response.isInternetReachable);
    }
  };

  const _handleAppStateChange = async (nextAppState: any) => {
    if (appState.match(/inactive|background/) && nextAppState === 'active') {
      fetchUnreadCount();
    }
    isNetworkAvailable();
    setAppState(nextAppState);
  };

  useEffect(() => {
    checkApplicationPermission()
  }, [])

  async function checkApplicationPermission() {
    let authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;
    if (authStatus == -1) {
      authStatus = await messaging().requestPermission({
        provisional: true,
      });
    }
    if (enabled || authStatus) {
      getFcmToken()
    }

    try {
      if (Platform.OS === 'android') {
        await requestNotifications();
      }
    }
    catch (error) {
      console.log("error:", error)
    }
  };

  async function getFcmToken() {
    try {
      await messaging().registerDeviceForRemoteMessages();
      const fcmToken = await messaging().getToken();
      console.log("Your fcmToken is:", fcmToken);
      if (fcmToken) {
        await AsyncStorage.setItem('DeviceToken', JSON.stringify(fcmToken));

      } else {
        console.log("Failed", "No token received");
      }
    } catch (error) {
      console.log("getFcmToken ~ error:", error)
    }
  };

  const handleNotificationNavigation = (remoteMessage: any) => {
    console.log("DEBUG: handleNotificationNavigation received:", JSON.stringify(remoteMessage));
    if (!remoteMessage || !authData) {
      console.log("Navigation skipped: No remoteMessage or not authenticated");
      return;
    }

    // Process data from either FCM or local notification
    const data = remoteMessage.data || remoteMessage;
    if (!data) {
      console.log("Navigation skipped: No data found");
      return;
    }

    console.log("DEBUG: Extracted data:", JSON.stringify(data));

    const type = data.type;
    const tag = data.tag;
    const actorId = data.actor_id || data.actor || data.userId;
    const pollId = data.poll_id || data.related_object_id || data.pollId || data.pullId || data.pull_id;
    const currentUserId = userData?.data?.user?.id;
    const titleText = data.title || remoteMessage.notification?.title || '';
    const messageText = data.message || data.body || remoteMessage.notification?.body || '';

    const isComment = type === 'comment';
    const isOnMyContent =
      messageText.toLowerCase().includes('your pull') ||
      titleText.toLowerCase().includes('your pull') ||
      messageText.toLowerCase().includes('your comment');

    console.log(`DEBUG: Fields - type: ${type}, tag: ${tag}, actorId: ${actorId}, pollId: ${pollId}, currentUserId: ${currentUserId}, isOnMyContent: ${isOnMyContent}`);

    if (type === 'friend_request' || tag === 'friend_request') {
      if (actorId) {
        if (String(actorId) === String(currentUserId)) {
          navigate('MainTabs', { screen: 'Profile' });
        } else {
          navigate('OtherUserProfile', { userId: actorId });
        }
      }
    } else if (pollId) {
      if (isOnMyContent) {
        console.log(`DEBUG: Navigating to Profile with pollId: ${pollId}`);
        navigate('MainTabs', {
          screen: 'Profile',
          params: { pollId: String(pollId), openComments: isComment }
        });
      } else {
        console.log(`DEBUG: Navigating to OtherUserProfile with pollId: ${pollId}`);
        navigate('OtherUserProfile', {
          userId: actorId,
          pollId: String(pollId),
          openComments: isComment
        });
      }
    } else if (data.name === 'Rate the App') {
      navigate('RateApp');
    } else if (data.name === 'Blocked Users') {
      navigate('BlockedUsers');
    } else if (type === 'follow' || type === 'friend_follow') {
      if (actorId) {
        if (String(actorId) === String(currentUserId)) {
          navigate('MainTabs', { screen: 'Profile' });
        } else {
          navigate('OtherUserProfile', { userId: actorId });
        }
      }
    } else {
      console.log(`DEBUG: Navigation fallback to Notifications for type: ${type}`);
      navigate('MainTabs', { screen: 'Notifications' });
    }
  };

  useEffect(() => {
    // Handle notification when app is opened from background
    messaging().onNotificationOpenedApp((remoteMessage: any) => {
      console.log("-remoteMessage 111-", remoteMessage)
      handleNotificationNavigation(remoteMessage);
    });

    // Check whether an initial notification is available (app opened from quit state)
    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        console.log("-remoteMessage 222-", remoteMessage)
        if (remoteMessage) {
          handleDisplayNotification(remoteMessage);
          console.log(
            'Notification caused app to open from quit state:',
            remoteMessage.notification,
          );
          handleNotificationNavigation(remoteMessage);
        }
      });

    // Foreground messages
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      console.log("Foreground message:", remoteMessage);
      handleDisplayNotification(remoteMessage)
    });

    return unsubscribe;
  }, [authData]);

  useEffect(() => {
    if (Platform.OS === 'android') {
      PushNotification.createChannel(
        {
          channelId: "channel-id", // (required)
          channelName: "My channel", // (required)
          channelDescription: "A channel to categorise your notifications", // (optional) default: undefined.
          playSound: false, // (optional) default: true
          soundName: "default", // (optional) See `soundName` parameter of `localNotification` function
          importance: 4, // (optional) default: 4. Int value of the Android notification importance
          vibrate: true, // (optional) default: true. Creates the default vibration patten if true.
        },
        (created: any) => console.log(`createChannel returned '${created}'`) // (optional) callback returns whether the channel was created, false means it already existed.
      );
    }

    PushNotification.configure({
      // (optional) Called when Token is generated (iOS and Android)
      onRegister: function (token: any) {
        console.log("TOKEN:", token);
      },

      // (required) Called when a remote is received or opened, or local notification is opened
      onNotification: function (notification: any) {
        console.log("=notification=", notification)
        console.log("=notification.userInteraction=", notification.userInteraction)

        // Refresh unread badges (notifications + messages) whenever any notification is received
        if (typeof fetchUnreadCount === 'function') {
          fetchUnreadCount();
        }

        if (!notification.userInteraction) {
          // This means the notification was received without being tapped by the user
          // Implement your custom logic for received notifications here
          handleDisplayNotification(notification)
        } else {
          // User tapped on the notification
          handleNotificationNavigation(notification);
        }
      },

      // (optional) Called when Registered Action is pressed and invokeApp is false, if true onNotification will be called (Android)
      onAction: function (notification: any) {
        console.log("acitonnnnnnnnnnnnnn")
        // process the action
      },

      // (optional) Called when the user fails to register for remote notifications. Typically occurs when APNS is having issues, or the device is a simulator. (iOS)
      onRegistrationError: function (err: { message: any; }) {
        console.error(err.message, err);
      },

      // IOS ONLY (optional): default: all - Permissions to register.
      permissions: {
        alert: true,
        badge: true,
        sound: true,
      },

      popInitialNotification: true,

      /**
       * (optional) default: true
       * - Specified if permissions (ios) and token (android and ios) will requested or not,
       * - if not, you must call PushNotificationsHandler.requestPermissions() later
       * - if you are not using remote notification or do not have Firebase installed, use this:
       *     requestPermissions: Platform.OS === 'ios'
       */
      requestPermissions: Platform.OS === 'ios',
    });
  }, [authData]);

  function handleDisplayNotification(params: any) {
    console.log("params", params)
    const data = params.data || params || {};
    const type = data.type;

    try {
      PushNotification.localNotification({
        /* Android Only Properties */
        channelId: 'channel-id', // (required) channelId, if the channel doesn't exist, notification will not trigger.
        smallIcon: "ic_notification",
        largeIcon: "ic_notification",
        ticker: "My Notification Ticker", // (optional)
        showWhen: true, // (optional) default: true
        autoCancel: true, // (optional) default: true
        vibrate: true, // (optional) default: true
        vibration: 300, // vibration length in milliseconds, ignored if vibrate=false, default: 1000
        tag: "some_tag", // (optional) add tag to message
        group: "group", // (optional) add group to message
        groupSummary: false, // (optional) set this notification to be the group summary for a group of notifications, default: false
        ongoing: false, // (optional) set whether this is an "ongoing" notification
        priority: "high", // (optional) set notification priority, default: high
        visibility: "private", // (optional) set notification visibility, default: private
        ignoreInForeground: false, // (optional) if true, the notification will not be visible when the app is in the foreground (useful for parity with how iOS notifications appear). should be used in combine with `com.dieam.reactnativepushnotification.notification_foreground` setting
        shortcutId: "shortcut-id", // (optional) If this notification is duplicative of a Launcher shortcut, sets the id of the shortcut, in case the Launcher wants to hide the shortcut, default undefined
        onlyAlertOnce: false, // (optional) alert will open only once with sound and notify, default: false

        when: null, // (optional) Add a timestamp (Unix timestamp value in milliseconds) pertaining to the notification (usually the time the event occurred). For apps targeting Build.VERSION_CODES.N and above, this time is not shown anymore by default and must be opted into by using `showWhen`, default: null.
        usesChronometer: false, // (optional) Show the `when` field as a stopwatch. Instead of presenting `when` as a timestamp, the notification will show an automatically updating display of the minutes and seconds since when. Useful when showing an elapsed time (like an ongoing phone call), default: false.
        timeoutAfter: null, // (optional) Specifies a duration in milliseconds after which this notification should be canceled, if it is not already canceled, default: null

        messageId: "google:message_id", // (optional) added as `message_id` to intent extras so opening push notification can find data stored by @react-native-firebase/messaging module. 

        invokeApp: true, // (optional) This enable click on actions to bring back the application to foreground or stay in background, default: true

        /* iOS only properties */
        category: "", // (optional) default: empty string

        /* iOS and Android properties */
        id: Platform.OS == 'ios' ? 'channel-id' : 0, //(optional) Valid unique 32 bit integer specified as string. default: Autogenerated Unique ID
        title: (() => {
          const rawTitle = Platform.OS === 'ios'
            ? params?.notification?.title?.toString() ||
            params?.data?.title?.toString()
            : params?.data?.title?.toString() ||
            params?.notification?.title?.toString();

          const rawMessage = Platform.OS === 'ios'
            ? params?.notification?.body?.toString() ||
            params?.data?.body?.toString()
            : params?.data?.body?.toString() ||
            params?.notification?.body?.toString();

          const username = data.actor_username || data.username || data.actor_name || data.actorName;
          const anonymized = getAnonymizedContent(type, rawTitle, rawMessage, username);
          return anonymized.title;
        })(),

        message: (() => {
          const rawTitle = Platform.OS === 'ios'
            ? params?.notification?.title?.toString() ||
            params?.data?.title?.toString()
            : params?.data?.title?.toString() ||
            params?.notification?.title?.toString();

          const rawMessage = Platform.OS === 'ios'
            ? params?.notification?.body?.toString() ||
            params?.data?.body?.toString()
            : params?.data?.body?.toString() ||
            params?.notification?.body?.toString();

          const username = data.actor_username || data.username || data.actor_name || data.actorName;
          const anonymized = getAnonymizedContent(type, rawTitle, rawMessage, username);
          return anonymized.message;
        })(),
        userInfo: params?.data || {}, // (optional) default: {} (using null throws a JSON value '<null>' error)
        playSound: true, // (optional) default: true
        soundName: "default", // (optional) Sound to play when the notification is shown. Value of 'default' plays the default sound. It can be set to a custom sound such as 'android.resource://com.xyz/raw/my_sound'. It will look for the 'my_sound' audio file in 'res/raw' directory and play it. default: 'default' (default sound is played)
      });
    } catch (error) {
      console.log("error----------:", error)
    }
  };

  useEffect(() => {
    let interval: any;
    if (authData) {
      fetchUnreadCount();
      interval = setInterval(fetchUnreadCount, 30000); // Fetch every 30 seconds
    }
    return () => clearInterval(interval);
  }, [authData, fetchUnreadCount]);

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
    <NavigationContainer
      ref={navigationRef}
      theme={MyTheme}
      onStateChange={() => {
        if (authData) {
          fetchUnreadCount();
        }
      }}
    >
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
