/**
 * Utility functions for safe array operations
 * Use these when dealing with data from API that might be undefined, null, or not an array
 */

/**
 * Safely checks if a value is a valid array
 */
export const isArray = (value: any): value is any[] => {
  return Array.isArray(value);
};

/**
 * Returns an empty array if value is not a valid array, otherwise returns the array
 */
export const ensureArray = <T>(value: T[] | null | undefined | any): T[] => {
  if (isArray(value) && value.length > 0 && value[0] !== undefined) {
    return value as T[];
  }
  return [];
};

/**
 * Safely maps over an array, returns empty array if not valid
 */
export const safeMap = <T, R>(
  array: T[] | null | undefined,
  mapper: (item: T, index: number) => R
): R[] => {
  if (!array || !Array.isArray(array)) {
    return [];
  }
  return array.map(mapper);
};

/**
 * Safely filters an array, returns empty array if not valid
 */
export const safeFilter = <T>(
  array: T[] | null | undefined,
  predicate: (item: T) => boolean
): T[] => {
  if (!array || !Array.isArray(array)) {
    return [];
  }
  return array.filter(predicate);
};

/**
 * Gets array length safely
 */
export const safeLength = <T>(array: T[] | null | undefined): number => {
  const safeArray = ensureArray(array);
  return safeArray.length;
};

/**
 * Checks if array is empty
 */
export const isEmpty = <T>(array: T[] | null | undefined): boolean => {
  return safeLength(array) === 0;
};

