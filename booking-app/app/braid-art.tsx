// Draws a row of braids (or twists, or a mix of both) as an SVG. It stands
// in for photos of the partner's own work until she shares some.

const ROWS = 9;

export function BraidArt({
  strands,
  twisted: allTwisted = false,
  mixed = false,
}: {
  strands: number;
  twisted?: boolean;
  mixed?: boolean; // every other strand is a twist, for "Custom"
}) {
  const width = 120 / strands;

  return (
    <svg viewBox="0 0 120 90" className="braid-art" aria-hidden="true">
      {Array.from({ length: strands }, (_, strand) => {
        const center = width * (strand + 0.5);
        const twisted = mixed ? strand % 2 === 1 : allTwisted;
        return Array.from({ length: ROWS * 2 }, (_, row) => {
          // A braid leans left, then right. A twist always leans one way.
          const side = row % 2 === 0 ? -1 : 1;
          const x = twisted ? center : center + side * width * 0.17;
          const y = row * 5.4;
          return (
            <ellipse
              key={`${strand}-${row}`}
              cx={x}
              cy={y}
              rx={width * (twisted ? 0.4 : 0.3)}
              ry={twisted ? 3.4 : 5}
              transform={`rotate(${twisted ? -32 : side * -38} ${x} ${y})`}
            />
          );
        });
      })}
    </svg>
  );
}
