import {
  NormalizedStroke,
  Point,
  Rect,
  ShapeKind,
  Stroke,
  ValidationFeedback,
} from '@/types/drawing';
import { AnchorPoint, LevelDefinition, ValidationRule } from '@/types/level';
import {
  chamferDistance,
  distance,
  normalizeToUnitSquare,
  pointInRect,
  pointToPolylineDistance,
  polylineIntersectsRect,
  resamplePoints,
} from './geometry';
import { classifyShape, normalizeStroke } from './shapeRecognizer';
import { simulateRescuePhysics } from '@/engine/physics/rescuePhysics';

const MIN_STROKE_LENGTH = 14;
const BOUNDS_TOLERANCE = 14;

function rectOverlapRatio(
  points: Point[],
  zone: Rect,
  padding = 14
): number {
  if (points.length === 0) return 0;
  let inside = 0;
  for (const p of points) {
    if (pointInRect(p, zone, padding)) inside++;
  }
  return inside / points.length;
}

function shapeMatches(
  detected: ShapeKind,
  expected: ShapeKind | ShapeKind[]
): boolean {
  const list = Array.isArray(expected) ? expected : [expected];
  if (list.includes(detected)) return true;
  // Natural hand-drawn equivalences
  if (list.includes('circle') && detected === 'ellipse') return true;
  if (list.includes('ellipse') && detected === 'circle') return true;
  if (list.includes('curve') && (detected === 'arc' || detected === 'open_path')) return true;
  if (list.includes('arc') && detected === 'curve') return true;
  if (list.includes('polygon') && (detected === 'rectangle' || detected === 'triangle')) {
    return true;
  }
  return false;
}

function strokeConnectsAnchors(
  stroke: NormalizedStroke,
  a: AnchorPoint,
  b: AnchorPoint
): boolean {
  const tolA = Math.max(a.radius + 16, 28);
  const tolB = Math.max(b.radius + 16, 28);

  const dStartA = distance(stroke.startPoint, a);
  const dEndB = distance(stroke.endPoint, b);
  const dStartB = distance(stroke.startPoint, b);
  const dEndA = distance(stroke.endPoint, a);

  const forward = dStartA <= tolA && dEndB <= tolB;
  const reverse = dStartB <= tolB && dEndA <= tolA;
  if (forward || reverse) return true;

  // Also check if the polyline passes through both anchors
  const passesA = pointToPolylineDistance(a, stroke.points) <= tolA;
  const passesB = pointToPolylineDistance(b, stroke.points) <= tolB;
  return passesA && passesB;
}

