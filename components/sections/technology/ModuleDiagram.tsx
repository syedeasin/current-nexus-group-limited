import { cn } from "@/lib/utils";

/** Dark cell columns in every drawing. */
const COLUMNS = 6;
const EDGE = 2;
const INSET = 3;

/** "87x167x22" → width, height and cell rows; null when the text is empty or not in that form. */
function parse(spec: string): { width: number; height: number; rows: number } | null {
  const match = /^\s*(\d{2,3})\s*[x×]\s*(\d{2,3})\s*[x×]\s*(\d{1,2})\s*$/i.exec(spec);
  if (!match) return null;
  const [width, height, rows] = match.slice(1).map(Number);
  return rows > 0 ? { width, height, rows } : null;
}

/**
 * Line drawing of a solar module, to scale with its neighbours (Figma "Module
 * diagram"). `spec` is "width x height x cell rows", edited per format in
 * Dashboard → Pages. Decorative: the format name is always written beside it.
 */
export default function ModuleDiagram({ spec, scale = 1, className }: { spec: string; scale?: number; className?: string }) {
  const size = parse(spec);
  if (!size) return null;
  const { width, height, rows } = size;
  const innerWidth = width - INSET * 2;
  const innerHeight = height - INSET * 2;
  const verticals = Array.from({ length: COLUMNS - 1 }, (_, i) => `M${(INSET + (innerWidth * (i + 1)) / COLUMNS).toFixed(2)} ${INSET}v${innerHeight}`).join("");
  const horizontals = Array.from({ length: rows - 1 }, (_, i) => `M${INSET} ${(INSET + (innerHeight * (i + 1)) / rows).toFixed(2)}h${innerWidth}`).join("");

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${width} ${height}`}
      width={Math.round(width * scale)}
      height={Math.round(height * scale)}
      fill="none"
      className={cn("shrink-0", className)}
    >
      <rect x={EDGE / 2} y={EDGE / 2} width={width - EDGE} height={height - EDGE} rx="2" fill="#1b2433" stroke="#9aa0a8" strokeWidth={EDGE} />
      <path d={verticals} stroke="#fff" strokeOpacity="0.85" strokeWidth="0.8" />
      <path d={horizontals} stroke="#fff" strokeOpacity="0.85" strokeWidth="0.6" />
      <path d={`M${INSET} ${height / 2}h${innerWidth}`} stroke="#fff" strokeWidth="2" />
    </svg>
  );
}
