// Animated cosmic backdrop: gradient planet with orbiting rings, shooting
// comets and drifting nebula glows — pure CSS, respects light mode.
const CosmicBackground = () => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Nebula glows */}
      <div className="cosmic-nebula absolute -top-40 left-1/2 -translate-x-1/2 w-[70rem] h-[70rem] rounded-full bg-gold/5 blur-3xl" />
      <div className="cosmic-nebula-2 absolute bottom-[-20rem] -left-40 w-[50rem] h-[50rem] rounded-full bg-primary/10 blur-3xl" />

      {/* Planet */}
      <div className="cosmic-planet absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        {/* Orbit rings with satellites */}
        <span className="cosmic-orbit orbit-1">
          <span className="cosmic-satellite" />
        </span>
        <span className="cosmic-orbit orbit-2">
          <span className="cosmic-satellite satellite-gold" />
        </span>
        <span className="cosmic-orbit orbit-3">
          <span className="cosmic-satellite" />
        </span>
        {/* Planet body */}
        <span className="cosmic-planet-body" />
      </div>

      {/* Comets */}
      <span className="cosmic-comet comet-1" />
      <span className="cosmic-comet comet-2" />
      <span className="cosmic-comet comet-3" />
    </div>
  );
};

export default CosmicBackground;
