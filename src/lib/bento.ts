/**
 * Packs the gallery's tiles into a grid with no holes, for one column count.
 *
 * CSS grid's own dense flow leaves a one-row gap whenever a two-column tile
 * lands beside columns of unequal height, and no tile is one row high to
 * fill it. So tiles are placed here instead and each gets an explicit
 * `grid-area`:
 *
 * - a single tile goes to the shortest column, leftmost first (what dense
 *   flow does too);
 * - a wide tile takes the pair of columns where it can start highest. If
 *   that pair is uneven, the step under it is closed first: by pulling a
 *   later single tile that fits it exactly forward into it, or, for a
 *   one-row step, by stretching the tile above it by a row;
 * - a wide tile that no pair can take cleanly, or that would leave a notch
 *   with no single tiles left to fill it, takes a single cell instead.
 *
 * Pure and deterministic, so the server render and hydration agree.
 */

export type TileShape = "wide" | "tall" | "base";

/** 1-based grid lines and spans. */
export type TileArea = { row: number; col: number; rows: number; cols: number };

/** How far ahead a single tile may be pulled forward to close a step. */
const LOOKAHEAD = 6;

/** Landscape shots take a wide tile, tall phone shots a tall one. */
export function tileShape(ratio: number): TileShape {
  if (ratio >= 1.25) return "wide";
  if (ratio < 0.65) return "tall";
  return "base";
}

function spanOf(shape: TileShape, columns: number) {
  if (shape === "wide" && columns > 1) return { cols: 2, rows: 2 };
  // On two columns a tall tile keeps to two rows: every height is then even,
  // so any step a wide tile meets is exactly one single tile deep.
  if (shape === "tall" && columns > 2) return { cols: 1, rows: 3 };
  return { cols: 1, rows: 2 };
}

export function packTiles(shapes: TileShape[], columns: number): TileArea[] {
  const top = new Array<number>(columns).fill(0); // first free row, 0-based
  const last = new Array<number | null>(columns).fill(null); // single tile ending at top[c]
  const areas: TileArea[] = new Array(shapes.length);
  const queue = shapes.map((_, i) => i);

  const put = (i: number, col: number, row: number, cols: number, rows: number) => {
    areas[i] = { row, col, rows, cols };
    for (let c = col; c < col + cols; c++) {
      top[c] = row + rows;
      last[c] = cols === 1 ? i : null;
    }
  };
  const shortest = () => top.indexOf(Math.min(...top));

  while (queue.length) {
    const i = queue.shift()!;
    const span = spanOf(shapes[i], columns);

    if (span.cols === 1) {
      const c = shortest();
      put(i, c, top[c], 1, span.rows);
      continue;
    }

    // Each pair of columns the wide tile could take, costed by its start
    // row. A step under it costs a little more to close: least by pulling a
    // later single tile forward into it, a bit more by stretching the tile
    // above. A step neither can close rules the pair out.
    let plan: { col: number; row: number; cost: number; short: number; fill: number; stretch: number | null } | null =
      null;
    for (let c = 0; c + 2 <= columns; c++) {
      const row = Math.max(top[c], top[c + 1]);
      const short = top[c] < top[c + 1] ? c : c + 1;
      const step = row - top[short];
      let cost = row;
      let fill = -1;
      let stretch: number | null = null;
      if (step > 0) {
        fill = queue.slice(0, LOOKAHEAD).findIndex((j) => {
          const s = spanOf(shapes[j], columns);
          return s.cols === 1 && s.rows === step;
        });
        if (fill !== -1) cost += 0.25;
        else if (step === 1 && last[short] !== null) {
          stretch = last[short];
          cost += 0.5;
        } else continue;
      }
      if (!plan || cost < plan.cost) plan = { col: c, row, cost, short, fill, stretch };
    }

    // No pair works, or the best one sits two rows or more below another
    // column with no single tile left to fill that notch: the shot takes a
    // single cell instead, in the shortest column.
    const singlesLeft = queue.some((j) => spanOf(shapes[j], columns).cols === 1);
    if (!plan || (plan.row - Math.min(...top) >= 2 && !singlesLeft)) {
      const c = shortest();
      put(i, c, top[c], 1, 2);
      continue;
    }

    if (plan.fill !== -1) {
      const [j] = queue.splice(plan.fill, 1);
      put(j, plan.short, top[plan.short], 1, plan.row - top[plan.short]);
    } else if (plan.stretch !== null) {
      areas[plan.stretch].rows += 1;
      top[plan.short] = plan.row;
    }
    put(i, plan.col, plan.row, 2, span.rows);
  }

  // Level a bottom edge that is ragged by a single row.
  const bottom = Math.max(...top);
  for (let c = 0; c < columns; c++) {
    const above = last[c];
    if (bottom - top[c] === 1 && above !== null) {
      areas[above].rows += 1;
      top[c] = bottom;
    }
  }

  return areas.map((a) => ({ ...a, row: a.row + 1, col: a.col + 1 }));
}

/** A packed area as a `grid-area` value. */
export function gridArea(a: TileArea) {
  return `${a.row} / ${a.col} / span ${a.rows} / span ${a.cols}`;
}
