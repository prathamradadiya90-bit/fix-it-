import { NormalizedStroke, Point, Rect } from '@/types/drawing';
import { PhysicsPuzzleConfig } from '@/types/level';
import { distance, pointInRect } from '@/engine/drawing/geometry';

export interface PhysicsSimulationResult {
  success: boolean;
  reason: string;
  finalActorPos: Point;
  stepsSimulated: number;
}

const STROKE_COLLISION_RADIUS = 5;

function circleIntersectsRect(cx: number, cy: number, r: number, rect: Rect): boolean {
  const closestX = Math.max(rect.x, Math.min(cx, rect.x + rect.width));
  const closestY = Math.max(rect.y, Math.min(cy, rect.y + rect.height));
  return Math.hypot(cx - closestX, cy - closestY) <= r;
}

function findClosestStrokeSupport(
  cx: number,
  cy: number,
  r: number,
  strokes: NormalizedStroke[]
): { dist: number; nx: number; ny: number } | null {
  let bestDist = Infinity;
  let bestNx = 0;
  let bestNy = -1;

  for (const stroke of strokes) {
    const pts = stroke.points;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const lenSq = dx * dx + dy * dy;
      const t =
        lenSq > 1e-6
          ? Math.max(0, Math.min(1, ((cx - a.x) * dx + (cy - a.y) * dy) / lenSq))
          : 0;
      const px = a.x + t * dx;
      const py = a.y + t * dy;
      const d = Math.hypot(cx - px, cy - py);
      if (d <= r + STROKE_COLLISION_RADIUS && d < bestDist) {
        bestDist = d;
        if (d > 1e-4) {
          bestNx = (cx - px) / d;
          bestNy = (cy - py) / d;
        } else {
          // Normal perpendicular to segment pointing upward
          const segLen = Math.max(Math.hypot(dx, dy), 1);
          bestNx = -dy / segLen;
          bestNy = dx / segLen;
          if (bestNy > 0) {
            bestNx = -bestNx;
            bestNy = -bestNy;
          }
        }
      }
    }
  }

  if (bestDist === Infinity) return null;
  return { dist: bestDist, nx: bestNx, ny: bestNy };
}

