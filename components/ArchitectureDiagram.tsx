import type { ProjectArchitecture } from "@/data/projects";

/**
 * Renders the system architecture as a responsive, theme-aware SVG:
 * left-to-right layers, each a column of boxes, with connectors between
 * adjacent layers. Driven entirely by the `layers` array in projects.ts.
 *
 * No client-side diagram library (e.g. Mermaid) is needed — this is pure
 * SSR SVG, so it renders instantly and stays crisp in the dark theme.
 */
export function ArchitectureDiagram({
  architecture,
}: {
  architecture: ProjectArchitecture;
}) {
  const layers = architecture.layers;

  // Geometry
  const colW = 190;
  const colGap = 56;
  const boxH = 46;
  const boxGap = 14;
  const padX = 16;
  const padY = 56;
  const headerH = 28;

  const maxRows = Math.max(...layers.map((l) => l.nodes.length));
  const width = padX * 2 + layers.length * colW + (layers.length - 1) * colGap;
  const height = padY * 2 + headerH + maxRows * boxH + (maxRows - 1) * boxGap;

  const colX = (i: number) => padX + i * (colW + colGap);
  const rowY = (r: number) => padY + headerH + r * (boxH + boxGap);

  return (
    <figure className="overflow-x-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/60 p-4">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="System architecture diagram"
        className="h-auto w-full min-w-[640px]"
      >
        <defs>
          <marker
            id="arrow"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0,0 L10,5 L0,10 z" fill="#4b5573" />
          </marker>
          <linearGradient id="boxFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#171728" />
            <stop offset="1" stopColor="#111120" />
          </linearGradient>
        </defs>

        {/* Connectors between adjacent layers */}
        {layers.slice(0, -1).map((_, i) => {
          const x1 = colX(i) + colW;
          const x2 = colX(i + 1);
          const midY = padY + headerH + (maxRows * boxH + (maxRows - 1) * boxGap) / 2;
          const cx = (x1 + x2) / 2;
          return (
            <path
              key={`edge-${i}`}
              d={`M ${x1} ${midY} C ${cx} ${midY}, ${cx} ${midY}, ${x2} ${midY}`}
              stroke="#333a52"
              strokeWidth="1.5"
              fill="none"
              markerEnd="url(#arrow)"
            />
          );
        })}

        {/* Layers */}
        {layers.map((layer, i) => (
          <g key={layer.title}>
            <text
              x={colX(i) + colW / 2}
              y={padY + 2}
              textAnchor="middle"
              className="fill-[var(--color-brand)]"
              style={{ font: "600 13px ui-monospace, monospace", letterSpacing: "0.04em" }}
            >
              {layer.title.toUpperCase()}
            </text>
            {layer.nodes.map((node, r) => (
              <g key={node}>
                <rect
                  x={colX(i)}
                  y={rowY(r)}
                  width={colW}
                  height={boxH}
                  rx="9"
                  fill="url(#boxFill)"
                  stroke="#2a2f45"
                  strokeWidth="1"
                />
                <text
                  x={colX(i) + colW / 2}
                  y={rowY(r) + boxH / 2 + 4}
                  textAnchor="middle"
                  className="fill-[var(--color-fg)]"
                  style={{ font: "500 13px ui-sans-serif, system-ui" }}
                >
                  {node}
                </text>
              </g>
            ))}
          </g>
        ))}
      </svg>
      <figcaption className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
        {architecture.summary}
      </figcaption>
    </figure>
  );
}
