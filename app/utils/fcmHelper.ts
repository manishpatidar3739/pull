import messaging from '@react-native-firebase/messaging';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

/**
 * Get the FCM token for the device.
 * It also registers the device for remote messages and stores the token in AsyncStorage.
 */
export async function getFcmToken(): Promise<string | null> {
  try {
    // Register device for remote messages (required for iOS)
    if (Platform.OS === 'ios') {
      await messaging().registerDeviceForRemoteMessages();
    }
    
    // Get the FCM token
    const fcmToken = await messaging().getToken();
    console.log("Your fcmToken is:", fcmToken);
    
    if (fcmToken) {
      // Store the token in AsyncStorage
      await AsyncStorage.setItem('DeviceToken', JSON.stringify(fcmToken));
      return fcmToken;
    } else {
      console.log("Failed", "No fcmToken received");
      return null;
    }
  } catch (error) {
    console.log("getFcmToken ~ error:", error);
    return null;
  }
}

/**
 * Get the stored FCM token from AsyncStorage.
 */
export async function getStoredFcmToken(): Promise<string | null> {
  try {
    const token = await AsyncStorage.getItem('DeviceToken');
    return token ? JSON.parse(token) : null;
  } catch (error) {
    console.log("getStoredFcmToken ~ error:", error);
    return null;
  }
}
