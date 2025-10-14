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
      ios: PERMISSIONS.IOS.NOTIFICATIONS,
      android: PERMISSIONS.ANDROID.POST_NOTIFICATIONS,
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

// Example usage in components:
/*
import { requestPermission, checkPermission } from '../utils/permissions';

// Check if camera permission is granted
const hasCamera = await checkPermission('camera');

// Request camera permission
const granted = await requestPermission('camera');
if (granted) {
  // Proceed with camera access
}

// Request multiple permissions
const results = await requestMultiplePermissions(['camera', 'photoLibrary']);
if (results.camera && results.photoLibrary) {
  // Both permissions granted
}
*/

