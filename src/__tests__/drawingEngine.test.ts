import {
  chamferDistance,
  computeBoundingBox,
  computePolylineLength,
  deduplicatePoints,
  normalizeToUnitSquare,
  resamplePoints,
  smoothStroke,
  toLogicalCoordinates,
} from '@/engine/drawing/geometry';
import { classifyShape, normalizeStroke } from '@/engine/drawing/shapeRecognizer';
import { validateDrawing } from '@/engine/drawing/validator';
import { getLevelById } from '@/levels/catalog';
import { arcPoints, circlePoints, linePoints, rectPoints } from '@/levels/builders';
import { Stroke } from '@/types/drawing';

describe('Offline Drawing Engine & Geometric Recognition', () => {
  it('normalizes screen coordinates to logical canvas space across screen sizes', () => {
    const smallPhone = toLogicalCoordinates(160, 186.666, 320, 373.333, 360, 420);
    const tablet = toLogicalCoordinates(360, 420, 720, 840, 360, 420);
    expect(smallPhone.x).toBeCloseTo(180, 0);
    expect(smallPhone.y).toBeCloseTo(210, 0);
    expect(tablet.x).toBeCloseTo(180, 1);
    expect(tablet.y).toBeCloseTo(210, 1);
  });

  it('deduplicates, smooths, resamples, and computes bounding box accurately', () => {
    const raw = [
      { x: 10, y: 10 },
      { x: 10.5, y: 10.2 }, // duplicate within 2px
      { x: 50, y: 10 },
      { x: 90, y: 50 },
    ];
    const deduped = deduplicatePoints(raw, 2.0);
    expect(deduped.length).toBe(3);

    const smoothed = smoothStroke(deduped, 1);
    const resampled = resamplePoints(smoothed, 32);
    expect(resampled.length).toBe(32);

    const bbox = computeBoundingBox(resampled);
    expect(bbox.minX).toBeCloseTo(10, 0);
    expect(bbox.maxX).toBeCloseTo(90, 0);
    expect(computePolylineLength(resampled)).toBeGreaterThan(80);
  });

  it('classifies hand-drawn circles, lines, arcs, and rectangles accurately', () => {
    const circle = normalizeStroke({ id: 'c', points: circlePoints(180, 200, 45) });
    expect(classifyShape(circle).kind).toBe('circle');

    const line = normalizeStroke({ id: 'l', points: linePoints(50, 100, 220, 100) });
    expect(classifyShape(line).kind).toBe('line');

    const arc = normalizeStroke({ id: 'a', points: arcPoints(180, 200, 50, 190, 350) });
    expect(['arc', 'curve']).toContain(classifyShape(arc).kind);

    const rect = normalizeStroke({ id: 'r', points: rectPoints(100, 100, 120, 70) });
    expect(classifyShape(rect).kind).toBe('rectangle');
  });

  it('accepts imperfect hand-drawn circles and reversed drawing directions', () => {
    const glasses = getLevelById('mp-03-glasses')!;
    const imperfectCircle = circlePoints(242, 215, 41).map((p, i) => ({
      x: p.x + Math.sin(i * 1.7) * 3.5,
      y: p.y + Math.cos(i * 2.1) * 3.5,
    }));
    const res = validateDrawing([{ id: 'imp', points: imperfectCircle }], glasses);
    expect(res.isValid).toBe(true);

    // Reversed line direction on pan handle
    const pan = getLevelById('mp-20-pan')!;
    const reversedLine: Stroke = {
      id: 'rev',
      points: linePoints(320, 210, 220, 210),
    };
    expect(validateDrawing([reversedLine], pan).isValid).toBe(true);
  });

  it('rejects empty drawings, accidental taps, zero-length strokes, and random scribbles', () => {
    const glasses = getLevelById('mp-03-glasses')!;

    expect(validateDrawing([], glasses).reasonCode).toBe('EMPTY_DRAWING');
    expect(
      validateDrawing([{ id: 'tap', points: [{ x: 240, y: 215 }, { x: 242, y: 216 }] }], glasses)
        .reasonCode
    ).toBe('TAP_TOO_SHORT');

    // Random scribble far away / wrong shape
    const scribble: Stroke = {
      id: 'scribble',
      points: [
        { x: 40, y: 40 },
        { x: 90, y: 80 },
        { x: 45, y: 120 },
        { x: 110, y: 55 },
        { x: 50, y: 250 },
      ],
    };
    const scribbleRes = validateDrawing([scribble], glasses);
    expect(scribbleRes.isValid).toBe(false);
  });

  it('rejects forbidden zone collisions and wrong anchor group connections', () => {
    const terminals = getLevelById('cr-03-terminals')!;
    // Connect red1 (90,145) to blue2 (270,275) -> wrong pair!
    const wrongCross: Stroke = {
      id: 'wrong',
      points: linePoints(90, 145, 270, 275),
    };
    const crossRes = validateDrawing([wrongCross], terminals);
    expect(crossRes.isValid).toBe(false);
    expect(crossRes.reasonCode).toBe('WRONG_ANCHOR_PAIR');

    // Hit boulder forbidden zone in detour level
    const detour = getLevelById('cr-04-detour')!;
    const straightThroughBoulder: Stroke = {
      id: 'hit',
      points: linePoints(75, 210, 285, 210),
    };
    const hitRes = validateDrawing([straightThroughBoulder], detour);
    expect(hitRes.isValid).toBe(false);
    expect(hitRes.reasonCode).toBe('HIT_FORBIDDEN_ZONE');
  });

  it('computes normalized unit-square chamfer distance quickly', () => {
    const a = normalizeToUnitSquare(circlePoints(0, 0, 50, 32));
    const b = normalizeToUnitSquare(circlePoints(200, 300, 90, 32));
    expect(chamferDistance(a, b)).toBeLessThan(0.05);

    const mug = getLevelById('mp-01-mug')!;
    const t0 = performance.now();
    for (let i = 0; i < 100; i++) {
      validateDrawing([{ id: 'p', points: arcPoints(235, 222, 42, -85, 85) }], mug);
    }
    const elapsed = performance.now() - t0;
    expect(elapsed).toBeLessThan(250);
  });
});
