export default function MotionGridBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 overflow-hidden pointer-events-none -z-10"
    >
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute inset-0 grid-vignette" />
    </div>
  );
}