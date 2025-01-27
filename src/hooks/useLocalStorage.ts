import { useState, useEffect } from "react";
import LZString from "lz-string";

/**
 * A custom hook that manages state in localStorage with compression
 *
 * @param key - The key to use for the localStorage item
 * @param initialValue - The initial value to use if no value is found in localStorage
 * @returns A tuple containing the current value and a function to update it
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((val: T) => T)) => void] {
  // Initialize the state
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      // Parse stored json or return initialValue
      if (item) {
        const decompressed = LZString.decompress(item);
        return decompressed ? JSON.parse(decompressed) : initialValue;
      }
      return initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  // Update localStorage when the state changes
  useEffect(() => {
    try {
      const compressed = LZString.compress(JSON.stringify(storedValue));
      window.localStorage.setItem(key, compressed);
    } catch (error) {
      console.error(error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
