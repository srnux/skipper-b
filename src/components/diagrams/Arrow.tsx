/** An arrow head marker. Ids must be unique on the page, so every diagram passes its own. */
export function ArrowMarker({ id, fill, size = 6 }: { id: string; fill: string; size?: number }) {
  return (
    <marker
      id={id}
      viewBox="0 0 10 10"
      refX="8"
      refY="5"
      markerWidth={size}
      markerHeight={size}
      orient="auto"
    >
      <path d="M0 0 L10 5 L0 10 Z" fill={fill} />
    </marker>
  );
}
