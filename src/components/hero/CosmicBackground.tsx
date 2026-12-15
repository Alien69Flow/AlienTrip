// Cinematic rotating photo backdrop — planet Earth, Milky Way, aurora and
// desert night landscapes cross-fading with a slow Ken Burns zoom, in the
// style of the reference space-tourism projects. A dark gradient layer keeps
// all hero text readable on top.
const BACKDROPS = [
  "https://images.pexels.com/photos/30596239/pexels-photo-30596239.jpeg?auto=compress&cs=tinysrgb&w=1920",
  "https://images.pexels.com/photos/39470575/pexels-photo-39470575.jpeg?auto=compress&cs=tinysrgb&w=1920",
  "https://images.pexels.com/photos/28237726/pexels-photo-28237726.jpeg?auto=compress&cs=tinysrgb&w=1920",
  "https://images.pexels.com/photos/8357639/pexels-photo-8357639.jpeg?auto=compress&cs=tinysrgb&w=1920",
];

const CosmicBackground = () => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {BACKDROPS.map((src, i) => (
        <div
          key={src}
          className="cosmic-slide"
          style={{ backgroundImage: `url(${src})`, animationDelay: `${i * 14}s` }}
        />
      ))}
      {/* Legibility + brand tint layers */}
      <div className="absolute inset-0 bg-background/60" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background" />
      <div className="absolute inset-0 starfield" />
    </div>
  );
};

export default CosmicBackground;
