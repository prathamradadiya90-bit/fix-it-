import { BoundingBox, Point, Rect } from '@/types/drawing';

export const EPSILON = 1e-6;

export function distance(a: Point, b: Point): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.hypot(dx, dy);
}

export function pointToSegmentDistance(p: Point, a: Point, b: Point): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < EPSILON) {
    return distance(p, a);
  }
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / lenSq));
  const projX = a.x + t * dx;
  const projY = a.y + t * dy;
  return Math.hypot(p.x - projX, p.y - projY);
}

export function pointToPolylineDistance(p: Point, poly: Point[]): number {
  if (poly.length === 0) return Infinity;
  if (poly.length === 1) return distance(p, poly[0]);
  let minD = Infinity;
  for (let i = 0; i < poly.length - 1; i++) {
    const d = pointToSegmentDistance(p, poly[i], poly[i + 1]);
    if (d < minD) minD = d;
  }
  return minD;
}

function ccw(a: Point, b: Point, c: Point): number {
  return (c.y - a.y) * (b.x - a.x) - (b.y - a.y) * (c.x - a.x);
}

export function segmentsIntersect(a1: Point, a2: Point, b1: Point, b2: Point): boolean {
  const d1 = ccw(b1, b2, a1);
  const d2 = ccw(b1, b2, a2);
  const d3 = ccw(a1, a2, b1);
  const d4 = ccw(a1, a2, b2);

  if (((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))) {
    return true;
  }

  // Collinear overlap check
  const onSeg = (p: Point, q: Point, r: Point) =>
    q.x <= Math.max(p.x, r.x) + EPSILON &&
    q.x >= Math.min(p.x, r.x) - EPSILON &&
    q.y <= Math.max(p.y, r.y) + EPSILON &&
    q.y >= Math.min(p.y, r.y) - EPSILON;

  if (Math.abs(d1) < EPSILON && onSeg(b1, a1, b2)) return true;
  if (Math.abs(d2) < EPSILON && onSeg(b1, a2, b2)) return true;
  if (Math.abs(d3) < EPSILON && onSeg(a1, b1, a2)) return true;
  if (Math.abs(d4) < EPSILON && onSeg(a1, b2, a2)) return true;

  return false;
}

export function pointInRect(p: Point, rect: Rect, padding = 0): boolean {
  return (
    p.x >= rect.x - padding &&
    p.x <= rect.x + rect.width + padding &&
    p.y >= rect.y - padding &&
    p.y <= rect.y + rect.height + padding
  );
}

export function segmentIntersectsRect(a: Point, b: Point, rect: Rect): boolean {
  if (pointInRect(a, rect) || pointInRect(b, rect)) {
    return true;
  }
  const tl: Point = { x: rect.x, y: rect.y };
  const tr: Point = { x: rect.x + rect.width, y: rect.y };
  const br: Point = { x: rect.x + rect.width, y: rect.y + rect.height };
  const bl: Point = { x: rect.x, y: rect.y + rect.height };

  return (
    segmentsIntersect(a, b, tl, tr) ||
    segmentsIntersect(a, b, tr, br) ||
    segmentsIntersect(a, b, br, bl) ||
    segmentsIntersect(a, b, bl, tl)
  );
}

export function polylineIntersectsRect(points: Point[], rect: Rect): boolean {
  if (points.length === 0) return false;
  if (points.length === 1) return pointInRect(points[0], rect);
  for (let i = 0; i < points.length - 1; i++) {
    if (segmentIntersectsRect(points[i], points[i + 1], rect)) {
      return true;
    }
  }
  return false;
}

export function computeBoundingBox(points: Point[]): BoundingBox {
  if (points.length === 0) {
    return {
      minX: 0,
      minY: 0,
      maxX: 0,
      maxY: 0,
      width: 0,
      height: 0,
      centerX: 0,
      centerY: 0,
    };
  }
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const p of points) {
    if (p.x < minX) minX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.x > maxX) maxX = p.x;
    if (p.y > maxY) maxY = p.y;
  }
  const width = maxX - minX;
  const height = maxY - minY;
  return {
    minX,
    minY,
    maxX,
    maxY,
    width,
    height,
    centerX: minX + width / 2,
    centerY: minY + height / 2,
  };
}

export function computePolylineLength(points: Point[]): number {
  let len = 0;
  for (let i = 1; i < points.length; i++) {
    len += distance(points[i - 1], points[i]);
  }
  return len;
}

export function deduplicatePoints(points: Point[], minDistance = 2.0): Point[] {
  if (points.length <= 1) return points.slice();
  const result: Point[] = [points[0]];
  for (let i = 1; i < points.length; i++) {
    const last = result[result.length - 1];
    if (distance(last, points[i]) >= minDistance || i === points.length - 1) {
      result.push(points[i]);
    }
  }
  return result;
}

/**
 * Chaikin corner-cutting smoothing while preserving start and end points.
 */
