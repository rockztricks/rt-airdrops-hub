import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollProgressBar = () => {
  const { pathname } = useLocation();
  const [progress, setProgress] = useState(0);
  const isHome = pathname === "/";

  useEffect(() => {
    if (isHome) return;
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };

    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [isHome]);

  if (isHome || progress <= 0) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-transparent pointer-events-none">
      <div
        className="h-full transition-[width] duration-150 ease-out"
        style={{
          width: `${progress}%`,
          background: "linear-gradient(90deg, hsl(var(--brand-coral)), hsl(var(--brand-purple)))",
        }}
      />
    </div>
  );
};

export default ScrollProgressBar;