function evaluateRule(
  strokes: NormalizedStroke[],
  rule: ValidationRule,
  level: LevelDefinition
): ValidationFeedback {
  const threshold = rule.acceptanceThreshold ?? 0.6;

  if (rule.minStrokes !== undefined && strokes.length < rule.minStrokes) {
    return {
      isValid: false,
      score: strokes.length / rule.minStrokes,
      reasonCode: 'WRONG_STROKE_COUNT',
      message: `Draw at least ${rule.minStrokes} separate lines or parts.`,
      hintRegion: rule.targetZone ?? level.hints.highlightZone,
    };
  }
  if (rule.maxStrokes !== undefined && strokes.length > rule.maxStrokes) {
    return {
      isValid: false,
      score: 0.4,
      reasonCode: 'WRONG_STROKE_COUNT',
      message: `Try solving it with ${rule.maxStrokes} or fewer strokes.`,
      hintRegion: rule.targetZone ?? level.hints.highlightZone,
    };
  }

  switch (rule.strategy) {
    case 'shape_in_zone': {
      const zone = rule.targetZone ?? level.permittedBounds;
      let bestScore = 0;
      for (const stroke of strokes) {
        if (rule.minLength && stroke.length < rule.minLength) continue;
        if (rule.maxLength && stroke.length > rule.maxLength) continue;
        if (rule.mustBeClosed && !stroke.isClosed) continue;

        const overlap = rectOverlapRatio(stroke.points, zone, 16);
        const cls = classifyShape(stroke);
        const kindOk = rule.expectedShape
          ? shapeMatches(cls.kind, rule.expectedShape)
          : true;

        const shapeScore = kindOk ? Math.max(0.65, cls.confidence) : 0.25;
        const combined = overlap * 0.5 + shapeScore * 0.5;
        if (combined > bestScore) bestScore = combined;

        if (overlap >= 0.62 && kindOk && combined >= threshold) {
          return {
            isValid: true,
            score: combined,
            matchedRuleId: rule.id,
            reasonCode: 'VALID',
            message: 'Great fix!',
          };
        }
      }
      return {
        isValid: false,
        score: bestScore,
        reasonCode: bestScore < 0.35 ? 'OUT_OF_BOUNDS' : 'WRONG_SHAPE',
        message:
          bestScore < 0.35
            ? 'Try drawing inside the highlighted repair area.'
            : 'Almost! Adjust the shape slightly to fit the missing part.',
        hintRegion: zone,
      };
    }

    case 'template_match': {
      const templates = rule.templates ?? [];
      if (templates.length === 0) {
        return {
          isValid: false,
          score: 0,
          reasonCode: 'WRONG_SHAPE',
          message: 'No template configured.',
        };
      }
      const allowReverse = rule.allowDirectionReverse ?? true;
      let bestScore = 0;

      for (const stroke of strokes) {
        if (rule.minLength && stroke.length < rule.minLength) continue;
        if (rule.mustBeClosed && !stroke.isClosed) continue;

        if (rule.targetZone) {
          const overlap = rectOverlapRatio(stroke.points, rule.targetZone, 18);
          if (overlap < 0.5) continue;
        }

        const normStroke = normalizeToUnitSquare(resamplePoints(stroke.points, 32));
        for (const tpl of templates) {
          const normTpl = normalizeToUnitSquare(resamplePoints(tpl.points, 32));
          const distFwd = chamferDistance(normStroke, normTpl);
          const distRev = allowReverse
            ? chamferDistance(normStroke, normTpl.slice().reverse())
            : Infinity;
          const minDist = Math.min(distFwd, distRev);
          const tol = tpl.tolerance ?? 0.22;
          const score = Math.max(0, Math.min(1, 1 - minDist / (tol * 2)));
          if (score > bestScore) bestScore = score;

          if (minDist <= tol) {
            return {
              isValid: true,
              score: Math.max(score, threshold),
              matchedRuleId: rule.id,
              reasonCode: 'VALID',
              message: 'Spot on!',
            };
          }
        }
      }

      return {
        isValid: false,
        score: bestScore,
        reasonCode: 'WRONG_SHAPE',
        message: 'Close! Try following the shape of the missing piece a little more.',
        hintRegion: rule.targetZone ?? level.hints.highlightZone,
      };
    }

    case 'connect_anchors': {
      const pairs = rule.requiredAnchors ?? [];
      if (pairs.length === 0) {
        return {
          isValid: false,
          score: 0,
          reasonCode: 'ANCHORS_NOT_CONNECTED',
          message: 'No connection points found.',
        };
      }

      const anchorMap = new Map<string, AnchorPoint>();
      for (const a of level.anchors) anchorMap.set(a.id, a);

      // Prevent wrong cross-group connections (e.g., connecting red terminal to blue terminal)
      for (const stroke of strokes) {
        const touchedAnchors = level.anchors.filter(
          (a) =>
            distance(stroke.startPoint, a) <= Math.max(a.radius + 16, 28) ||
            distance(stroke.endPoint, a) <= Math.max(a.radius + 16, 28)
        );
        const groups = new Set(
          touchedAnchors.map((a) => a.group).filter((g): g is string => Boolean(g))
        );
        if (groups.size > 1) {
          return {
            isValid: false,
            score: 0.2,
            reasonCode: 'WRONG_ANCHOR_PAIR',
            message: 'Careful! Connect matching terminals of the same color or group.',
            hintRegion: level.hints.highlightZone,
          };
        }
      }

      let connectedCount = 0;
      for (const [idA, idB] of pairs) {
        const a = anchorMap.get(idA);
        const b = anchorMap.get(idB);
        if (!a || !b) continue;
        const ok = strokes.some((s) => strokeConnectsAnchors(s, a, b));
        if (ok) connectedCount++;
      }

      const score = connectedCount / pairs.length;
      if (connectedCount === pairs.length) {
        return {
          isValid: true,
          score: 1,
          matchedRuleId: rule.id,
          reasonCode: 'VALID',
          message: 'Connection restored!',
        };
      }

      return {
        isValid: false,
        score,
        reasonCode: 'ANCHORS_NOT_CONNECTED',
        message: 'Connect all matching anchor points cleanly.',
        hintRegion: level.hints.highlightZone,
      };
    }

    case 'region_coverage': {
      const zone = rule.targetZone ?? level.permittedBounds;
      const minCov = rule.minCoverage ?? 0.55;
      const cols = 6;
      const rows = 4;
      const hitThreshold = Math.max(zone.width / cols, zone.height / rows) * 0.75;
      let covered = 0;
      const totalCells = cols * rows;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const sample: Point = {
            x: zone.x + ((c + 0.5) / cols) * zone.width,
            y: zone.y + ((r + 0.5) / rows) * zone.height,
          };
          const isHit = strokes.some(
            (s) => pointToPolylineDistance(sample, s.points) <= hitThreshold
          );
          if (isHit) covered++;
        }
      }

      const coverage = covered / totalCells;
      if (coverage >= minCov) {
        return {
          isValid: true,
          score: Math.min(1, coverage / minCov),
          matchedRuleId: rule.id,
          reasonCode: 'VALID',
          message: 'Covered nicely!',
        };
      }

      return {
        isValid: false,
        score: coverage / minCov,
        reasonCode: 'INSUFFICIENT_COVERAGE',
        message: 'Fill in a bit more of the target area.',
        hintRegion: zone,
      };
    }

    case 'multi_stroke_parts': {
      const minCount = rule.minStrokes ?? 2;
      const zone = rule.targetZone ?? level.permittedBounds;
      const validStrokes = strokes.filter((s) => {
        if (s.length < (rule.minLength ?? 16)) return false;
        const overlap = rectOverlapRatio(s.points, zone, 18);
        if (overlap < 0.55) return false;
        if (rule.expectedShape) {
          const cls = classifyShape(s);
          return shapeMatches(cls.kind, rule.expectedShape);
        }
        return true;
      });

      const score = Math.min(1, validStrokes.length / minCount);
      if (validStrokes.length >= minCount) {
        return {
          isValid: true,
          score: 1,
          matchedRuleId: rule.id,
          reasonCode: 'VALID',
          message: 'All parts in place!',
        };
      }

      return {
        isValid: false,
        score,
        reasonCode: 'WRONG_STROKE_COUNT',
        message: `Draw ${minCount} parts inside the repair area (${validStrokes.length}/${minCount} ready).`,
        hintRegion: zone,
      };
    }

    case 'physics_rescue': {
      if (!rule.physicsConfig) {
        return {
          isValid: false,
          score: 0,
          reasonCode: 'PHYSICS_FAILED',
          message: 'Physics config missing.',
        };
      }
      const sim = simulateRescuePhysics(
        strokes,
        rule.physicsConfig,
        level.logicalHeight
      );
      if (sim.success) {
        return {
          isValid: true,
          score: 1,
          matchedRuleId: rule.id,
          reasonCode: 'VALID',
          message: sim.reason,
        };
      }
      return {
        isValid: false,
        score: 0.35,
        reasonCode: 'PHYSICS_FAILED',
        message: sim.reason,
        hintRegion: level.hints.highlightZone,
      };
    }
  }
}

