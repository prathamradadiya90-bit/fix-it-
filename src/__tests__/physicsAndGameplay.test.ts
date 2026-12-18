import { simulateRescuePhysics } from '@/engine/physics/rescuePhysics';
import { normalizeStroke } from '@/engine/drawing/shapeRecognizer';
import { validateDrawing } from '@/engine/drawing/validator';
import { getLevelById } from '@/levels/catalog';
import { linePoints } from '@/levels/builders';

describe('Physics Rescue & Edge-Case QA', () => {
  it('passes valid bridge and fails incomplete bridge in Draw & Rescue', () => {
    const bridgeLevel = getLevelById('dr-01-bridge')!;
    const cfg = bridgeLevel.validationRules[0].physicsConfig!;

    const goodBridge = [
      normalizeStroke({ id: 'b1', points: linePoints(100, 265, 260, 265, 16) }),
    ];
    expect(simulateRescuePhysics(goodBridge, cfg, bridgeLevel.logicalHeight).success).toBe(
      true
    );

    const tooShortBridge = [
      normalizeStroke({ id: 'b2', points: linePoints(100, 265, 150, 265, 8) }),
    ];
    expect(
      simulateRescuePhysics(tooShortBridge, cfg, bridgeLevel.logicalHeight).success
    ).toBe(false);
  });

  it('validates cover mode against falling hazards', () => {
    const rainLevel = getLevelById('dr-02-raincover')!;
    const cfg = rainLevel.validationRules[0].physicsConfig!;

    // Drawing below the character does not protect them
    const uselessBelow = [
      normalizeStroke({ id: 'u', points: linePoints(120, 325, 240, 325, 10) }),
    ];
    expect(simulateRescuePhysics(uselessBelow, cfg, rainLevel.logicalHeight).success).toBe(
      false
    );

    // Drawing wide cover above character succeeds
    const goodCover = [
      normalizeStroke({ id: 'c', points: linePoints(115, 220, 245, 220, 14) }),
    ];
    expect(simulateRescuePhysics(goodCover, cfg, rainLevel.logicalHeight).success).toBe(
      true
    );
  });

  it('handles multi-stroke puzzles and rejects partial multi-stroke submissions', () => {
    const clock = getLevelById('mp-07-clock')!;
    const oneHand = [{ id: 'h1', points: linePoints(180, 205, 180, 158) }];
    const partialRes = validateDrawing(oneHand, clock);
    expect(partialRes.isValid).toBe(false);
    expect(partialRes.reasonCode).toBe('WRONG_STROKE_COUNT');

    const twoHands = [
      { id: 'h1', points: linePoints(180, 205, 180, 158) },
      { id: 'h2', points: linePoints(180, 205, 222, 205) },
    ];
    expect(validateDrawing(twoHands, clock).isValid).toBe(true);
  });

  it('handles extremely fast (sparse) and very slow (dense) point streams', () => {
    const pan = getLevelById('mp-20-pan')!;
    // Fast swipe: only 2 points
    const fastSwipe = [{ id: 'fast', points: [{ x: 215, y: 210 }, { x: 325, y: 210 }] }];
    expect(validateDrawing(fastSwipe, pan).isValid).toBe(true);

    // Slow dense draw: 200 closely packed points
    const slowDensePts = Array.from({ length: 200 }, (_, i) => ({
      x: 215 + (i / 199) * 110,
      y: 210 + Math.sin(i * 0.2) * 1.5,
    }));
    expect(validateDrawing([{ id: 'slow', points: slowDensePts }], pan).isValid).toBe(true);
  });
});
