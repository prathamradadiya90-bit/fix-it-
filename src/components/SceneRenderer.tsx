import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, {
  Circle,
  Ellipse,
  G,
  Line,
  Path,
  Rect,
} from 'react-native-svg';
import { IllustrationElement, LevelDefinition } from '@/types/level';
import { Point } from '@/types/drawing';

interface SceneRendererProps {
  level: LevelDefinition;
  isCompleted: boolean;
  hintStage: number; // 0..4
}

function pointsToSvgPath(pts: Point[]): string {
  if (pts.length === 0) return '';
  return pts
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
}

function renderFace(el: IllustrationElement, key: string) {
  const cx = el.x ?? 180;
  const cy = el.y ?? 200;
  const expr = el.expression ?? 'happy';

  return (
    <G key={key}>
      <Circle cx={cx - 14} cy={cy - 6} r={4} fill="#23202A" />
      <Circle cx={cx + 14} cy={cy - 6} r={4} fill="#23202A" />
      {expr === 'happy' && (
        <Path
          d={`M ${cx - 12} ${cy + 8} Q ${cx} ${cy + 20} ${cx + 12} ${cy + 8}`}
          stroke="#23202A"
          strokeWidth={3.2}
          strokeLinecap="round"
          fill="none"
        />
      )}
      {expr === 'worried' && (
        <Path
          d={`M ${cx - 10} ${cy + 14} Q ${cx} ${cy + 5} ${cx + 10} ${cy + 14}`}
          stroke="#23202A"
          strokeWidth={3}
          strokeLinecap="round"
          fill="none"
        />
      )}
      {expr === 'surprised' && (
        <Circle
          cx={cx}
          cy={cy + 12}
          r={5}
          fill="#23202A"
        />
      )}
      {expr === 'determined' && (
        <Line
          x1={cx - 10}
          y1={cy + 10}
          x2={cx + 10}
          y2={cy + 10}
          stroke="#23202A"
          strokeWidth={3.2}
          strokeLinecap="round"
        />
      )}
      {expr === 'sleepy' && (
        <Path
          d={`M ${cx - 8} ${cy + 10} Q ${cx} ${cy + 13} ${cx + 8} ${cy + 10}`}
          stroke="#23202A"
          strokeWidth={2.5}
          strokeLinecap="round"
          fill="none"
        />
      )}
    </G>
  );
}

function renderElement(
  el: IllustrationElement,
  idx: number,
  isCompleted: boolean
): React.ReactNode {
  if (el.onlyOnComplete && !isCompleted) return null;
  if (el.hideOnComplete && isCompleted) return null;

  const key = `el-${idx}`;
  const strokeDasharray = el.dashed ? '8 6' : undefined;

  switch (el.type) {
    case 'rect':
    case 'rounded_rect':
      return (
        <Rect
          key={key}
          x={el.x ?? 0}
          y={el.y ?? 0}
          width={el.width ?? 0}
          height={el.height ?? 0}
          rx={el.rx ?? 0}
          ry={el.ry ?? el.rx ?? 0}
          fill={el.fill ?? 'none'}
          stroke={el.stroke ?? 'none'}
          strokeWidth={el.strokeWidth ?? 0}
          strokeDasharray={strokeDasharray}
        />
      );
    case 'circle':
      return (
        <Circle
          key={key}
          cx={el.x ?? (el as { cx?: number }).cx ?? 0}
          cy={el.y ?? (el as { cy?: number }).cy ?? 0}
          r={el.r ?? 10}
          fill={el.fill ?? 'none'}
          stroke={el.stroke ?? 'none'}
          strokeWidth={el.strokeWidth ?? 0}
          strokeDasharray={strokeDasharray}
        />
      );
    case 'ellipse':
      return (
        <Ellipse
          key={key}
          cx={el.x ?? (el as { cx?: number }).cx ?? 0}
          cy={el.y ?? (el as { cy?: number }).cy ?? 0}
          rx={el.rx ?? 20}
          ry={el.ry ?? 20}
          fill={el.fill ?? 'none'}
          stroke={el.stroke ?? 'none'}
          strokeWidth={el.strokeWidth ?? 0}
          strokeDasharray={strokeDasharray}
        />
      );
    case 'line':
      return (
        <Line
          key={key}
          x1={el.x ?? 0}
          y1={el.y ?? 0}
          x2={el.x2 ?? 0}
          y2={el.y2 ?? 0}
          stroke={el.stroke ?? '#23202A'}
          strokeWidth={el.strokeWidth ?? 4}
          strokeLinecap="round"
          strokeDasharray={strokeDasharray}
        />
      );
    case 'path':
      return (
        <Path
          key={key}
          d={el.d ?? ''}
          fill={el.fill ?? 'none'}
          stroke={el.stroke ?? 'none'}
          strokeWidth={el.strokeWidth ?? 4}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={strokeDasharray}
        />
      );
    case 'face':
      return renderFace(el, key);
    default:
      return null;
  }
}

export function SceneRenderer({ level, isCompleted, hintStage }: SceneRendererProps) {
  const { logicalWidth, logicalHeight, scene, anchors, hints } = level;

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${logicalWidth} ${logicalHeight}`}
        preserveAspectRatio="none"
      >
        {/* Scene background */}
        <Rect
          x={0}
          y={0}
          width={logicalWidth}
          height={logicalHeight}
          fill={scene.backgroundColor}
        />

        {/* Illustrated elements */}
        {scene.elements.map((el, idx) => renderElement(el, idx, isCompleted))}

        {/* Anchors */}
        {anchors.map((anchor) => (
          <G key={`anchor-${anchor.id}`}>
            <Circle
              cx={anchor.x}
              cy={anchor.y}
              r={anchor.radius}
              fill="rgba(255, 122, 89, 0.16)"
              stroke="#FF7A59"
              strokeWidth={2.5}
              strokeDasharray="4 3"
            />
            <Circle cx={anchor.x} cy={anchor.y} r={5} fill="#FF7A59" />
          </G>
        ))}

        {/* Progressive Hint Stage 2+: Highlight target region */}
        {hintStage >= 2 && !isCompleted && (
          <Rect
            x={hints.highlightZone.x}
            y={hints.highlightZone.y}
            width={hints.highlightZone.width}
            height={hints.highlightZone.height}
            rx={12}
            fill="rgba(244, 162, 54, 0.14)"
            stroke="#F4A236"
            strokeWidth={3}
            strokeDasharray="8 6"
          />
        )}

        {/* Progressive Hint Stage 3: Partial guide */}
        {hintStage === 3 && !isCompleted && hints.guidePoints.length > 1 && (
          <Path
            d={pointsToSvgPath(
              hints.guidePoints.slice(0, Math.ceil(hints.guidePoints.length * 0.55))
            )}
            fill="none"
            stroke="#5B7CFA"
            strokeWidth={5}
            strokeLinecap="round"
            strokeDasharray="8 8"
            opacity={0.75}
          />
        )}

        {/* Progressive Hint Stage 4: Full solution guide */}
        {hintStage >= 4 &&
          !isCompleted &&
          hints.solutionStrokes.map((pts, idx) => (
            <Path
              key={`sol-hint-${idx}`}
              d={pointsToSvgPath(pts)}
              fill="none"
              stroke="#5B7CFA"
              strokeWidth={5}
              strokeLinecap="round"
              strokeDasharray="8 8"
              opacity={0.85}
            />
          ))}
      </Svg>
    </View>
  );
}
