import { useEffect } from "react";

export default function DynamicFavicon() {
  useEffect(() => {
    const titles = [" 🪦 Here's Your Sign 🪦 ", " 💀 Dead Website? 💀"];
    let currentTitleIndex = 0;

    const titleInterval = setInterval(() => {
      currentTitleIndex = (currentTitleIndex + 1) % titles.length;
      document.title = titles[currentTitleIndex];
    }, 15000);

    return () => {
      clearInterval(titleInterval);
    };
  }, []);

  return null;
}