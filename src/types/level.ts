import { Point, Rect, ShapeKind } from './drawing';

export const LEVEL_SCHEMA_VERSION = 1;
export const DEFAULT_CANVAS_WIDTH = 360;
export const DEFAULT_CANVAS_HEIGHT = 420;

export type PuzzleType =
  | 'missing_part'
  | 'connect_repair'
  | 'draw_rescue'
  | 'think_differently';

export type Difficulty = 'easy' | 'medium' | 'hard' | 'expert';

export interface AnchorPoint {
  id: string;
  x: number;
  y: number;
  radius: number;
  label?: string;
  group?: string; // Matching terminal group for connect_repair (e.g. 'red', 'blue')
}

export interface InteractiveRegion {
  id: string;
  kind: 'target_zone' | 'permitted_zone' | 'forbidden_zone' | 'hazard' | 'safe_zone';
  rect: Rect;
  label?: string;
}

export interface ReferenceTemplate {
  id: string;
  points: Point[];
  isClosed?: boolean;
  tolerance?: number; // Max normalized Hausdorff/chamfer distance
}

export type ValidationStrategyType =
  | 'shape_in_zone'        // Draw a specific shape inside target_zone
  | 'template_match'       // Match reference template(s) with Hausdorff/Procrustes
  | 'connect_anchors'      // Connect required anchor pairs without hitting forbidden zones
  | 'region_coverage'      // Cover target region(s) with sufficient stroke presence
  | 'multi_stroke_parts'   // Multiple independent strokes each satisfying a sub-rule
  | 'physics_rescue';      // Deterministic 2D physics test (bridge, ramp, cover, barrier)

export interface ValidationRule {
  id: string;
  strategy: ValidationStrategyType;
  expectedShape?: ShapeKind | ShapeKind[];
  targetZone?: Rect;
  requiredAnchors?: [string, string][]; // Pairs of anchor IDs that must be connected
  minCoverage?: number; // 0..1 for region_coverage
  minLength?: number;
  maxLength?: number;
  minStrokes?: number;
  maxStrokes?: number;
  templates?: ReferenceTemplate[];
  mustBeClosed?: boolean;
  allowDirectionReverse?: boolean;
  acceptanceThreshold?: number; // 0..1, defaults to 0.62
  physicsConfig?: PhysicsPuzzleConfig;
}

export interface PhysicsPuzzleConfig {
  mode: 'bridge' | 'ramp' | 'cover' | 'barrier';
  actorStart: Point;
  actorRadius: number;
  goalZone: Rect;
  hazards: Rect[];
  platforms: Rect[];
  fallingObjects?: { start: Point; radius: number }[];
  gravity: number;
  maxSteps: number;
}

export interface HintConfig {
  clueText: string;             // Stage 1: General contextual clue
  highlightZone: Rect;          // Stage 2: Relevant puzzle region
  guidePoints: Point[];         // Stage 3: Partial outline / anchor guide
  solutionStrokes: Point[][];   // Stage 4: Full solution guide
}

export interface IllustrationElement {
  type:
    | 'rect'
    | 'rounded_rect'
    | 'circle'
    | 'ellipse'
    | 'line'
    | 'path'
    | 'arc'
    | 'face';
  x?: number;
  y?: number;
  cx?: number;
  cy?: number;
  x2?: number;
  y2?: number;
  width?: number;
  height?: number;
  r?: number;
  rx?: number;
  ry?: number;
  d?: string; // SVG-like path commands in logical canvas coords
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  dashed?: boolean;
  expression?: 'happy' | 'worried' | 'surprised' | 'determined' | 'sleepy';
  onlyOnComplete?: boolean;
  hideOnComplete?: boolean;
}

export interface SceneIllustration {
  id: string;
  backgroundColor: string;
  palette: string[];
  elements: IllustrationElement[];
  characterReaction: string; // Short funny/warm reaction on completion
}

export interface LevelDefinition {
  id: string;
  chapterId: string;
  order: number;
  puzzleType: PuzzleType;
  difficulty: Difficulty;
  title: string;
  objective: string;
  logicalWidth: number;
  logicalHeight: number;
  permittedBounds: Rect;
  forbiddenZones: Rect[];
  interactiveRegions: InteractiveRegion[];
  anchors: AnchorPoint[];
  validationRules: ValidationRule[];
  alternativeSolutions?: ValidationRule[];
  hints: HintConfig;
  scene: SceneIllustration;
  completionAnimation: 'morph' | 'sparkle' | 'bounce' | 'flow' | 'celebrate';
  starsReward: number;
  accessibilityDescription: string;
  schemaVersion: number;
}

export interface ChapterDefinition {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  accentColor: string;
  iconName: string;
  unlockStarsRequired: number;
}
