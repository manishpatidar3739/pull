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
        // Handle 401 Unauthorized - Token Expiry
        if (response.status === 401) {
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

        // Structured error message from backend
        console.log('🚫 API Error Response:', response);
        return Promise.reject({
          status: response.status,
          data: response.data,
          message: (() => {
            const data = response?.data;
            if (!data) return response.statusText || 'Something went wrong';

            // Check for direct error/message fields
            if (data.error) return data.error;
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

