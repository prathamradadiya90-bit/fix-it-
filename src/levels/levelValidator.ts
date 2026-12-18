import { Stroke } from '@/types/drawing';
import {
  Difficulty,
  LEVEL_SCHEMA_VERSION,
  LevelDefinition,
  ValidationStrategyType,
} from '@/types/level';
import { validateDrawing } from '@/engine/drawing/validator';

const VALID_DIFFICULTIES: Difficulty[] = ['easy', 'medium', 'hard', 'expert'];
const VALID_STRATEGIES: ValidationStrategyType[] = [
  'shape_in_zone',
  'template_match',
  'connect_anchors',
  'region_coverage',
  'multi_stroke_parts',
  'physics_rescue',
];

export interface LevelValidationIssue {
  levelId: string;
  severity: 'error' | 'warning';
  message: string;
}

export function validateLevelCatalog(levels: LevelDefinition[]): {
  valid: boolean;
  issues: LevelValidationIssue[];
} {
  const issues: LevelValidationIssue[] = [];
  const seenIds = new Set<string>();

  for (const level of levels) {
    if (seenIds.has(level.id)) {
      issues.push({
        levelId: level.id,
        severity: 'error',
        message: `Duplicate level ID: ${level.id}`,
      });
    }
    seenIds.add(level.id);

    if (level.schemaVersion !== LEVEL_SCHEMA_VERSION) {
      issues.push({
        levelId: level.id,
        severity: 'error',
        message: `Unexpected schemaVersion: ${level.schemaVersion}`,
      });
    }

    if (!VALID_DIFFICULTIES.includes(level.difficulty)) {
      issues.push({
        levelId: level.id,
        severity: 'error',
        message: `Invalid difficulty: ${level.difficulty}`,
      });
    }

    if (!level.objective || level.objective.trim().length < 5) {
      issues.push({
        levelId: level.id,
        severity: 'error',
        message: 'Objective text is missing or too short.',
      });
    }

    if (!level.scene || level.scene.elements.length === 0) {
      issues.push({
        levelId: level.id,
        severity: 'error',
        message: 'Missing scene illustration elements.',
      });
    }

    if (!level.scene?.characterReaction) {
      issues.push({
        levelId: level.id,
        severity: 'error',
        message: 'Missing completion characterReaction.',
      });
    }

    if (
      !level.hints ||
      !level.hints.clueText ||
      !level.hints.solutionStrokes ||
      level.hints.solutionStrokes.length === 0
    ) {
      issues.push({
        levelId: level.id,
        severity: 'error',
        message: 'Missing hints or solutionStrokes.',
      });
    }

    if (
      level.permittedBounds.width <= 0 ||
      level.permittedBounds.height <= 0 ||
      level.permittedBounds.x < 0 ||
      level.permittedBounds.y < 0 ||
      level.permittedBounds.x + level.permittedBounds.width > level.logicalWidth ||
      level.permittedBounds.y + level.permittedBounds.height > level.logicalHeight
    ) {
      issues.push({
        levelId: level.id,
        severity: 'error',
        message: 'Invalid permittedBounds outside logical canvas.',
      });
    }

    for (const anchor of level.anchors) {
      if (
        anchor.x < 0 ||
        anchor.x > level.logicalWidth ||
        anchor.y < 0 ||
        anchor.y > level.logicalHeight
      ) {
        issues.push({
          levelId: level.id,
          severity: 'error',
          message: `Anchor ${anchor.id} is outside logical canvas.`,
        });
      }
    }

    if (level.validationRules.length === 0) {
      issues.push({
        levelId: level.id,
        severity: 'error',
        message: 'Level has no validationRules.',
      });
    }

    for (const rule of level.validationRules) {
      if (!VALID_STRATEGIES.includes(rule.strategy)) {
        issues.push({
          levelId: level.id,
          severity: 'error',
          message: `Unsupported validation strategy: ${rule.strategy}`,
        });
      }
    }

    // Verify that the shipped solution fixture actually passes validateDrawing!
    const solutionStrokes: Stroke[] = level.hints.solutionStrokes.map((pts, idx) => ({
      id: `fixture-${level.id}-${idx}`,
      points: pts,
    }));
    const feedback = validateDrawing(solutionStrokes, level);
    if (!feedback.isValid) {
      issues.push({
        levelId: level.id,
        severity: 'error',
        message: `Solution fixture failed validation (${feedback.reasonCode}): ${feedback.message}`,
      });
    }
  }

  return {
    valid: issues.every((i) => i.severity !== 'error'),
    issues,
  };
}
