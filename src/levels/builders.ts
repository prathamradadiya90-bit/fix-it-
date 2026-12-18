import { Point, Rect, ShapeKind } from '@/types/drawing';
import {
  AnchorPoint,
  DEFAULT_CANVAS_HEIGHT,
  DEFAULT_CANVAS_WIDTH,
  Difficulty,
  IllustrationElement,
  LEVEL_SCHEMA_VERSION,
  LevelDefinition,
  PhysicsPuzzleConfig,
  ValidationRule,
} from '@/types/level';

export const INK_OUTLINE = '#23202A';

export function circlePoints(cx: number, cy: number, r: number, steps = 28): Point[] {
  const pts: Point[] = [];
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    pts.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r });
  }
  return pts;
}

export function ellipsePoints(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  steps = 28
): Point[] {
  const pts: Point[] = [];
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    pts.push({ x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry });
  }
  return pts;
}

export function arcPoints(
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number,
  steps = 20
): Point[] {
  const pts: Point[] = [];
  for (let i = 0; i <= steps; i++) {
    const deg = startDeg + ((endDeg - startDeg) * i) / steps;
    const rad = (deg * Math.PI) / 180;
    pts.push({ x: cx + Math.cos(rad) * r, y: cy + Math.sin(rad) * r });
  }
  return pts;
}

export function linePoints(x1: number, y1: number, x2: number, y2: number, steps = 10): Point[] {
  const pts: Point[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    pts.push({ x: x1 + (x2 - x1) * t, y: y1 + (y2 - y1) * t });
  }
  return pts;
}

export function rectPoints(x: number, y: number, w: number, h: number): Point[] {
  return [
    ...linePoints(x, y, x + w, y, 6),
    ...linePoints(x + w, y, x + w, y + h, 6).slice(1),
    ...linePoints(x + w, y + h, x, y + h, 6).slice(1),
    ...linePoints(x, y + h, x, y, 6).slice(1),
  ];
}

export function trianglePoints(
  p1: Point,
  p2: Point,
  p3: Point
): Point[] {
  return [
    ...linePoints(p1.x, p1.y, p2.x, p2.y, 6),
    ...linePoints(p2.x, p2.y, p3.x, p3.y, 6).slice(1),
    ...linePoints(p3.x, p3.y, p1.x, p1.y, 6).slice(1),
  ];
}

export interface MissingPartSpec {
  id: string;
  chapterId: string;
  order: number;
  difficulty: Difficulty;
  title: string;
  objective: string;
  targetZone: Rect;
  expectedShape: ShapeKind | ShapeKind[];
  mustBeClosed?: boolean;
  minStrokes?: number;
  solutionStrokes: Point[][];
  clueText: string;
  bgColor: string;
  elements: IllustrationElement[];
  reaction: string;
  accessibilityDescription: string;
  forbiddenZones?: Rect[];
}

export function buildMissingPartLevel(spec: MissingPartSpec): LevelDefinition {
  const isMulti = (spec.minStrokes ?? 1) > 1;
  const rules: ValidationRule[] = isMulti
    ? [
        {
          id: `${spec.id}-multi`,
          strategy: 'multi_stroke_parts',
          targetZone: spec.targetZone,
          expectedShape: spec.expectedShape,
          minStrokes: spec.minStrokes,
          minLength: 16,
        },
      ]
    : [
        {
          id: `${spec.id}-shape`,
          strategy: 'shape_in_zone',
          targetZone: spec.targetZone,
          expectedShape: spec.expectedShape,
          mustBeClosed: spec.mustBeClosed,
          acceptanceThreshold: 0.58,
        },
        {
          id: `${spec.id}-tpl`,
          strategy: 'template_match',
          targetZone: spec.targetZone,
          templates: [
            {
              id: `${spec.id}-t0`,
              points: spec.solutionStrokes[0],
              isClosed: spec.mustBeClosed,
              tolerance: 0.25,
            },
          ],
        },
      ];

  return {
    id: spec.id,
    chapterId: spec.chapterId,
    order: spec.order,
    puzzleType: 'missing_part',
    difficulty: spec.difficulty,
    title: spec.title,
    objective: spec.objective,
    logicalWidth: DEFAULT_CANVAS_WIDTH,
    logicalHeight: DEFAULT_CANVAS_HEIGHT,
    permittedBounds: { x: 10, y: 10, width: 340, height: 400 },
    forbiddenZones: spec.forbiddenZones ?? [],
    interactiveRegions: [
      { id: 'target', kind: 'target_zone', rect: spec.targetZone },
    ],
    anchors: [],
    validationRules: rules,
    hints: {
      clueText: spec.clueText,
      highlightZone: spec.targetZone,
      guidePoints: spec.solutionStrokes[0],
      solutionStrokes: spec.solutionStrokes,
    },
    scene: {
      id: `${spec.id}-scene`,
      backgroundColor: spec.bgColor,
      palette: ['#FFF9F0', '#23202A', '#FF7A59', '#3B9B96', '#F4A236'],
      elements: spec.elements,
      characterReaction: spec.reaction,
    },
    completionAnimation: 'sparkle',
    starsReward: spec.difficulty === 'easy' ? 2 : spec.difficulty === 'medium' ? 3 : 4,
    accessibilityDescription: spec.accessibilityDescription,
    schemaVersion: LEVEL_SCHEMA_VERSION,
  };
}

