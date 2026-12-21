import { useEffect } from "react";
import { createPortal } from "react-dom";

export default function MotionGridBackground() {
  useEffect(() => {
    const root = document.documentElement;
    const onVisibility = () => {
      root.classList.toggle("grid-paused", document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibility);
    onVisibility();
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      root.classList.remove("grid-paused");
    };
  }, []);

  if (typeof document === "undefined") return null;

  return createPortal(
    <div className="grid-bg" aria-hidden="true" />,
    document.body
  );
}