export function smoothStroke(points: Point[], iterations = 2): Point[] {
  if (points.length <= 2) return points.slice();
  let current = points.slice();
  for (let iter = 0; iter < iterations; iter++) {
    const next: Point[] = [current[0]];
    for (let i = 0; i < current.length - 1; i++) {
      const p0 = current[i];
      const p1 = current[i + 1];
      next.push({
        x: 0.75 * p0.x + 0.25 * p1.x,
        y: 0.75 * p0.y + 0.25 * p1.y,
      });
      next.push({
        x: 0.25 * p0.x + 0.75 * p1.x,
        y: 0.25 * p0.y + 0.75 * p1.y,
      });
    }
    next.push(current[current.length - 1]);
    current = next;
  }
  return current;
}

/**
 * Uniformly resamples a polyline into `targetCount` equidistant points.
 */
export function resamplePoints(points: Point[], targetCount = 48): Point[] {
  if (points.length === 0) return [];
  if (points.length === 1 || targetCount <= 1) return [points[0]];

  const totalLength = computePolylineLength(points);
  if (totalLength < EPSILON) {
    return Array.from({ length: targetCount }, () => ({ ...points[0] }));
  }

  const interval = totalLength / (targetCount - 1);
  const resampled: Point[] = [{ ...points[0] }];
  let accumulated = 0;
  const src = points.map((p) => ({ ...p }));

  let i = 1;
  while (i < src.length) {
    const d = distance(src[i - 1], src[i]);
    if (accumulated + d >= interval) {
      const t = (interval - accumulated) / d;
      const nx = src[i - 1].x + t * (src[i].x - src[i - 1].x);
      const ny = src[i - 1].y + t * (src[i].y - src[i - 1].y);
      const np: Point = { x: nx, y: ny };
      resampled.push(np);
      src.splice(i, 0, np);
      accumulated = 0;
      i++;
    } else {
      accumulated += d;
      i++;
    }
  }

  while (resampled.length < targetCount) {
    resampled.push({ ...points[points.length - 1] });
  }
  if (resampled.length > targetCount) {
    resampled.length = targetCount;
  }
  return resampled;
}

/**
 * Normalizes points into a [-0.5, 0.5] x [-0.5, 0.5] box preserving aspect ratio.
 */
export function normalizeToUnitSquare(points: Point[]): Point[] {
  if (points.length === 0) return [];
  const bbox = computeBoundingBox(points);
  const scale = Math.max(bbox.width, bbox.height, EPSILON);
  return points.map((p) => ({
    x: (p.x - bbox.centerX) / scale,
    y: (p.y - bbox.centerY) / scale,
  }));
}

export function directedHausdorffDistance(a: Point[], b: Point[]): number {
  if (a.length === 0 || b.length === 0) return Infinity;
  let maxMin = 0;
  for (const pa of a) {
    let minD = Infinity;
    for (const pb of b) {
      const d = distance(pa, pb);
      if (d < minD) minD = d;
    }
    if (minD > maxMin) maxMin = minD;
  }
  return maxMin;
}

export function symmetricHausdorffDistance(a: Point[], b: Point[]): number {
  return Math.max(directedHausdorffDistance(a, b), directedHausdorffDistance(b, a));
}

export function chamferDistance(a: Point[], b: Point[]): number {
  if (a.length === 0 || b.length === 0) return Infinity;
  const avgDist = (src: Point[], dst: Point[]) => {
    let sum = 0;
    for (const p of src) {
      let minD = Infinity;
      for (const q of dst) {
        const d = distance(p, q);
        if (d < minD) minD = d;
      }
      sum += minD;
    }
    return sum / src.length;
  };
  return (avgDist(a, b) + avgDist(b, a)) / 2;
}

/**
 * Converts a screen-space touch coordinate into logical canvas coordinates.
 */
export function toLogicalCoordinates(
  screenX: number,
  screenY: number,
  canvasWidth: number,
  canvasHeight: number,
  logicalWidth: number,
  logicalHeight: number
): Point {
  const safeW = Math.max(canvasWidth, 1);
  const safeH = Math.max(canvasHeight, 1);
  return {
    x: (screenX / safeW) * logicalWidth,
    y: (screenY / safeH) * logicalHeight,
  };
}

/**
 * Ramer-Douglas-Peucker polyline simplification for corner detection.
 */
export function rdpSimplify(points: Point[], epsilon: number): Point[] {
  if (points.length <= 2) return points.slice();
  const first = points[0];
  const last = points[points.length - 1];
  let maxDist = 0;
  let index = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const d = pointToSegmentDistance(points[i], first, last);
    if (d > maxDist) {
      maxDist = d;
      index = i;
    }
  }
  if (maxDist > epsilon) {
    const left = rdpSimplify(points.slice(0, index + 1), epsilon);
    const right = rdpSimplify(points.slice(index), epsilon);
    return left.slice(0, -1).concat(right);
  }
  return [first, last];
}
