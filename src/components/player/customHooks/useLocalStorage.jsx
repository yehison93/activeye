import { useState, useEffect } from "react";

const useLocalStorage = (defaultData, nameLocalStorage) => {
  const loadData = () => {
    try {
      const stored = localStorage.getItem(nameLocalStorage);
      return stored ? JSON.parse(stored) : defaultData;
    } catch {
      return defaultData;
    }
  };

  const [data, setData] = useState(loadData);

  useEffect(() => {
    try {
      localStorage.setItem(nameLocalStorage, JSON.stringify(data));
    } catch {
      // localStorage may be unavailable or quota exceeded
    }
  }, [data, nameLocalStorage]);

  return [data, setData];
};

export default useLocalStorage;
