import axios, { AxiosError } from 'axios';
import { BASEURL } from '../services/config';
import { showCustomAlertMessage } from '../components/showAlertMessage';
import { navigate } from '../../rootNavigation';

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
        // Structured error message from backend
        console.log('🚫 API Error Response:', response);
        return Promise.reject({
          status: response.status,
          data: response.data,
          message: response?.data?.data?.detail || response.statusText || 'Something went wrong'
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

