import { cn } from "@/lib/utils";

/** Motif inspiré du tissu wax. `id` doit être unique dans la page. */
export function Wax({ id, className }: { id: string; className?: string }) {
  return (
    <svg className={cn("pointer-events-none", className)} aria-hidden="true">
      <defs>
        <pattern id={id} width="96" height="96" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="2">
            {[[48, 48], [0, 0], [96, 0], [0, 96], [96, 96]].map(([x, y]) => (
              <g key={`${x}-${y}`}>
                {[10, 18, 26, 34].map((r) => <circle key={r} cx={x} cy={y} r={r} />)}
                <circle cx={x} cy={y} r="4" fill="currentColor" />
              </g>
            ))}
          </g>
          <g fill="currentColor">
            {[[48, 0], [0, 48], [96, 48], [48, 96]].map(([x, y]) => (
              <path key={`${x}-${y}`} d={`M${x} ${y - 9}l9 9-9 9-9-9z`} />
            ))}
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
