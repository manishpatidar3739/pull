import axios, { AxiosError } from 'axios';
import { BASEURL } from '../services/config';
import { showCustomAlertMessage } from '../components/showAlertMessage';
import { navigate } from '../../rootNavigation';
import { handleTokenExpiry } from './authHelpers';

// Flag to prevent multiple logout attempts
let isLoggingOut = false;

function removeNullUndefinedKeys(obj: any) {
  const filteredEntries = Object.entries(obj).filter(([_, value]) => value !== null && value !== undefined);
  return Object.fromEntries(filteredEntries);
}

export async function apiCall(method: string, url: string, data: any = null, headers: any = {}) {
  try {
    const config = {
      method,
      url: url.startsWith('http') ? url : BASEURL + url,
      data,
      headers: {
        'Accept': 'application/json',
        ...headers,
      },
    };
    console.log('API Config:', config);

    const response = await axios(config);
    console.log('API Response:', response);

    return response;
  } catch (error: any) {
    console.log('API Error:', error);

    if (axios.isAxiosError(error)) {
      const { response } = error;
      console.log('Response Error:', error);

      if (response) {
        // Handle 401 Unauthorized
        if (response.status === 401) {
          // Check if this is an authentication endpoint (login, register, etc.)
          // These endpoints return 401 for invalid credentials, not token expiry
          const fullUrl = url.startsWith('http') ? url : BASEURL + url;
          const isAuthEndpoint = fullUrl.includes('/users/auth/login/') ||
                                 fullUrl.includes('/users/auth/register/') ||
                                 fullUrl.includes('/users/auth/social-login/') ||
                                 fullUrl.includes('/users/auth/apple/login/') ||
                                 fullUrl.includes('/users/auth/apple/callback/') ||
                                 fullUrl.includes('/users/auth/reset-password/') ||
                                 fullUrl.includes('/users/auth/forgot-password/');

          // Only treat as token expiry if:
          // 1. It's NOT an auth endpoint (login/register)
          // 2. AND there's an Authorization header (meaning user was authenticated)
          const hasAuthHeader = headers && (headers.Authorization || headers.authorization);
          
          if (!isAuthEndpoint && hasAuthHeader) {
            // This is a token expiry scenario - user was logged in but token expired
            console.log('🚫 401 Unauthorized - Token expired, logging out user');

            // Prevent multiple logout attempts
            if (!isLoggingOut) {
              isLoggingOut = true;

              // Trigger automatic logout without await to prevent blocking
              handleTokenExpiry().finally(() => {
                isLoggingOut = false;
              });
            }

            return Promise.reject({
              status: response.status,
              data: response.data,
              message: 'Session expired. Please login again.',
              isTokenExpired: true // Flag to identify token expiry errors
            });
          }
          
          // For auth endpoints or requests without auth headers, treat as regular error
          // (e.g., invalid credentials during login)
          // Fall through to normal error handling below
        }

        // Structured error message from backend
        console.log('🚫 API Error Response:', response);
        return Promise.reject({
          status: response.status,
          data: response.data,
          message: (() => {
            const data = response?.data;
            if (!data) return response.statusText || 'Something went wrong';

            // Common OAuth-ish fields
            if (typeof data.error_description === 'string') return data.error_description;

            // Check for direct error/message fields
            if (data.error) {
              // Sometimes backend nests: { error: { error: 'invalid_grant', error_description: '...' } }
              if (typeof data.error === 'object' && data.error !== null) {
                const nested: any = data.error;
                if (typeof nested.error_description === 'string') return nested.error_description;
                if (typeof nested.message === 'string') return nested.message;
                if (typeof nested.detail === 'string') return nested.detail;
                if (typeof nested.error === 'string') return nested.error;
                try {
                  return JSON.stringify(nested);
                } catch {
                  return 'Something went wrong';
                }
              }
              if (typeof data.error === 'string') return data.error;
            }
            if (data.message) return data.message;
            if (data?.data?.detail) return data.data.detail;
            if (data.detail) return data.detail;

            // Check for field-specific validation errors (e.g., { email: ['Error messsage'] })
            if (typeof data === 'object') {
              const keys = Object.keys(data);
              if (keys.length > 0) {
                const firstKey = keys[0];
                const firstValue = data[firstKey];
                if (Array.isArray(firstValue) && firstValue.length > 0) {
                  return `${firstValue[0]}`; // Return the first error message
                }
                if (typeof firstValue === 'string') {
                  return firstValue;
                }
              }
            }

            return response.statusText || 'Something went wrong';
          })()
        });
      } else {
        // Network error (no response)
        return Promise.reject({
          status: 0,
          message: 'Network error. Please check your connection.'
        });
      }
    } else {
      // Unexpected error (non-Axios)
      return Promise.reject({
        status: -1,
        message: error.message || 'Unexpected error occurred'
      });
    }
  }
}

export function isUploadedByCurrentUser(item: any, userData: any) {
  return item?.attributes?.uploaded_by?.id === userData?.data?.data?.id;
}

export function getUniqueItemsWithId(dataArray: any) {
  const uniqueMap = new Map();
  dataArray?.forEach((item: any) => {
    const { id, ...rest } = item;

    if (!uniqueMap.has(id)) {
      uniqueMap.set(id, { id, ...rest });
    }
  });

  return Array.from(uniqueMap.values());
}

