import { useEffect, useState } from "react";

const SLOW_AFTER_MS = 5000;

// True once the component using it has been on screen for a few seconds.
export const useSlow = () => {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), SLOW_AFTER_MS);
    return () => clearTimeout(timer);
  }, []);
  return slow;
};
