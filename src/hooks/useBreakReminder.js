import { useState, useEffect, useRef } from "react";

const useBreakReminder = (intervalMinutes = 20, maxDailyMinutes = 60) => {
  const [breakNeeded, setBreakNeeded] = useState(false);
  const [dailyTime, setDailyTime] = useState(() => {
    const stored = localStorage.getItem("activEye_daily_time");
    const date = localStorage.getItem("activEye_daily_date");
    const today = new Date().toDateString();
    if (date === today && stored) {
      return parseInt(stored, 10);
    }
    return 0;
  });
  const [sessionStart, setSessionStart] = useState(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    const today = new Date().toDateString();
    const storedDate = localStorage.getItem("activEye_daily_date");
    if (storedDate !== today) {
      localStorage.setItem("activEye_daily_date", today);
      localStorage.setItem("activEye_daily_time", "0");
      setDailyTime(0);
    }
  }, []);

  useEffect(() => {
    if (sessionStart) {
      intervalRef.current = setInterval(() => {
        setDailyTime((prev) => prev + 1);
      }, 60000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [sessionStart]);

  const startSession = () => {
    setSessionStart(Date.now());
    setBreakNeeded(false);
  };

  const endSession = () => {
    setSessionStart(null);
    localStorage.setItem("activEye_daily_time", dailyTime.toString());
  };

  const takeBreak = () => {
    setBreakNeeded(false);
  };

  useEffect(() => {
    if (dailyTime >= maxDailyMinutes) {
      setBreakNeeded(true);
    }
  }, [dailyTime, maxDailyMinutes]);

  useEffect(() => {
    if (sessionStart && Date.now() - sessionStart >= intervalMinutes * 60 * 1000) {
      setBreakNeeded(true);
    }
  }, [sessionStart, intervalMinutes]);

  return {
    breakNeeded,
    dailyTime,
    maxDailyMinutes,
    startSession,
    endSession,
    takeBreak,
    timeRemaining: Math.max(0, maxDailyMinutes - dailyTime),
  };
};

export default useBreakReminder;
