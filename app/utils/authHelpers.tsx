import AsyncStorage from '@react-native-async-storage/async-storage';
import { showCustomAlertMessage } from '../components/showAlertMessage';
import { navigate } from '../../rootNavigation';
import { getGlobalSignOutFunction } from './useAuthSignOut';

/**
 * Centralized function to handle token expiry and logout
 * This function uses the global signOut function from Auth context
 */
export async function handleTokenExpiry() {
    try {
        console.log('🔄 Starting token expiry logout process...');

        // Show token expiry message to user
        showCustomAlertMessage(
            'Session Expired',
            'Your session has expired. Please login again.',
            'warning'
        );

        // Use the global signOut function if available
        const globalSignOut = getGlobalSignOutFunction();
        if (globalSignOut) {
            console.log('✅ Using global signOut function');
            await globalSignOut();
            console.log('✅ User signed out successfully');
        } else {
            console.log('⚠️ Global signOut not available, falling back to manual logout');
            // Fallback: manually clear data and navigate
            await AsyncStorage.multiRemove([
                '@AuthData',
                'userToken',
                'userData'
            ]);

            // Small delay to ensure message is shown
            setTimeout(() => {
                navigate('AuthStack', {});
                console.log('✅ Navigated to login screen');
            }, 1000);
        }

    } catch (error) {
        console.log('❌ Error during logout:', error);
        // Force navigate even if everything fails
        navigate('AuthStack', {});
    }
}

/**
 * Check if the current user session is valid
 * This can be used to validate tokens before making API calls
 */
export async function isSessionValid(): Promise<boolean> {
    try {
        const userToken = await AsyncStorage.getItem('userToken');
        const userData = await AsyncStorage.getItem('userData');
        const authData = await AsyncStorage.getItem('@AuthData');

        return !!(userToken && userData && authData);
    } catch (error) {
        console.log('Error checking session validity:', error);
        return false;
    }
}

/**
 * Clear all user data and logout
 * This is a more comprehensive logout function
 */
export async function performLogout() {
    try {
        // Clear all user data from AsyncStorage
        await AsyncStorage.multiRemove([
            '@AuthData',
            'userToken',
            'userData'
        ]);

        // Navigate to login screen
        navigate('AuthStack', {});
    } catch (error) {
        console.log('Error during logout:', error);
        // Force navigate even if storage clear fails
        navigate('AuthStack', {});
    }
}

/**
 * Handle API errors with special handling for 401 token expiry
 * This function should be used in catch blocks to properly handle errors
 */
export function handleApiError(error: any, showErrorMessage: boolean = true) {
    console.log('🔍 Handling API error:', error);

    // Check if it's a token expiry error
    if (error?.status === 401 || error?.isTokenExpired) {
        console.log('🚫 Token expired error detected, logout already triggered');
        // Don't show additional error message as logout process handles it
        return;
    }

    // For other errors, show the error message if requested
    if (showErrorMessage && error?.message) {
        showCustomAlertMessage('Error', error.message, 'danger');
    }
}