export interface ConnectRepairSpec {
  id: string;
  chapterId: string;
  order: number;
  difficulty: Difficulty;
  title: string;
  objective: string;
  anchors: AnchorPoint[];
  requiredPairs: [string, string][];
  forbiddenZones?: Rect[];
  solutionStrokes?: Point[][];
  clueText: string;
  bgColor: string;
  elements: IllustrationElement[];
  reaction: string;
  accessibilityDescription: string;
}

export function buildConnectRepairLevel(spec: ConnectRepairSpec): LevelDefinition {
  const solutionStrokes: Point[][] =
    spec.solutionStrokes ??
    spec.requiredPairs.map(([idA, idB]) => {
      const a = spec.anchors.find((p) => p.id === idA)!;
      const b = spec.anchors.find((p) => p.id === idB)!;
      return linePoints(a.x, a.y, b.x, b.y, 12);
    });

  const minX = Math.min(...spec.anchors.map((a) => a.x)) - 20;
  const minY = Math.min(...spec.anchors.map((a) => a.y)) - 20;
  const maxX = Math.max(...spec.anchors.map((a) => a.x)) + 20;
  const maxY = Math.max(...spec.anchors.map((a) => a.y)) + 20;

  return {
    id: spec.id,
    chapterId: spec.chapterId,
    order: spec.order,
    puzzleType: 'connect_repair',
    difficulty: spec.difficulty,
    title: spec.title,
    objective: spec.objective,
    logicalWidth: DEFAULT_CANVAS_WIDTH,
    logicalHeight: DEFAULT_CANVAS_HEIGHT,
    permittedBounds: { x: 10, y: 10, width: 340, height: 400 },
    forbiddenZones: spec.forbiddenZones ?? [],
    interactiveRegions: (spec.forbiddenZones ?? []).map((r, i) => ({
      id: `forbid-${i}`,
      kind: 'forbidden_zone',
      rect: r,
    })),
    anchors: spec.anchors,
    validationRules: [
      {
        id: `${spec.id}-connect`,
        strategy: 'connect_anchors',
        requiredAnchors: spec.requiredPairs,
      },
    ],
    hints: {
      clueText: spec.clueText,
      highlightZone: {
        x: Math.max(10, minX),
        y: Math.max(10, minY),
        width: Math.min(340, maxX - minX),
        height: Math.min(400, maxY - minY),
      },
      guidePoints: solutionStrokes[0],
      solutionStrokes,
    },
    scene: {
      id: `${spec.id}-scene`,
      backgroundColor: spec.bgColor,
      palette: ['#FFF9F0', '#23202A', '#3B9B96', '#F4A236', '#FF7A59'],
      elements: spec.elements,
      characterReaction: spec.reaction,
    },
    completionAnimation: 'flow',
    starsReward: spec.difficulty === 'easy' ? 2 : spec.difficulty === 'medium' ? 3 : 4,
    accessibilityDescription: spec.accessibilityDescription,
    schemaVersion: LEVEL_SCHEMA_VERSION,
  };
}

