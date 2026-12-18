import {
  NormalizedStroke,
  Point,
  ShapeClassification,
  ShapeKind,
  Stroke,
} from '@/types/drawing';
import {
  computeBoundingBox,
  computePolylineLength,
  deduplicatePoints,
  distance,
  EPSILON,
  pointToSegmentDistance,
  rdpSimplify,
  resamplePoints,
  smoothStroke,
} from './geometry';

export function normalizeStroke(stroke: Stroke, resampleCount = 48): NormalizedStroke {
  const deduped = deduplicatePoints(stroke.points, 2.0);
  const smoothed = smoothStroke(deduped, 1);
  const resampled = resamplePoints(smoothed, resampleCount);
  const bbox = computeBoundingBox(resampled);
  const length = computePolylineLength(resampled);
  const startPoint = resampled[0] ?? { x: 0, y: 0 };
  const endPoint = resampled[resampled.length - 1] ?? { x: 0, y: 0 };
  const diag = Math.hypot(bbox.width, bbox.height);
  const endGap = distance(startPoint, endPoint);
  const isClosed =
    length > 24 &&
    diag > 12 &&
    (endGap <= Math.max(22, diag * 0.34) || endGap <= length * 0.16);

  return {
    id: stroke.id,
    rawPoints: stroke.points,
    points: resampled,
    length,
    bbox,
    isClosed,
    startPoint,
    endPoint,
  };
}

function computeStraightness(points: Point[], length: number): number {
  if (points.length < 2 || length < EPSILON) return 0;
  const start = points[0];
  const end = points[points.length - 1];
  const chord = distance(start, end);
  if (chord < EPSILON) return 0;

  const lengthRatio = Math.min(1, chord / length);
  let maxDev = 0;
  for (const p of points) {
    const d = pointToSegmentDistance(p, start, end);
    if (d > maxDev) maxDev = d;
  }
  const deviationPenalty = Math.max(0, 1 - (maxDev / Math.max(chord, 1)) * 2.2);
  return Math.max(0, Math.min(1, lengthRatio * 0.6 + deviationPenalty * 0.4));
}

function computeCircularity(points: Point[], bboxCenter: Point): number {
  if (points.length < 6) return 0;
  const radii = points.map((p) => distance(p, bboxCenter));
  const meanR = radii.reduce((acc, r) => acc + r, 0) / radii.length;
  if (meanR < 4) return 0;
  const variance =
    radii.reduce((acc, r) => acc + Math.pow(r - meanR, 2), 0) / radii.length;
  const stdDev = Math.sqrt(variance);
  const cv = stdDev / meanR; // Coefficient of variation
  return Math.max(0, Math.min(1, 1 - cv * 2.0));
}

function countCorners(points: Point[], diag: number, isClosed: boolean): number {
  const simplified = rdpSimplify(points, Math.max(4, diag * 0.05));
  if (simplified.length <= 2) return 0;
  let corners = 0;
  for (let i = 1; i < simplified.length - 1; i++) {
    const a = simplified[i - 1];
    const b = simplified[i];
    const c = simplified[i + 1];
    const v1x = b.x - a.x;
    const v1y = b.y - a.y;
    const v2x = c.x - b.x;
    const v2y = c.y - b.y;
    const m1 = Math.hypot(v1x, v1y);
    const m2 = Math.hypot(v2x, v2y);
    if (m1 > EPSILON && m2 > EPSILON) {
      const cosTheta = Math.max(-1, Math.min(1, (v1x * v2x + v1y * v2y) / (m1 * m2)));
      const angleDeg = (Math.acos(cosTheta) * 180) / Math.PI;
      if (angleDeg >= 50) {
        corners++;
      }
    }
  }
  if (isClosed && simplified.length >= 4) {
    const a = simplified[simplified.length - 2];
    const b = simplified[0];
    const c = simplified[1];
    const v1x = b.x - a.x;
    const v1y = b.y - a.y;
    const v2x = c.x - b.x;
    const v2y = c.y - b.y;
    const m1 = Math.hypot(v1x, v1y);
    const m2 = Math.hypot(v2x, v2y);
    if (m1 > EPSILON && m2 > EPSILON) {
      const cosTheta = Math.max(-1, Math.min(1, (v1x * v2x + v1y * v2y) / (m1 * m2)));
      const angleDeg = (Math.acos(cosTheta) * 180) / Math.PI;
      if (angleDeg >= 50) {
        corners++;
      }
    }
  }
  return corners;
}

