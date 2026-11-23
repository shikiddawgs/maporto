export default function GoogleEdgeAura() {
  return (
    <div
      aria-hidden="true"
      style={{ contain: "strict" }}
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      {/* Left peripheral water-light caustics drifting behind the glass */}
      <div className="absolute inset-y-0 left-[1%] sm:left-[4%] lg:left-[8%] w-[220px] sm:w-[360px] lg:w-[440px] overflow-hidden">
        <div className="w-full g-caustic-orb-track-left" />
      </div>

      {/* Right peripheral water-light caustics drifting behind the glass */}
      <div className="absolute inset-y-0 right-[1%] sm:right-[4%] lg:right-[8%] w-[220px] sm:w-[360px] lg:w-[440px] overflow-hidden">
        <div className="w-full g-caustic-orb-track-right" />
      </div>

      {/* Left outer viewport edge ribbon */}
      <div className="absolute inset-y-0 left-0 w-8 sm:w-16 lg:w-28 opacity-[0.20] sm:opacity-[0.26] g-mask-left overflow-hidden">
        <div className="w-full g-aura-track-y" />
      </div>

      {/* Right outer viewport edge ribbon */}
      <div className="absolute inset-y-0 right-0 w-8 sm:w-16 lg:w-28 opacity-[0.20] sm:opacity-[0.26] g-mask-right overflow-hidden">
        <div className="w-full g-aura-track-y-rev" />
      </div>

      {/* Bottom outer viewport edge ribbon */}
      <div className="absolute inset-x-0 bottom-0 h-6 sm:h-10 opacity-[0.16] sm:opacity-[0.20] g-mask-bottom overflow-hidden">
        <div className="h-full g-aura-track-x" />
      </div>
    </div>
  );
}
