import ImageWithFallback from "@/components/common/ImageWithFallback";

const sources = [
  // Curated monastery-themed images (will fallback if blocked)
  "https://images.pexels.com/photos/5201341/pexels-photo-5201341.jpeg",
  "https://images.pexels.com/photos/30830269/pexels-photo-30830269.jpeg",
  "https://images.pexels.com/photos/2408167/pexels-photo-2408167.jpeg",
];

export default function HeroLiveBackground() {
  return (
    <div className="absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-gradient-to-b from-amber-100/40 via-background/20 to-background" />
      {sources.map((src, i) => (
        <div
          key={src}
          className="absolute inset-0 opacity-0"
          style={{
            animation: `m360-fade 24s ease-in-out ${i * 8}s infinite`,
          }}
        >
          <ImageWithFallback
            src={src}
            alt="Monastery background"
            className="h-full w-full object-cover"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{ animation: "m360-kenburns 24s ease-in-out infinite" }}
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/0 to-background" />
    </div>
  );
}