function computePolygonArea(points: Point[]): number {
  if (points.length < 3) return 0;
  let area = 0;
  for (let i = 0; i < points.length; i++) {
    const p1 = points[i];
    const p2 = points[(i + 1) % points.length];
    area += p1.x * p2.y - p2.x * p1.y;
  }
  return Math.abs(area) / 2;
}

export function classifyShape(stroke: NormalizedStroke): ShapeClassification {
  const { points, length, bbox, isClosed } = stroke;
  const diag = Math.hypot(bbox.width, bbox.height);
  const aspectRatio =
    bbox.height > EPSILON ? bbox.width / bbox.height : bbox.width > EPSILON ? 10 : 1;

  const straightness = computeStraightness(points, length);
  const circularity = computeCircularity(points, {
    x: bbox.centerX,
    y: bbox.centerY,
  });
  const cornerCount = countCorners(points, diag, isClosed);
  const bboxArea = Math.max(bbox.width * bbox.height, EPSILON);
  const fillRatio = computePolygonArea(points) / bboxArea;

  let kind: ShapeKind = 'open_path';
  let confidence = 0.65;

  if (isClosed) {
    const isBalancedAspect = aspectRatio >= 0.58 && aspectRatio <= 1.72;
    if (circularity >= 0.8 && isBalancedAspect) {
      kind = 'circle';
      confidence = Math.min(1, 0.55 + circularity * 0.45);
    } else if (cornerCount >= 4 || (cornerCount === 3 && fillRatio >= 0.72)) {
      kind = 'rectangle';
      confidence = 0.82;
    } else if (circularity >= 0.62 && isBalancedAspect) {
      kind = 'circle';
      confidence = Math.min(1, 0.55 + circularity * 0.45);
    } else if (circularity >= 0.45 && cornerCount <= 3 && !isBalancedAspect) {
      kind = 'ellipse';
      confidence = Math.min(1, 0.55 + circularity * 0.4);
    } else if (cornerCount === 2 || cornerCount === 3) {
      kind = 'triangle';
      confidence = 0.78;
    } else if (circularity >= 0.52) {
      kind = isBalancedAspect ? 'circle' : 'ellipse';
      confidence = 0.68;
    } else {
      kind = 'polygon';
      confidence = 0.7;
    }
  } else {
    if (straightness >= 0.86) {
      kind = 'line';
      confidence = straightness;
    } else if (cornerCount === 1) {
      // Check V vs L
      const start = points[0];
      const end = points[points.length - 1];
      const mid = points[Math.floor(points.length / 2)];
      const dy1 = Math.abs(mid.y - start.y);
      const dy2 = Math.abs(end.y - mid.y);
      if (dy1 > 10 && dy2 > 10 && Math.sign(mid.y - start.y) !== Math.sign(end.y - mid.y)) {
        kind = 'v_shape';
      } else {
        kind = 'l_shape';
      }
      confidence = 0.75;
    } else if (cornerCount === 2) {
      kind = 'u_shape';
      confidence = 0.72;
    } else if (straightness >= 0.35) {
      kind = 'curve';
      confidence = 0.75;
    } else {
      kind = 'arc';
      confidence = 0.72;
    }
  }

  return {
    kind,
    confidence,
    circularity,
    straightness,
    aspectRatio,
    isClosed,
    cornerCount,
  };
}
