import { useId } from "react";
import { cn } from "@/lib/utils";

interface GridPatternProps {
  width?: number;
  height?: number;
  x?: number;
  y?: number;
  strokeWidth?: number;
  squares?: Array<[x: number, y: number]>;
  className?: string;
  [key: string]: unknown;
}

/**
 * A grid (lines) pattern background — replaces the dotted version.
 * - Uses an SVG <pattern> with top + left strokes so tiling forms a grid.
 * - Optional `squares` lets you highlight specific cells.
 */
export function GridPattern({
  width = 40,
  height = 40,
  x = -1,
  y = -1,
  strokeWidth = 1,
  squares,
  className,
  ...props
}: GridPatternProps) {
  const id = useId();

  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 h-full w-full",
        // Use text-* to feed currentColor to the pattern strokes
        "text-gray-400/30",
        className
      )}
      {...props}
    >
      <defs>
        <pattern
          id={id}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x={x}
          y={y}
        >
          {/* Draw top and left edges; repetition creates full grid */}
          <path
            d={`M ${width} 0 H 0 V ${height}`}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            vectorEffect="non-scaling-stroke"
            shapeRendering="crispEdges"
          />
        </pattern>
      </defs>

      {/* Apply the pattern */}
      <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${id})`} />

      {/* Optional highlighted cells */}
      {squares && (
        <svg x={x} y={y} className="overflow-visible">
          {squares.map(([sx, sy]) => (
            <rect
              key={`${sx}-${sy}`}
              x={sx * width}
              y={sy * height}
              width={width}
              height={height}
              fill="currentColor"
              fillOpacity={0.08}
            />
          ))}
        </svg>
      )}
    </svg>
  );
}

// Backwards-compat export if you were importing DottedGridPattern before:
export { GridPattern as DottedGridPattern };
