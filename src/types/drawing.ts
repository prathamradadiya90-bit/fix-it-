/**
 * Core geometric and stroke types for the offline drawing engine.
 * All coordinates are expressed in the logical canvas coordinate system
 * (independent of device pixel density or screen dimensions).
 */

export interface Point {
  x: number;
  y: number;
  t?: number; // Optional timestamp in ms for velocity/smoothing diagnostics
}

export interface BoundingBox {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
  width: number;
  height: number;
  centerX: number;
  centerY: number;
}

export interface Stroke {
  id: string;
  points: Point[];
  color?: string;
  width?: number;
}

export interface NormalizedStroke {
  id: string;
  rawPoints: Point[];
  points: Point[]; // Deduplicated, smoothed, and resampled points
  length: number;
  bbox: BoundingBox;
  isClosed: boolean;
  startPoint: Point;
  endPoint: Point;
}

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface CircleArea {
  cx: number;
  cy: number;
  r: number;
}

export type ShapeKind =
  | 'line'
  | 'curve'
  | 'circle'
  | 'ellipse'
  | 'rectangle'
  | 'polygon'
  | 'open_path'
  | 'arc'
  | 'v_shape'
  | 'u_shape'
  | 'l_shape'
  | 'triangle';

export interface ShapeClassification {
  kind: ShapeKind;
  confidence: number; // 0..1
  circularity: number; // 0..1
  straightness: number; // 0..1
  aspectRatio: number;
  isClosed: boolean;
  cornerCount: number;
}

export interface ValidationFeedback {
  isValid: boolean;
  score: number; // 0..1
  matchedRuleId?: string;
  reasonCode:
    | 'VALID'
    | 'EMPTY_DRAWING'
    | 'TAP_TOO_SHORT'
    | 'OUT_OF_BOUNDS'
    | 'HIT_FORBIDDEN_ZONE'
    | 'ANCHORS_NOT_CONNECTED'
    | 'WRONG_ANCHOR_PAIR'
    | 'WRONG_SHAPE'
    | 'INSUFFICIENT_COVERAGE'
    | 'WRONG_STROKE_COUNT'
    | 'PHYSICS_FAILED';
  message: string;
  hintRegion?: Rect;
}
