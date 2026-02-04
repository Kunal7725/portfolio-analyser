import { useState, useEffect } from 'react';

export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
};

export const useAutoSave = (key, data, delay = 30000) => {
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (data && Object.keys(data).length > 0) {
        try {
          localStorage.setItem(key, JSON.stringify({
            ...data,
            lastSaved: Date.now()
          }));
        } catch (error) {
          console.error('Auto-save failed:', error);
        }
      }
    }, delay);

    return () => clearTimeout(timeoutId);
  }, [key, data, delay]);
};