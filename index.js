/**
 * @format
 */

import { AppRegistry, Platform } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import messaging from '@react-native-firebase/messaging';
import PushNotification from 'react-native-push-notification';
import { getAnonymizedContent } from './app/utils/notificationAnonymizer';

// Register background handler
messaging().setBackgroundMessageHandler(async remoteMessage => {
  console.log('Message handled in the background!', remoteMessage);
  
  const data = remoteMessage.data || {};
  const type = data.type || '';
  const titleText = data.title || remoteMessage.notification?.title || '';
  const messageText = data.message || data.body || remoteMessage.notification?.body || '';
  const username = data.actor_username || data.username || data.actor_name || data.actor_id;

  const anonymized = getAnonymizedContent(type, titleText, messageText, username);

  // Show a local notification with anonymized content
  if (Platform.OS === 'android') {
    PushNotification.localNotification({
      channelId: 'channel-id',
      title: anonymized.title,
      message: anonymized.message,
      userInfo: data,
    });
  }
  // iOS note: Background data-only messages can show local notifications, 
  // but if a "notification" object is present, the OS handles it.
});

AppRegistry.registerComponent(appName, () => App);
