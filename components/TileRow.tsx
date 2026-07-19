type TileRowProps = {
  color?: string;
  backdrop?: string;
  flip?: boolean;
  className?: string;
};

/**
 * A repeating frieze of barrel roof tiles (قرميد إسباني) — the signature
 * motif of the site. Rendered as a horizontal strip of overlapping
 * half-cylinders, echoing the silhouette of Spanish tile courses.
 */
export default function TileRow({
  color = "#8C3B26",
  backdrop = "#1B1713",
  flip = false,
  className = "",
}: TileRowProps) {
  const tiles = Array.from({ length: 24 });
  const spacing = 48;
  const width = spacing * tiles.length + spacing;

  return (
    <div
      className={`w-full overflow-hidden leading-none ${className}`}
      style={{ backgroundColor: backdrop, transform: flip ? "scaleY(-1)" : undefined }}
      aria-hidden="true"
    >
      <svg
        viewBox={`0 0 ${width} 40`}
        preserveAspectRatio="none"
        className="block w-full h-8 sm:h-10"
      >
        <rect x="0" y="0" width={width} height="40" fill={backdrop} />
        {tiles.map((_, i) => (
          <path
            key={i}
            d={`M ${i * spacing} 0 a 24 24 0 0 0 48 0 z`}
            fill={color}
            opacity={0.9}
          />
        ))}
      </svg>
    </div>
  );
}
