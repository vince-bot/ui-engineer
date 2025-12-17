import { useEffect, useState } from "react";

export const useScreenHeight = () => {
  const [height, setHeight] = useState(0); // start at 0 to avoid SSR issues

  useEffect(() => {
    const updateHeight = () => setHeight(window.innerHeight);
    updateHeight(); // set immediately on mount
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  return height;
};