export function validateDrawing(
  rawStrokes: Stroke[],
  level: LevelDefinition
): ValidationFeedback {
  if (!rawStrokes || rawStrokes.length === 0) {
    return {
      isValid: false,
      score: 0,
      reasonCode: 'EMPTY_DRAWING',
      message: 'Draw on the scene to fix the puzzle!',
    };
  }

  // Filter out accidental zero-length taps
  const normalized = rawStrokes
    .map((s) => normalizeStroke(s))
    .filter((s) => s.rawPoints.length >= 2 && s.length >= MIN_STROKE_LENGTH);

  if (normalized.length === 0) {
    return {
      isValid: false,
      score: 0,
      reasonCode: 'TAP_TOO_SHORT',
      message: 'Try drawing a full stroke instead of a quick tap.',
    };
  }

  // Check forbidden zones
  for (const stroke of normalized) {
    for (const forbidden of level.forbiddenZones) {
      if (polylineIntersectsRect(stroke.points, forbidden)) {
        return {
          isValid: false,
          score: 0.15,
          reasonCode: 'HIT_FORBIDDEN_ZONE',
          message: 'Careful! Avoid drawing over the protected or hazard area.',
          hintRegion: forbidden,
        };
      }
    }
  }

  // Check permitted bounds (at least 60% of each stroke's points should be within permittedBounds + tolerance)
  for (const stroke of normalized) {
    const insideRatio = rectOverlapRatio(
      stroke.points,
      level.permittedBounds,
      BOUNDS_TOLERANCE
    );
    if (insideRatio < 0.55) {
      return {
        isValid: false,
        score: 0.2,
        reasonCode: 'OUT_OF_BOUNDS',
        message: 'Keep your drawing inside the puzzle workspace.',
        hintRegion: level.permittedBounds,
      };
    }
  }

  // Evaluate primary rules + alternative solutions
  const allCandidateRules = [
    ...level.validationRules,
    ...(level.alternativeSolutions ?? []),
  ];

  let bestFailure: ValidationFeedback | null = null;
  for (const rule of allCandidateRules) {
    const result = evaluateRule(normalized, rule, level);
    if (result.isValid) {
      return result;
    }
    if (!bestFailure || result.score > bestFailure.score) {
      bestFailure = result;
    }
  }

  return (
    bestFailure ?? {
      isValid: false,
      score: 0,
      reasonCode: 'WRONG_SHAPE',
      message: 'Not quite! Try a different shape or check a hint.',
      hintRegion: level.hints.highlightZone,
    }
  );
}