export interface DrawRescueSpec {
  id: string;
  chapterId: string;
  order: number;
  difficulty: Difficulty;
  title: string;
  objective: string;
  physicsConfig: PhysicsPuzzleConfig;
  solutionStrokes: Point[][];
  highlightZone: Rect;
  clueText: string;
  bgColor: string;
  elements: IllustrationElement[];
  reaction: string;
  accessibilityDescription: string;
  forbiddenZones?: Rect[];
}

export function buildDrawRescueLevel(spec: DrawRescueSpec): LevelDefinition {
  return {
    id: spec.id,
    chapterId: spec.chapterId,
    order: spec.order,
    puzzleType: 'draw_rescue',
    difficulty: spec.difficulty,
    title: spec.title,
    objective: spec.objective,
    logicalWidth: DEFAULT_CANVAS_WIDTH,
    logicalHeight: DEFAULT_CANVAS_HEIGHT,
    permittedBounds: { x: 10, y: 10, width: 340, height: 400 },
    forbiddenZones: spec.forbiddenZones ?? [],
    interactiveRegions: [
      { id: 'goal', kind: 'safe_zone', rect: spec.physicsConfig.goalZone },
      ...spec.physicsConfig.hazards.map((h, i) => ({
        id: `hazard-${i}`,
        kind: 'hazard' as const,
        rect: h,
      })),
    ],
    anchors: [],
    validationRules: [
      {
        id: `${spec.id}-physics`,
        strategy: 'physics_rescue',
        physicsConfig: spec.physicsConfig,
      },
    ],
    hints: {
      clueText: spec.clueText,
      highlightZone: spec.highlightZone,
      guidePoints: spec.solutionStrokes[0],
      solutionStrokes: spec.solutionStrokes,
    },
    scene: {
      id: `${spec.id}-scene`,
      backgroundColor: spec.bgColor,
      palette: ['#FFF9F0', '#23202A', '#5B7CFA', '#3B9B96', '#FF7A59'],
      elements: spec.elements,
      characterReaction: spec.reaction,
    },
    completionAnimation: 'bounce',
    starsReward: spec.difficulty === 'easy' ? 2 : spec.difficulty === 'medium' ? 3 : 4,
    accessibilityDescription: spec.accessibilityDescription,
    schemaVersion: LEVEL_SCHEMA_VERSION,
  };
}

export interface ThinkDifferentlySpec {
  id: string;
  chapterId: string;
  order: number;
  difficulty: Difficulty;
  title: string;
  objective: string;
  targetZone: Rect;
  rules: ValidationRule[];
  solutionStrokes: Point[][];
  clueText: string;
  bgColor: string;
  elements: IllustrationElement[];
  reaction: string;
  accessibilityDescription: string;
  forbiddenZones?: Rect[];
  anchors?: AnchorPoint[];
}

export function buildThinkDifferentlyLevel(
  spec: ThinkDifferentlySpec
): LevelDefinition {
  return {
    id: spec.id,
    chapterId: spec.chapterId,
    order: spec.order,
    puzzleType: 'think_differently',
    difficulty: spec.difficulty,
    title: spec.title,
    objective: spec.objective,
    logicalWidth: DEFAULT_CANVAS_WIDTH,
    logicalHeight: DEFAULT_CANVAS_HEIGHT,
    permittedBounds: { x: 10, y: 10, width: 340, height: 400 },
    forbiddenZones: spec.forbiddenZones ?? [],
    interactiveRegions: [
      { id: 'target', kind: 'target_zone', rect: spec.targetZone },
    ],
    anchors: spec.anchors ?? [],
    validationRules: spec.rules,
    hints: {
      clueText: spec.clueText,
      highlightZone: spec.targetZone,
      guidePoints: spec.solutionStrokes[0],
      solutionStrokes: spec.solutionStrokes,
    },
    scene: {
      id: `${spec.id}-scene`,
      backgroundColor: spec.bgColor,
      palette: ['#FFF9F0', '#23202A', '#845EC2', '#F4A236', '#3B9B96'],
      elements: spec.elements,
      characterReaction: spec.reaction,
    },
    completionAnimation: 'celebrate',
    starsReward: spec.difficulty === 'easy' ? 2 : spec.difficulty === 'medium' ? 3 : 4,
    accessibilityDescription: spec.accessibilityDescription,
    schemaVersion: LEVEL_SCHEMA_VERSION,
  };
}
