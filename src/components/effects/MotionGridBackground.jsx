import { createPortal } from "react-dom";

export default function MotionGridBackground() {
  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none grid-bg"
      aria-hidden="true"
    />,
    document.body
  );
}