export type Point = [number, number];

function projectPolygon(polygon: Point[], axis: Point): [number, number] {
  let min = Infinity;
  let max = -Infinity;
  for (const [x, y] of polygon) {
    const proj = x * axis[0] + y * axis[1];
    if (proj < min) {
      min = proj;
    }
    if (proj > max) {
      max = proj;
    }
  }
  return [min, max];
}

function getAxes(polygon: Point[]): Point[] {
  const axes: Point[] = [];
  for (let i = 0; i < polygon.length; i++) {
    const [x1, y1] = polygon[i];
    const [x2, y2] = polygon[(i + 1) % polygon.length];
    const edgeX = x2 - x1;
    const edgeY = y2 - y1;
    axes.push([-edgeY, edgeX]);
  }
  return axes;
}

export function polygonsIntersect(a: Point[], b: Point[]): boolean {
  const axes = [...getAxes(a), ...getAxes(b)];
  for (const axis of axes) {
    const [minA, maxA] = projectPolygon(a, axis);
    const [minB, maxB] = projectPolygon(b, axis);
    if (maxA < minB || maxB < minA) {
      return false;
    }
  }
  return true;
}

export function transformPolygon(
  vertices: Point[],
  cx: number,
  cy: number,
  sizePx: number,
): Point[] {
  const scale = sizePx / 64;
  return vertices.map(([vx, vy]) => [
    cx + (vx - 32) * scale,
    cy + (vy - 32) * scale,
  ]);
}
