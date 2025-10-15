import { Platform } from 'react-native';
import { PERMISSIONS, request, check, RESULTS, Permission } from 'react-native-permissions';

// Permission Types
export type PermissionType =
  | 'camera'
  | 'contacts'
  | 'location'
  | 'photoLibrary'
  | 'microphone'
  | 'notifications';

// Get platform-specific permission
const getPermission = (type: PermissionType): Permission => {
  const permissionMap = {
    camera: Platform.select({
      ios: PERMISSIONS.IOS.CAMERA,
      android: PERMISSIONS.ANDROID.CAMERA,
    }),
    contacts: Platform.select({
      ios: PERMISSIONS.IOS.CONTACTS,
      android: PERMISSIONS.ANDROID.READ_CONTACTS,
    }),
    location: Platform.select({
      ios: PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
      android: PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
    }),
    photoLibrary: Platform.select({
      ios: PERMISSIONS.IOS.PHOTO_LIBRARY,
      android: PERMISSIONS.ANDROID.READ_MEDIA_IMAGES,
    }),
    microphone: Platform.select({
      ios: PERMISSIONS.IOS.MICROPHONE,
      android: PERMISSIONS.ANDROID.RECORD_AUDIO,
    }),
    notifications: Platform.select({
      ios: PERMISSIONS.IOS.MEDIA_LIBRARY, // Using MEDIA_LIBRARY as fallback since NOTIFICATIONS doesn't exist
      android: PERMISSIONS.ANDROID.CAMERA, // Fallback permission - notifications should be handled by push notification libraries
    }),
  };

  return permissionMap[type]!;
};

// Request permission
export const requestPermission = async (type: PermissionType): Promise<boolean> => {
  try {
    const permission = getPermission(type);
    const result = await request(permission);

    return result === RESULTS.GRANTED || result === RESULTS.LIMITED;
  } catch (error) {
    console.error('Permission request error:', error);
    return false;
  }
};

// Check permission status
export const checkPermission = async (type: PermissionType): Promise<boolean> => {
  try {
    const permission = getPermission(type);
    const result = await check(permission);

    return result === RESULTS.GRANTED || result === RESULTS.LIMITED;
  } catch (error) {
    console.error('Permission check error:', error);
    return false;
  }
};

// Request multiple permissions
export const requestMultiplePermissions = async (
  types: PermissionType[]
): Promise<Record<PermissionType, boolean>> => {
  const results: Record<PermissionType, boolean> = {} as any;

  for (const type of types) {
    results[type] = await requestPermission(type);
  }

  return results;
};

// Open app settings
export const openAppSettings = () => {
  const { openSettings, Linking } = require('react-native');
  if (Platform.OS === 'ios') {
    Linking.openURL('app-settings:');
  } else {
    openSettings();
  }
};

// Request Location Permission with full handling
export const requestLocationPermission = async (
  onGranted: () => void,
  onDenied?: () => void
): Promise<void> => {
  const { Alert } = require('react-native');
  
  try {
    const permission = getPermission('location');
    
    // Request permission
    const requestResult = await request(permission);
    
    // Check permission status
    const checkResult = await check(permission);
    
    switch (checkResult) {
      case RESULTS.UNAVAILABLE:
        console.log('Location feature is not available on this device');
        Alert.alert(
          'Location Not Available',
          'Location services are not available on this device',
          [{ text: 'OK', style: 'cancel' }]
        );
        if (onDenied) onDenied();
        break;
        
      case RESULTS.DENIED:
        Alert.alert(
          'Location Permission Required',
          'App needs access to your location to enhance your experience and show relevant content. Please go to app settings and grant permission',
          [
            { text: 'Cancel', style: 'cancel', onPress: () => onDenied && onDenied() },
            { text: 'Open Settings', onPress: openAppSettings },
          ]
        );
        break;
        
      case RESULTS.LIMITED:
        console.log('Location permission is limited: some actions are possible');
        // For limited access, we can still proceed
        onGranted();
        break;
        
      case RESULTS.GRANTED:
        console.log('Location permission granted');
        onGranted();
        break;
        
      case RESULTS.BLOCKED:
        Alert.alert(
          'Location Permission Required',
          'App needs access to your location to enhance your experience and show relevant content. Please go to app settings and grant permission',
          [
            { text: 'Cancel', style: 'cancel', onPress: () => onDenied && onDenied() },
            { text: 'Open Settings', onPress: openAppSettings },
          ]
        );
        if (onDenied) onDenied();
        break;
        
      default:
        console.log('Unknown permission state');
        if (onDenied) onDenied();
    }
  } catch (error) {
    console.error('Location permission error:', error);
    if (onDenied) onDenied();
  }
};

// Example usage in components:
/*
import { requestPermission, checkPermission, requestLocationPermission } from '../utils/permissions';

// Check if camera permission is granted
const hasCamera = await checkPermission('camera');

// Request camera permission
const granted = await requestPermission('camera');
if (granted) {
  // Proceed with camera access
}

// Request location permission with full handling
await requestLocationPermission(
  () => {
    // Permission granted - proceed
    console.log('Location permission granted');
  },
  () => {
    // Permission denied - handle accordingly
    console.log('Location permission denied');
  }
);

// Request multiple permissions
const results = await requestMultiplePermissions(['camera', 'photoLibrary']);
if (results.camera && results.photoLibrary) {
  // Both permissions granted
}
*/

