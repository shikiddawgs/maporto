export default function GoogleEdgeAura() {
  return (
    <div
      aria-hidden="true"
      style={{ contain: "strict" }}
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      {/* Left diffused smoky pastel atmosphere */}
      <div className="absolute inset-y-0 left-0 w-[320px] sm:w-[480px] lg:w-[580px] overflow-hidden">
        <div className="w-full smoke-orb-track-left" />
      </div>

      {/* Right diffused smoky pastel atmosphere */}
      <div className="absolute inset-y-0 right-0 w-[320px] sm:w-[480px] lg:w-[580px] overflow-hidden">
        <div className="w-full smoke-orb-track-right" />
      </div>

      {/* Subtle top-center ambient smoke haze */}
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[340px] opacity-60"
        style={{
          background:
            "radial-gradient(closest-side, rgba(148, 163, 184, 0.12) 0%, rgba(66, 133, 244, 0.06) 48%, transparent 100%)",
        }}
      />

      {/* Soft peripheral edge mist */}
      <div className="absolute inset-y-0 left-0 w-10 sm:w-20 lg:w-28 opacity-[0.09] sm:opacity-[0.13] g-mask-left overflow-hidden">
        <div className="w-full g-aura-track-y" />
      </div>

      <div className="absolute inset-y-0 right-0 w-10 sm:w-20 lg:w-28 opacity-[0.09] sm:opacity-[0.13] g-mask-right overflow-hidden">
        <div className="w-full g-aura-track-y-rev" />
      </div>

      <div className="absolute inset-x-0 bottom-0 h-8 sm:h-12 opacity-[0.08] sm:opacity-[0.11] g-mask-bottom overflow-hidden">
        <div className="h-full g-aura-track-x" />
      </div>
    </div>
  );
}