export function simulateRescuePhysics(
  strokes: NormalizedStroke[],
  config: PhysicsPuzzleConfig,
  canvasHeight = 420
): PhysicsSimulationResult {
  if (strokes.length === 0) {
    return {
      success: false,
      reason: 'Draw a structure to help first.',
      finalActorPos: { ...config.actorStart },
      stepsSimulated: 0,
    };
  }

  if (config.mode === 'cover') {
    const objects = config.fallingObjects ?? [
      { start: { x: config.actorStart.x, y: 40 }, radius: 14 },
    ];
    let step = 0;
    const states = objects.map((o) => ({
      x: o.start.x,
      y: o.start.y,
      vy: 0,
      r: o.radius,
      stopped: false,
    }));

    for (step = 0; step < config.maxSteps; step++) {
      let allSettled = true;
      for (const obj of states) {
        if (obj.stopped) continue;
        allSettled = false;
        obj.vy += config.gravity;
        obj.y += obj.vy;

        // Check if blocked by player stroke
        const support = findClosestStrokeSupport(obj.x, obj.y, obj.r, strokes);
        if (support) {
          obj.stopped = true;
          continue;
        }

        // Check if it hit the protected actor/goal zone
        if (
          distance({ x: obj.x, y: obj.y }, config.actorStart) <=
            obj.r + config.actorRadius ||
          circleIntersectsRect(obj.x, obj.y, obj.r, config.goalZone)
        ) {
          return {
            success: false,
            reason: 'The falling hazard reached the character! Draw a wider cover above.',
            finalActorPos: { ...config.actorStart },
            stepsSimulated: step + 1,
          };
        }

        if (obj.y > canvasHeight + 20) {
          obj.stopped = true;
        }
      }
      if (allSettled) break;
    }

    // Ensure at least one stroke is actually above the actor to act as a cover
    const hasCoverAbove = strokes.some((s) =>
      s.points.some((p) => p.y < config.actorStart.y)
    );
    if (!hasCoverAbove) {
      return {
        success: false,
        reason: 'Draw the protective cover above the character.',
        finalActorPos: { ...config.actorStart },
        stepsSimulated: step,
      };
    }

    return {
      success: true,
      reason: 'Protected!',
      finalActorPos: { ...config.actorStart },
      stepsSimulated: step,
    };
  }

  // Bridge, ramp, or barrier mode: simulate actor moving toward goalZone
  let x = config.actorStart.x;
  let y = config.actorStart.y;
  const r = config.actorRadius;
  const targetCenterX = config.goalZone.x + config.goalZone.width / 2;
  const dirX = targetCenterX >= x ? 1 : -1;
  let vx = config.mode === 'ramp' ? dirX * 1.2 : dirX * 2.2;
  let vy = 0;

  for (let step = 0; step < config.maxSteps; step++) {
    vy = Math.min(vy + config.gravity, 9);
    x += vx;
    y += vy;

    // Platform collisions (top surface)
    for (const plat of config.platforms) {
      if (circleIntersectsRect(x, y, r, plat)) {
        if (y - vy <= plat.y + 8) {
          y = plat.y - r;
          vy = 0;
          vx = dirX * 2.4;
        }
      }
    }

    // Player stroke collisions
    const support = findClosestStrokeSupport(x, y, r, strokes);
    if (support) {
      const overlap = r + STROKE_COLLISION_RADIUS - support.dist;
      if (overlap > 0) {
        x += support.nx * overlap;
        y += support.ny * overlap;
      }
      if (support.ny < -0.25) {
        // Resting or sliding on top of stroke
        vy = Math.min(0, vy);
        if (config.mode === 'ramp') {
          // Slide along slope toward goal
          let tx = -support.ny;
          let ty = support.nx;
          if (tx * dirX < 0) {
            tx = -tx;
            ty = -ty;
          }
          vx = tx * 3.0 + dirX * 0.5;
          vy = Math.max(0, ty * 3.0);
        } else {
          vx = dirX * 2.4;
        }
      } else if (config.mode === 'barrier') {
        vx = -vx * 0.5;
      }
    }

    // Check goal reached
    if (
      circleIntersectsRect(x, y, r, config.goalZone) ||
      pointInRect({ x, y }, config.goalZone, 4)
    ) {
      return {
        success: true,
        reason: 'Safely reached the goal!',
        finalActorPos: { x, y },
        stepsSimulated: step + 1,
      };
    }

    // Check hazard hit
    for (const haz of config.hazards) {
      if (circleIntersectsRect(x, y, r * 0.85, haz)) {
        return {
          success: false,
          reason: 'Oops! Try building a sturdier path away from the hazard.',
          finalActorPos: { x, y },
          stepsSimulated: step + 1,
        };
      }
    }

    // Check out of bottom bounds
    if (y > canvasHeight + 30) {
      return {
        success: false,
        reason: 'The character fell! Make sure your path spans the gap.',
        finalActorPos: { x, y },
        stepsSimulated: step + 1,
      };
    }
  }

  // Also check if barrier mode kept actor safe for all steps
  if (config.mode === 'barrier') {
    const inHazard = config.hazards.some((h) => circleIntersectsRect(x, y, r, h));
    if (!inHazard) {
      return {
        success: true,
        reason: 'Barrier held!',
        finalActorPos: { x, y },
        stepsSimulated: config.maxSteps,
      };
    }
  }

  return {
    success: false,
    reason: 'Almost there! Adjust your drawing so the character can reach the goal.',
    finalActorPos: { x, y },
    stepsSimulated: config.maxSteps,
  };
}
