import { useRef } from "react";

const useTimeOut = (onTimeOut, onTimeInterval) => {
  const intervalIdRef = useRef(null);
  const tempTimeRef = useRef(null);

  const startTimer = (initialTime) => {
    tempTimeRef.current = initialTime * 60;
    intervalIdRef.current = setInterval(() => {
      if (tempTimeRef.current > 0) {
        tempTimeRef.current--;
        onTimeInterval(tempTimeRef.current);
      } else {
        finishTime();
      }
    }, 1000);
  };

  const finishTime = () => {
    const val = tempTimeRef.current <= 1;
    onTimeOut(val);
    clearInterval(intervalIdRef.current);
    intervalIdRef.current = null;
  };

  return [startTimer, finishTime];
};

export default useTimeOut;
