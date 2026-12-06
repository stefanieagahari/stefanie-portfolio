export function AtmosphericBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[#F7F6F2]" />
      <div className="absolute inset-0 bg-ruled-light" />
    </div>
  );
}
