import React, { useCallback, useMemo, useState } from 'react';
import { LayoutChangeEvent, StyleSheet, View } from 'react-native';
import { Canvas, Path as SkiaPath, Skia } from '@shopify/react-native-skia';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { toLogicalCoordinates } from '@/engine/drawing/geometry';
import { Point, Stroke } from '@/types/drawing';
import { feedbackService } from '@/services/feedbackService';

interface DrawingCanvasProps {
  logicalWidth: number;
  logicalHeight: number;
  strokes: Stroke[];
  inkColor: string;
  inkWidth: number;
  disabled?: boolean;
  onStrokeStart?: () => void;
  onStrokeComplete: (stroke: Stroke) => void;
}

function buildSkiaPathFromLogical(
  points: Point[],
  scaleX: number,
  scaleY: number
) {
  if (points.length === 0) return Skia.Path.Make();

  let d = `M ${(points[0].x * scaleX).toFixed(1)} ${(points[0].y * scaleY).toFixed(1)}`;
  if (points.length === 1) {
    d += ` L ${(points[0].x * scaleX + 0.1).toFixed(1)} ${(points[0].y * scaleY + 0.1).toFixed(1)}`;
  } else {
    for (let i = 1; i < points.length - 1; i++) {
      const midX = (((points[i].x + points[i + 1].x) / 2) * scaleX).toFixed(1);
      const midY = (((points[i].y + points[i + 1].y) / 2) * scaleY).toFixed(1);
      d += ` Q ${(points[i].x * scaleX).toFixed(1)} ${(points[i].y * scaleY).toFixed(1)} ${midX} ${midY}`;
    }
    const last = points[points.length - 1];
    d += ` L ${(last.x * scaleX).toFixed(1)} ${(last.y * scaleY).toFixed(1)}`;
  }
  return Skia.Path.MakeFromSVGString(d) ?? Skia.Path.Make();
}

export function DrawingCanvas({
  logicalWidth,
  logicalHeight,
  strokes,
  inkColor,
  inkWidth,
  disabled = false,
  onStrokeStart,
  onStrokeComplete,
}: DrawingCanvasProps) {
  const [layout, setLayout] = useState({ width: 360, height: 420 });
  const [activePoints, setActivePoints] = useState<Point[]>([]);

  const handleLayout = useCallback((e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    if (width > 0 && height > 0) {
      setLayout({ width, height });
    }
  }, []);

  const scaleX = layout.width / logicalWidth;
  const scaleY = layout.height / logicalHeight;

  const handleGestureStart = useCallback(
    (x: number, y: number) => {
      const pt = toLogicalCoordinates(
        x,
        y,
        layout.width,
        layout.height,
        logicalWidth,
        logicalHeight
      );
      pt.t = Date.now();
      setActivePoints([pt]);
      onStrokeStart?.();
      void feedbackService.playStrokeStart();
    },
    [layout.height, layout.width, logicalHeight, logicalWidth, onStrokeStart]
  );

  const handleGestureUpdate = useCallback(
    (x: number, y: number) => {
      const pt = toLogicalCoordinates(
        x,
        y,
        layout.width,
        layout.height,
        logicalWidth,
        logicalHeight
      );
      setActivePoints((prevPts) => {
        const prev = prevPts[prevPts.length - 1];
        if (!prev || Math.hypot(pt.x - prev.x, pt.y - prev.y) >= 2.2) {
          pt.t = Date.now();
          return [...prevPts, pt];
        }
        return prevPts;
      });
    },
    [layout.height, layout.width, logicalHeight, logicalWidth]
  );

  const handleGestureEnd = useCallback(() => {
    setActivePoints((pts) => {
      if (pts.length > 0) {
        queueMicrotask(() => {
          onStrokeComplete({
            id: `stroke-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            points: pts,
            color: inkColor,
            width: inkWidth,
          });
        });
      }
      return [];
    });
  }, [inkColor, inkWidth, onStrokeComplete]);

  const handleGestureCancel = useCallback(() => {
    setActivePoints([]);
  }, []);

  const panGesture = useMemo(() => {
    return Gesture.Pan()
      .runOnJS(true)
      .enabled(!disabled)
      .minDistance(0)
      .maxPointers(1)
      .onStart((e) => handleGestureStart(e.x, e.y))
      .onUpdate((e) => handleGestureUpdate(e.x, e.y))
      .onEnd(() => handleGestureEnd())
      .onFinalize((_, success) => {
        if (!success) handleGestureCancel();
      });
  }, [
    disabled,
    handleGestureCancel,
    handleGestureEnd,
    handleGestureStart,
    handleGestureUpdate,
  ]);

  const completedSkiaPaths = useMemo(
    () =>
      strokes.map((s) => ({
        id: s.id,
        color: s.color ?? inkColor,
        width: s.width ?? inkWidth,
        path: buildSkiaPathFromLogical(s.points, scaleX, scaleY),
      })),
    [strokes, inkColor, inkWidth, scaleX, scaleY]
  );

  const activeSkiaPath = useMemo(
    () => buildSkiaPathFromLogical(activePoints, scaleX, scaleY),
    [activePoints, scaleX, scaleY]
  );

  return (
    <GestureDetector gesture={panGesture}>
      <View
        style={StyleSheet.absoluteFill}
        onLayout={handleLayout}
        accessible
        accessibilityLabel="Drawing canvas"
        accessibilityHint="Draw with one finger to solve the puzzle"
      >
        <Canvas style={StyleSheet.absoluteFill}>
          {completedSkiaPaths.map((item) => (
            <SkiaPath
              key={item.id}
              path={item.path}
              color={item.color}
              style="stroke"
              strokeWidth={item.width}
              strokeCap="round"
              strokeJoin="round"
            />
          ))}
          {activePoints.length > 0 && (
            <SkiaPath
              path={activeSkiaPath}
              color={inkColor}
              style="stroke"
              strokeWidth={inkWidth}
              strokeCap="round"
              strokeJoin="round"
            />
          )}
        </Canvas>
      </View>
    </GestureDetector>
  );
}
