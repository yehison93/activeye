import { useState, useEffect, useRef } from "react";

const useDebouncedLocalStorage = (defaultData, nameLocalStorage, delay = 1000) => {
  const loadData = () => {
    try {
      const stored = localStorage.getItem(nameLocalStorage);
      return stored ? JSON.parse(stored) : defaultData;
    } catch {
      return defaultData;
    }
  };

  const [data, setData] = useState(loadData());
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      try {
        localStorage.setItem(nameLocalStorage, JSON.stringify(data));
      } catch {
        // localStorage may be unavailable or quota exceeded
      }
    }, delay);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [data, nameLocalStorage, delay]);

  return [data, setData];
};

export default useDebouncedLocalStorage;
