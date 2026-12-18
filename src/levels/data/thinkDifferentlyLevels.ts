import { LevelDefinition } from '@/types/level';
import {
  arcPoints,
  buildThinkDifferentlyLevel,
  circlePoints,
  INK_OUTLINE,
  linePoints,
  rectPoints,
  trianglePoints,
} from '../builders';

export const THINK_DIFFERENTLY_LEVELS: LevelDefinition[] = [
  // 1. Make 1 + 1 = 2? No, make 1 + 1 = 10 -> draw a 0! Or make "O" into "Q"
  buildThinkDifferentlyLevel({
    id: 'td-01-q',
    chapterId: 'ch-08-creative',
    order: 5,
    difficulty: 'easy',
    title: 'Turn O into Q',
    objective: 'Add one stroke to turn the letter O into Q',
    targetZone: { x: 185, y: 225, width: 70, height: 70 },
    rules: [
      {
        id: 'td-01-line',
        strategy: 'shape_in_zone',
        targetZone: { x: 185, y: 225, width: 70, height: 70 },
        expectedShape: 'line',
      },
    ],
    solutionStrokes: [linePoints(198, 238, 240, 278)],
    clueText: 'Draw a short diagonal tail on the bottom-right of the circle.',
    bgColor: '#F7F4FF',
    reaction: 'Clever! O → Q!',
    accessibilityDescription: 'A large letter O waiting to become a Q.',
    elements: [
      { type: 'circle', cx: 180, cy: 205, r: 70, fill: 'none', stroke: INK_OUTLINE, strokeWidth: 10 },
      { type: 'line', x: 198, y: 238, x2: 240, y2: 278, stroke: '#845EC2', strokeWidth: 10, onlyOnComplete: true },
    ],
  }),

  // 2. Turn F into E
  buildThinkDifferentlyLevel({
    id: 'td-02-fe',
    chapterId: 'ch-08-creative',
    order: 6,
    difficulty: 'easy',
    title: 'Upgrade F to E',
    objective: 'Add one line to turn F into E',
    targetZone: { x: 125, y: 255, width: 120, height: 60 },
    rules: [
      {
        id: 'td-02-line',
        strategy: 'shape_in_zone',
        targetZone: { x: 125, y: 255, width: 120, height: 60 },
        expectedShape: 'line',
      },
    ],
    solutionStrokes: [linePoints(140, 285, 225, 285)],
    clueText: 'Draw a horizontal bar at the bottom of the F.',
    bgColor: '#FFF9F0',
    reaction: 'E-xcellent!',
    accessibilityDescription: 'A large letter F missing its bottom bar.',
    elements: [
      { type: 'line', x: 140, y: 125, x2: 140, y2: 285, stroke: INK_OUTLINE, strokeWidth: 12 },
      { type: 'line', x: 140, y: 125, x2: 230, y2: 125, stroke: INK_OUTLINE, strokeWidth: 12 },
      { type: 'line', x: 140, y: 205, x2: 215, y2: 205, stroke: INK_OUTLINE, strokeWidth: 12 },
      { type: 'line', x: 140, y: 285, x2: 225, y2: 285, stroke: '#FF7A59', strokeWidth: 12, onlyOnComplete: true },
    ],
  }),

  // 3. Turn Sad Face into Happy Face
  buildThinkDifferentlyLevel({
    id: 'td-03-smile',
    chapterId: 'ch-07-funny',
    order: 8,
    difficulty: 'easy',
    title: 'Cheer Up!',
    objective: 'Draw a big smile to cheer up the sleepy cloud',
    targetZone: { x: 125, y: 205, width: 110, height: 70 },
    rules: [
      {
        id: 'td-03-arc',
        strategy: 'shape_in_zone',
        targetZone: { x: 125, y: 205, width: 110, height: 70 },
        expectedShape: ['arc', 'curve', 'u_shape'],
      },
    ],
    solutionStrokes: [arcPoints(180, 215, 34, 20, 160)],
    clueText: 'Draw a cheerful U-shaped smile below the eyes.',
    bgColor: '#EEF7FF',
    reaction: 'Sunny skies ahead!',
    accessibilityDescription: 'A fluffy cloud with two eyes and no mouth.',
    elements: [
      { type: 'circle', cx: 140, cy: 200, r: 50, fill: '#FFFFFF', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'circle', cx: 220, cy: 200, r: 50, fill: '#FFFFFF', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'circle', cx: 180, cy: 170, r: 56, fill: '#FFFFFF', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'circle', cx: 155, cy: 195, r: 6, fill: INK_OUTLINE },
      { type: 'circle', cx: 205, cy: 195, r: 6, fill: INK_OUTLINE },
    ],
  }),

  // 4. Complete the Domino (3 dots -> 6 dots)
  buildThinkDifferentlyLevel({
    id: 'td-04-domino',
    chapterId: 'ch-08-creative',
    order: 7,
    difficulty: 'medium',
    title: 'Double Three',
    objective: 'Draw 3 matching dots on the bottom half of the domino',
    targetZone: { x: 125, y: 215, width: 110, height: 115 },
    rules: [
      {
        id: 'td-04-dots',
        strategy: 'multi_stroke_parts',
        targetZone: { x: 125, y: 215, width: 110, height: 115 },
        expectedShape: ['circle', 'ellipse'],
        minStrokes: 3,
        minLength: 14,
      },
    ],
    solutionStrokes: [
      circlePoints(150, 240, 9),
      circlePoints(180, 272, 9),
      circlePoints(210, 304, 9),
    ],
    clueText: 'Draw 3 small circles on the blank bottom half of the domino.',
    bgColor: '#FFF8F0',
    reaction: 'Double three match!',
    accessibilityDescription: 'A domino tile with 3 dots on top and an empty bottom half.',
    elements: [
      { type: 'rounded_rect', x: 120, y: 85, width: 120, height: 245, rx: 14, fill: '#FFFFFF', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'line', x: 120, y: 208, x2: 240, y2: 208, stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'circle', cx: 150, cy: 115, r: 9, fill: INK_OUTLINE },
      { type: 'circle', cx: 180, cy: 147, r: 9, fill: INK_OUTLINE },
      { type: 'circle', cx: 210, cy: 179, r: 9, fill: INK_OUTLINE },
    ],
  }),

  // 5. Balance the Seesaw
  buildThinkDifferentlyLevel({
    id: 'td-05-seesaw',
    chapterId: 'ch-06-science',
    order: 9,
    difficulty: 'medium',
    title: 'Balance the Scale',
    objective: 'Draw a matching weight on the right side to balance the seesaw',
    targetZone: { x: 225, y: 125, width: 80, height: 85 },
    rules: [
      {
        id: 'td-05-weight',
        strategy: 'shape_in_zone',
        targetZone: { x: 225, y: 125, width: 80, height: 85 },
        expectedShape: ['circle', 'rectangle', 'polygon'],
      },
    ],
    solutionStrokes: [circlePoints(265, 168, 24)],
    clueText: 'Draw a weight on the empty right side of the seesaw beam.',
    bgColor: '#F2F9F8',
    reaction: 'Perfectly balanced!',
    accessibilityDescription: 'A seesaw with a heavy ball on the left and empty right side.',
    elements: [
      { type: 'path', d: 'M 155 275 L 180 225 L 205 275 Z', fill: '#3B9B96', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'line', x: 70, y: 225, x2: 290, y2: 225, stroke: '#C86D51', strokeWidth: 10 },
      { type: 'circle', cx: 95, cy: 195, r: 24, fill: '#FF7A59', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'circle', cx: 265, cy: 195, r: 24, fill: '#FF7A59', stroke: INK_OUTLINE, strokeWidth: 4, onlyOnComplete: true },
    ],
  }),

  // 6. Shade the Window
  buildThinkDifferentlyLevel({
    id: 'td-06-shade',
    chapterId: 'ch-07-funny',
    order: 9,
    difficulty: 'easy',
    title: 'Too Bright!',
    objective: 'Scribble over the sunny window to pull down the shade',
    targetZone: { x: 110, y: 120, width: 140, height: 150 },
    rules: [
      {
        id: 'td-06-cov',
        strategy: 'region_coverage',
        targetZone: { x: 110, y: 120, width: 140, height: 150 },
        minCoverage: 0.45,
      },
    ],
    solutionStrokes: [
      [
        { x: 120, y: 135 },
        { x: 240, y: 135 },
        { x: 120, y: 175 },
        { x: 240, y: 175 },
        { x: 120, y: 215 },
        { x: 240, y: 215 },
        { x: 120, y: 255 },
        { x: 240, y: 255 },
      ],
    ],
    clueText: 'Color back and forth across the bright window pane.',
    bgColor: '#FFFBE6',
    reaction: 'Ahh, nice and shady!',
    accessibilityDescription: 'A bright sunlit window needing shade.',
    elements: [
      { type: 'rect', x: 105, y: 115, width: 150, height: 160, fill: '#FFF3B0', stroke: INK_OUTLINE, strokeWidth: 5 },
      { type: 'line', x: 180, y: 115, x2: 180, y2: 275, stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'line', x: 105, y: 195, x2: 255, y2: 195, stroke: INK_OUTLINE, strokeWidth: 3 },
    ],
  }),

  // 7. Complete the Pattern (Circle, Square, Circle, __)
  buildThinkDifferentlyLevel({
    id: 'td-07-pattern',
    chapterId: 'ch-08-creative',
    order: 8,
    difficulty: 'medium',
    title: 'Next in Line',
    objective: 'Draw the missing shape to complete the pattern: ● ■ ● __',
    targetZone: { x: 245, y: 165, width: 75, height: 75 },
    rules: [
      {
        id: 'td-07-sq',
        strategy: 'shape_in_zone',
        targetZone: { x: 245, y: 165, width: 75, height: 75 },
        expectedShape: ['rectangle', 'polygon'],
      },
    ],
    solutionStrokes: [rectPoints(258, 178, 48, 48)],
    clueText: 'The pattern alternates circle, square, circle... draw a square!',
    bgColor: '#F5F4FF',
    reaction: 'Pattern master!',
    accessibilityDescription: 'A sequence showing circle, square, circle, and an empty box.',
    elements: [
      { type: 'circle', cx: 75, cy: 202, r: 24, fill: '#FF7A59', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'rect', x: 120, y: 178, width: 48, height: 48, fill: '#3B9B96', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'circle', cx: 210, cy: 202, r: 24, fill: '#FF7A59', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'rect', x: 258, y: 178, width: 48, height: 48, fill: 'none', stroke: '#ADB5BD', strokeWidth: 3, dashed: true },
    ],
  }),

  // 8. Slice the Cake in Half
  buildThinkDifferentlyLevel({
    id: 'td-08-slice',
    chapterId: 'ch-01-everyday',
    order: 10,
    difficulty: 'easy',
    title: 'Share Fairly',
    objective: 'Draw one straight cut to split the cake in half',
    targetZone: { x: 100, y: 125, width: 160, height: 160 },
    rules: [
      {
        id: 'td-08-cut',
        strategy: 'shape_in_zone',
        targetZone: { x: 100, y: 125, width: 160, height: 160 },
        expectedShape: 'line',
        minLength: 80,
      },
    ],
    solutionStrokes: [linePoints(180, 125, 180, 285)],
    clueText: 'Draw a straight line right through the center of the round cake.',
    bgColor: '#FFF4F6',
    reaction: 'Two equal slices!',
    accessibilityDescription: 'A round frosted cake viewed from above.',
    elements: [
      { type: 'circle', cx: 180, cy: 205, r: 78, fill: '#F28482', stroke: INK_OUTLINE, strokeWidth: 5 },
      { type: 'circle', cx: 180, cy: 205, r: 58, fill: '#FFF9F0', stroke: INK_OUTLINE, strokeWidth: 3 },
    ],
  }),

  // 9. Turn C into O
  buildThinkDifferentlyLevel({
    id: 'td-09-co',
    chapterId: 'ch-08-creative',
    order: 9,
    difficulty: 'easy',
    title: 'Close the Loop',
    objective: 'Close the letter C to turn it into O',
    targetZone: { x: 185, y: 135, width: 85, height: 140 },
    rules: [
      {
        id: 'td-09-arc',
        strategy: 'shape_in_zone',
        targetZone: { x: 185, y: 135, width: 85, height: 140 },
        expectedShape: ['arc', 'curve', 'line'],
      },
    ],
    solutionStrokes: [arcPoints(180, 205, 65, -60, 60)],
    clueText: 'Draw a curve on the right side connecting the top and bottom tips of C.',
    bgColor: '#F2F9FF',
    reaction: 'O-mazing!',
    accessibilityDescription: 'A large letter C open on the right side.',
    elements: [
      { type: 'path', d: 'M 212 148 A 65 65 0 1 0 212 262', stroke: INK_OUTLINE, strokeWidth: 10 },
    ],
  }),

  // 10. Tic-Tac-Toe Win
  buildThinkDifferentlyLevel({
    id: 'td-10-ttt',
    chapterId: 'ch-07-funny',
    order: 10,
    difficulty: 'easy',
    title: 'Three in a Row',
    objective: 'Draw an O in the bottom-right corner to win!',
    targetZone: { x: 215, y: 240, width: 75, height: 75 },
    rules: [
      {
        id: 'td-10-o',
        strategy: 'shape_in_zone',
        targetZone: { x: 215, y: 240, width: 75, height: 75 },
        expectedShape: 'circle',
        mustBeClosed: true,
      },
    ],
    solutionStrokes: [circlePoints(252, 277, 22)],
    clueText: 'Draw a circle in the empty bottom-right square.',
    bgColor: '#FFF9F0',
    reaction: 'Winner winner!',
    accessibilityDescription: 'A 3x3 tic-tac-toe board with two Os on the diagonal.',
    elements: [
      { type: 'line', x: 140, y: 100, x2: 140, y2: 315, stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'line', x: 215, y: 100, x2: 215, y2: 315, stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'line', x: 70, y: 170, x2: 290, y2: 170, stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'line', x: 70, y: 242, x2: 290, y2: 242, stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'circle', cx: 105, cy: 135, r: 22, fill: 'none', stroke: '#3B9B96', strokeWidth: 5 },
      { type: 'circle', cx: 178, cy: 206, r: 22, fill: 'none', stroke: '#3B9B96', strokeWidth: 5 },
    ],
  }),

  // 11. Draw the Shadow
  buildThinkDifferentlyLevel({
    id: 'td-11-shadow',
    chapterId: 'ch-06-science',
    order: 10,
    difficulty: 'medium',
    title: 'Cast a Shadow',
    objective: 'Shade the ground to the right of the tree (away from the sun)',
    targetZone: { x: 185, y: 280, width: 125, height: 55 },
    rules: [
      {
        id: 'td-11-cov',
        strategy: 'region_coverage',
        targetZone: { x: 185, y: 280, width: 125, height: 55 },
        minCoverage: 0.45,
      },
    ],
    forbiddenZones: [{ x: 40, y: 275, width: 95, height: 60 }],
    solutionStrokes: [
      [
        { x: 195, y: 300 },
        { x: 295, y: 300 },
        { x: 195, y: 320 },
        { x: 295, y: 320 },
      ],
    ],
    clueText: 'The sun is on the top-left, so the shadow falls to the right of the tree!',
    bgColor: '#FFFDF0',
    reaction: 'Physics checks out!',
    accessibilityDescription: 'A sun at top-left and a tree in the center.',
    elements: [
      { type: 'circle', cx: 65, cy: 85, r: 30, fill: '#FFD166', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'rect', x: 165, y: 220, width: 24, height: 80, fill: '#C86D51', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 177, cy: 190, r: 44, fill: '#6BCB77', stroke: INK_OUTLINE, strokeWidth: 4 },
    ],
  }),

  // 12. Put Out the Candle? No, draw a snuffer / lid over the jar!
  buildThinkDifferentlyLevel({
    id: 'td-12-jarlid',
    chapterId: 'ch-02-home',
    order: 10,
    difficulty: 'easy',
    title: 'Seal the Jar',
    objective: 'Draw a lid on top of the cookie jar',
    targetZone: { x: 115, y: 105, width: 130, height: 55 },
    rules: [
      {
        id: 'td-12-lid',
        strategy: 'shape_in_zone',
        targetZone: { x: 115, y: 105, width: 130, height: 55 },
        expectedShape: ['line', 'rectangle', 'ellipse'],
      },
    ],
    solutionStrokes: [rectPoints(128, 118, 104, 24)],
    clueText: 'Draw a flat lid across the open mouth of the jar.',
    bgColor: '#FFF8F0',
    reaction: 'Cookies stay fresh!',
    accessibilityDescription: 'A glass jar full of cookies with an open top.',
    elements: [
      { type: 'rounded_rect', x: 115, y: 145, width: 130, height: 170, rx: 18, fill: '#DCEEFB', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'circle', cx: 155, cy: 265, r: 18, fill: '#D99B66', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 200, cy: 270, r: 18, fill: '#D99B66', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 178, cy: 235, r: 18, fill: '#D99B66', stroke: INK_OUTLINE, strokeWidth: 3 },
    ],
  }),

  // 13. Connect the Dots in Order 1-2-3-4 (Square)
  buildThinkDifferentlyLevel({
    id: 'td-13-box',
    chapterId: 'ch-10-expert',
    order: 8,
    difficulty: 'medium',
    title: 'Box It In',
    objective: 'Connect all 4 corner pins to enclose the gem',
    targetZone: { x: 80, y: 105, width: 200, height: 200 },
    anchors: [
      { id: 'tl', x: 105, y: 130, radius: 14 },
      { id: 'tr', x: 255, y: 130, radius: 14 },
      { id: 'br', x: 255, y: 280, radius: 14 },
      { id: 'bl', x: 105, y: 280, radius: 14 },
    ],
    rules: [
      {
        id: 'td-13-conn',
        strategy: 'connect_anchors',
        requiredAnchors: [
          ['tl', 'tr'],
          ['tr', 'br'],
          ['br', 'bl'],
          ['bl', 'tl'],
        ],
      },
    ],
    solutionStrokes: [
      linePoints(105, 130, 255, 130),
      linePoints(255, 130, 255, 280),
      linePoints(255, 280, 105, 280),
      linePoints(105, 280, 105, 130),
    ],
    clueText: 'Connect the 4 corner dots to form a protective square around the gem.',
    bgColor: '#F3F0FF',
    reaction: 'Gem secured!',
    accessibilityDescription: 'A sparkling diamond surrounded by four corner pins.',
    elements: [
      { type: 'path', d: 'M 180 175 L 210 205 L 180 235 L 150 205 Z', fill: '#5B7CFA', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 105, cy: 130, r: 10, fill: '#FFD166', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 255, cy: 130, r: 10, fill: '#FFD166', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 255, cy: 280, r: 10, fill: '#FFD166', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 105, cy: 280, r: 10, fill: '#FFD166', stroke: INK_OUTLINE, strokeWidth: 3 },
    ],
  }),

  // 14. Clean the Mud Spot
  buildThinkDifferentlyLevel({
    id: 'td-14-wipe',
    chapterId: 'ch-05-vehicles',
    order: 9,
    difficulty: 'easy',
    title: 'Wash the Car',
    objective: 'Scrub over the muddy spot on the car door',
    targetZone: { x: 130, y: 185, width: 100, height: 75 },
    rules: [
      {
        id: 'td-14-cov',
        strategy: 'region_coverage',
        targetZone: { x: 130, y: 185, width: 100, height: 75 },
        minCoverage: 0.45,
      },
    ],
    solutionStrokes: [
      [
        { x: 140, y: 200 },
        { x: 220, y: 200 },
        { x: 140, y: 240 },
        { x: 220, y: 240 },
      ],
    ],
    clueText: 'Rub back and forth over the brown mud splash.',
    bgColor: '#EAF7FF',
    reaction: 'Squeaky clean!',
    accessibilityDescription: 'A teal car with a mud splash on the door.',
    elements: [
      { type: 'rounded_rect', x: 60, y: 170, width: 240, height: 95, rx: 20, fill: '#3B9B96', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'circle', cx: 115, cy: 268, r: 26, fill: '#3D3B48', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'circle', cx: 245, cy: 268, r: 26, fill: '#3D3B48', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'ellipse', cx: 180, cy: 220, rx: 38, ry: 22, fill: '#7F5539', hideOnComplete: true },
    ],
  }),

  // 15. Turn Triangle into Star? Or Complete Hourglass
  buildThinkDifferentlyLevel({
    id: 'td-15-hourglass',
    chapterId: 'ch-08-creative',
    order: 10,
    difficulty: 'hard',
    title: 'Hourglass Top',
    objective: 'Draw the missing top triangle of the hourglass',
    targetZone: { x: 115, y: 95, width: 130, height: 115 },
    rules: [
      {
        id: 'td-15-tri',
        strategy: 'shape_in_zone',
        targetZone: { x: 115, y: 95, width: 130, height: 115 },
        expectedShape: ['triangle', 'polygon'],
      },
    ],
    solutionStrokes: [trianglePoints({ x: 125, y: 110 }, { x: 235, y: 110 }, { x: 180, y: 205 })],
    clueText: 'Draw an upside-down triangle touching the center pinch.',
    bgColor: '#FFF9EB',
    reaction: 'Time is ticking!',
    accessibilityDescription: 'The bottom half of a sand hourglass.',
    elements: [
      { type: 'path', d: 'M 180 205 L 125 300 L 235 300 Z', fill: '#FFE599', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'line', x: 115, y: 305, x2: 245, y2: 305, stroke: '#C86D51', strokeWidth: 8 },
    ],
  }),

  // 16. Checkmark Approval
  buildThinkDifferentlyLevel({
    id: 'td-16-check',
    chapterId: 'ch-10-expert',
    order: 9,
    difficulty: 'easy',
    title: 'Approve It!',
    objective: 'Draw a checkmark inside the clipboard box',
    targetZone: { x: 130, y: 175, width: 100, height: 100 },
    rules: [
      {
        id: 'td-16-v',
        strategy: 'shape_in_zone',
        targetZone: { x: 130, y: 175, width: 100, height: 100 },
        expectedShape: ['v_shape', 'l_shape', 'curve'],
      },
    ],
    solutionStrokes: [
      [
        { x: 145, y: 225 },
        { x: 172, y: 255 },
        { x: 218, y: 195 },
      ],
    ],
    clueText: 'Draw a V-shaped checkmark inside the square box.',
    bgColor: '#F3FAF4',
    reaction: 'Approved!',
    accessibilityDescription: 'A clipboard with an empty checkbox.',
    elements: [
      { type: 'rounded_rect', x: 100, y: 100, width: 160, height: 220, rx: 14, fill: '#FFFFFF', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'rect', x: 135, y: 180, width: 90, height: 90, fill: '#F8F9FA', stroke: INK_OUTLINE, strokeWidth: 4 },
    ],
  }),

  // 17. Mirror Half Heart
  buildThinkDifferentlyLevel({
    id: 'td-17-heart',
    chapterId: 'ch-05-vehicles',
    order: 10,
    difficulty: 'medium',
    title: 'Complete the Heart',
    objective: 'Draw the missing right half of the heart',
    targetZone: { x: 175, y: 130, width: 100, height: 155 },
    rules: [
      {
        id: 'td-17-arc',
        strategy: 'shape_in_zone',
        targetZone: { x: 175, y: 130, width: 100, height: 155 },
        expectedShape: ['arc', 'curve', 'open_path'],
      },
    ],
    solutionStrokes: [arcPoints(205, 195, 55, -90, 90)],
    clueText: 'Mirror the left half by curving from the top center down to the bottom tip.',
    bgColor: '#FFF2F6',
    reaction: 'Full of love!',
    accessibilityDescription: 'The left half of a red heart.',
    elements: [
      { type: 'path', d: 'M 180 165 C 155 125, 100 140, 105 195 C 110 235, 150 265, 180 285', stroke: '#E85D75', strokeWidth: 8 },
    ],
  }),

  // 18. Cross Out the Odd One (3 Apples + 1 Boot)
  buildThinkDifferentlyLevel({
    id: 'td-18-oddone',
    chapterId: 'ch-10-expert',
    order: 10,
    difficulty: 'medium',
    title: 'Odd One Out',
    objective: 'Circle the item that does NOT belong in the fruit basket',
    targetZone: { x: 215, y: 205, width: 95, height: 95 },
    rules: [
      {
        id: 'td-18-circle',
        strategy: 'shape_in_zone',
        targetZone: { x: 215, y: 205, width: 95, height: 95 },
        expectedShape: 'circle',
        mustBeClosed: true,
      },
    ],
    forbiddenZones: [
      { x: 55, y: 115, width: 70, height: 70 },
      { x: 225, y: 115, width: 70, height: 70 },
      { x: 55, y: 215, width: 70, height: 70 },
    ],
    solutionStrokes: [circlePoints(260, 250, 38)],
    clueText: 'Three items are red apples. Draw a circle around the old boot!',
    bgColor: '#FFF8F0',
    reaction: 'Good eye!',
    accessibilityDescription: 'Three red apples and one brown boot in a grid.',
    elements: [
      { type: 'circle', cx: 90, cy: 150, r: 26, fill: '#E85D75', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 260, cy: 150, r: 26, fill: '#E85D75', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 90, cy: 250, r: 26, fill: '#E85D75', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'rounded_rect', x: 240, y: 225, width: 40, height: 50, rx: 6, fill: '#8D6E63', stroke: INK_OUTLINE, strokeWidth: 3 },
    ],
  }),

  // 19. Connect the Rainbow
  buildThinkDifferentlyLevel({
    id: 'td-19-rainbow',
    chapterId: 'ch-04-adventure',
    order: 9,
    difficulty: 'easy',
    title: 'Over the Rainbow',
    objective: 'Draw a rainbow arch connecting the two fluffy clouds',
    targetZone: { x: 65, y: 105, width: 230, height: 145 },
    rules: [
      {
        id: 'td-19-arch',
        strategy: 'shape_in_zone',
        targetZone: { x: 65, y: 105, width: 230, height: 145 },
        expectedShape: ['arc', 'curve'],
      },
    ],
    solutionStrokes: [arcPoints(180, 235, 100, 180, 360)],
    clueText: 'Draw a big arch from the left cloud over to the right cloud.',
    bgColor: '#EAF7FF',
    reaction: 'Colorful magic!',
    accessibilityDescription: 'Two white clouds on opposite sides of the sky.',
    elements: [
      { type: 'circle', cx: 80, cy: 245, r: 32, fill: '#FFFFFF', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 280, cy: 245, r: 32, fill: '#FFFFFF', stroke: INK_OUTLINE, strokeWidth: 3 },
    ],
  }),

  // 20. Draw the Missing Eye on Cyclops? No, Treasure X Marks the Spot!
  buildThinkDifferentlyLevel({
    id: 'td-20-treasure',
    chapterId: 'ch-04-adventure',
    order: 10,
    difficulty: 'easy',
    title: 'X Marks the Spot',
    objective: 'Draw an X on the island to mark where the treasure is buried',
    targetZone: { x: 130, y: 165, width: 100, height: 100 },
    rules: [
      {
        id: 'td-20-x',
        strategy: 'multi_stroke_parts',
        targetZone: { x: 130, y: 165, width: 100, height: 100 },
        expectedShape: 'line',
        minStrokes: 2,
        minLength: 28,
      },
    ],
    solutionStrokes: [
      linePoints(150, 185, 210, 245),
      linePoints(210, 185, 150, 245),
    ],
    clueText: 'Draw two crossing diagonal lines in the center of the treasure map.',
    bgColor: '#FFF5DB',
    reaction: 'Found the gold!',
    accessibilityDescription: 'A parchment treasure map with a dotted trail leading to the center.',
    elements: [
      { type: 'ellipse', cx: 180, cy: 215, rx: 115, ry: 85, fill: '#FFE599', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'path', d: 'M 75 265 Q 115 245 145 225', stroke: '#C86D51', strokeWidth: 4, dashed: true },
    ],
  }),
];
