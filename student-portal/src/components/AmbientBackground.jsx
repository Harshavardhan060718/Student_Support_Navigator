export default function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#050a18]"
    >
      {/* Subtle top-to-bottom midnight mesh */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% -15%, rgba(59, 130, 246, 0.16), transparent 70%), radial-gradient(ellipse 60% 45% at 95% 15%, rgba(139, 92, 246, 0.12), transparent 70%)',
        }}
      />

      {/* Ambient floating gradient orbs */}
      <div className="orb-float-slow absolute -top-28 -left-24 h-96 w-96 rounded-full bg-blue-600/18 blur-[110px]" />
      <div className="orb-float-slower absolute top-1/4 -right-24 h-104 w-104 rounded-full bg-violet-600/15 blur-[120px]" />
      <div className="orb-float-slow absolute -bottom-32 left-1/3 h-96 w-96 rounded-full bg-cyan-500/12 blur-[120px]" />

      {/* Subtle architectural grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(226, 232, 240, 0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(226, 232, 240, 0.6) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
    </div>
  )
}
