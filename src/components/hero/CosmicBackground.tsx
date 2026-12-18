// Cinematic intro in the style of the Astralis space-tourism template:
// first a realistic Earth with orbiting rings (CSS), then a rotating photo
// backdrop (Earth, Milky Way, aurora, desert night) cross-fading with a slow
// Ken Burns zoom. Dark layers keep hero text readable on top.
import { playSound } from "@/lib/sounds";

const BACKDROPS = [
  "https://images.pexels.com/photos/30596239/pexels-photo-30596239.jpeg?auto=compress&cs=tinysrgb&w=1920",
  "https://images.pexels.com/photos/39470575/pexels-photo-39470575.jpeg?auto=compress&cs=tinysrgb&w=1920",
  "https://images.pexels.com/photos/28237726/pexels-photo-28237726.jpeg?auto=compress&cs=tinysrgb&w=1920",
  "https://images.pexels.com/photos/8357639/pexels-photo-8357639.jpeg?auto=compress&cs=tinysrgb&w=1920",
];

const EARTH_PHOTO =
  "https://images.pexels.com/photos/30596225/pexels-photo-30596225.jpeg?auto=compress&cs=tinysrgb&w=1920";

const ORBITERS = [
  { size: 38, orbit: 330, duration: 14, icon: "🛰️", reverse: false },
  { size: 30, orbit: 430, duration: 22, icon: "🛸", reverse: true },
  { size: 22, orbit: 530, duration: 32, icon: "🚀", reverse: false },
];

const EarthScene = () => (
  <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
    <img
      src={EARTH_PHOTO}
      alt=""
      className="absolute inset-0 h-full w-full object-cover opacity-40 cosmic-zoom"
      loading="eager"
    />
    {/* Planet sphere centered, peeking from the bottom like the reference */}
    <div className="earth-scene-planet relative mt-[38vh]">
      <div className="earth-planet" />
      {ORBITERS.map((o, i) => (
        <div
          key={i}
          className="earth-orbit"
          style={{
            width: `${o.orbit * 2}px`,
            height: `${o.orbit * 2}px`,
            animationDuration: `${o.duration}s`,
            animationDirection: o.reverse ? "reverse" : "normal",
          }}
        >
          <span
            className="earth-orbiter select-none"
            style={{ fontSize: `${o.size}px` }}
          >
            {o.icon}
          </span>
        </div>
      ))}
    </div>
  </div>
);

const CosmicBackground = () => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <EarthScene />
      {BACKDROPS.map((src, i) => (
        <div
          key={src}
          className="cosmic-slide cosmic-slide--delayed"
          style={{ backgroundImage: `url(${src})`, animationDelay: `${i * 14}s` }}
          onAnimationIteration={() => playSound("whoosh")}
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
