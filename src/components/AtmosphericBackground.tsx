export function AtmosphericBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Light mode paper canvas */}
      <div className="absolute inset-0 bg-[#F7F6F2] dark:hidden" />
      <div className="absolute inset-0 bg-ruled-light dark:hidden" />

      {/* Dark mode obsidian mesh */}
      <div className="absolute inset-0 hidden bg-[#02040A] dark:block" />
      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          backgroundImage: [
            "radial-gradient(ellipse 65% 45% at 82% 14%, rgba(0, 56, 255, 0.52), rgba(0, 27, 107, 0.18) 55%, transparent 80%)",
            "radial-gradient(ellipse 70% 50% at 24% 78%, rgba(0, 51, 204, 0.48), rgba(10, 36, 114, 0.22) 50%, transparent 78%)",
            "radial-gradient(ellipse 55% 40% at 85% 92%, rgba(0, 68, 255, 0.35), transparent 75%)",
            "radial-gradient(ellipse 40% 30% at 48% 42%, rgba(29, 78, 216, 0.12), transparent 70%)",
          ].join(", "),
        }}
      />
      <div className="absolute inset-0 hidden bg-ruled-dark dark:block" />
      <div className="absolute inset-0 hidden opacity-[0.03] dark:block bg-noise" />
    </div>
  );
}
