import { LevelDefinition } from '@/types/level';
import { buildConnectRepairLevel, INK_OUTLINE } from '../builders';

export const CONNECT_REPAIR_LEVELS: LevelDefinition[] = [
  // 1. Simple Lamp Wire
  buildConnectRepairLevel({
    id: 'cr-01-lamp',
    chapterId: 'ch-02-home',
    order: 5,
    difficulty: 'easy',
    title: 'Light It Up',
    objective: 'Connect the battery to the desk lamp',
    anchors: [
      { id: 'bat', x: 85, y: 260, radius: 14, label: 'Battery' },
      { id: 'lamp', x: 275, y: 260, radius: 14, label: 'Lamp' },
    ],
    requiredPairs: [['bat', 'lamp']],
    clueText: 'Draw a wire from the battery dot on the left to the lamp dot on the right.',
    bgColor: '#FFF9EB',
    reaction: 'Let there be light!',
    accessibilityDescription: 'A battery on the left and an unlit lamp on the right.',
    elements: [
      { type: 'rounded_rect', x: 55, y: 210, width: 55, height: 80, rx: 8, fill: '#3B9B96', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'circle', cx: 275, cy: 190, r: 34, fill: '#FFE599', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'rect', x: 255, y: 224, width: 40, height: 48, fill: '#8D99AE', stroke: INK_OUTLINE, strokeWidth: 4 },
    ],
  }),

  // 2. Broken Water Pipe
  buildConnectRepairLevel({
    id: 'cr-02-pipe',
    chapterId: 'ch-02-home',
    order: 6,
    difficulty: 'easy',
    title: 'Fix the Leak',
    objective: 'Connect the broken water pipe ends',
    anchors: [
      { id: 'p1', x: 110, y: 205, radius: 14 },
      { id: 'p2', x: 250, y: 205, radius: 14 },
    ],
    requiredPairs: [['p1', 'p2']],
    clueText: 'Draw a straight pipe across the middle gap.',
    bgColor: '#EEF8FF',
    reaction: 'No more drips!',
    accessibilityDescription: 'Two blue water pipes separated by a gap in the center.',
    elements: [
      { type: 'rect', x: 25, y: 185, width: 85, height: 40, fill: '#5B7CFA', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'rect', x: 250, y: 185, width: 85, height: 40, fill: '#5B7CFA', stroke: INK_OUTLINE, strokeWidth: 4 },
    ],
  }),

  // 3. Two-Color Terminals
  buildConnectRepairLevel({
    id: 'cr-03-terminals',
    chapterId: 'ch-06-science',
    order: 2,
    difficulty: 'medium',
    title: 'Color Match',
    objective: 'Connect matching red and blue terminals',
    anchors: [
      { id: 'r1', x: 90, y: 145, radius: 14, group: 'red' },
      { id: 'r2', x: 270, y: 145, radius: 14, group: 'red' },
      { id: 'b1', x: 90, y: 275, radius: 14, group: 'blue' },
      { id: 'b2', x: 270, y: 275, radius: 14, group: 'blue' },
    ],
    requiredPairs: [
      ['r1', 'r2'],
      ['b1', 'b2'],
    ],
    clueText: 'Connect the top pair together and the bottom pair together.',
    bgColor: '#F5F7FA',
    reaction: 'Circuit complete!',
    accessibilityDescription: 'Two red terminals at top and two blue terminals at bottom.',
    elements: [
      { type: 'rounded_rect', x: 55, y: 105, width: 250, height: 210, rx: 16, fill: '#FFFFFF', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'circle', cx: 90, cy: 145, r: 14, fill: '#E85D75', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 270, cy: 145, r: 14, fill: '#E85D75', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 90, cy: 275, r: 14, fill: '#5B7CFA', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 270, cy: 275, r: 14, fill: '#5B7CFA', stroke: INK_OUTLINE, strokeWidth: 3 },
    ],
  }),

  // 4. Road Detour Around Boulder
  buildConnectRepairLevel({
    id: 'cr-04-detour',
    chapterId: 'ch-05-vehicles',
    order: 5,
    difficulty: 'medium',
    title: 'Rock Detour',
    objective: 'Connect the road around the giant boulder',
    anchors: [
      { id: 'west', x: 75, y: 210, radius: 15 },
      { id: 'east', x: 285, y: 210, radius: 15 },
    ],
    requiredPairs: [['west', 'east']],
    forbiddenZones: [{ x: 145, y: 175, width: 70, height: 70 }],
    solutionStrokes: [[
      { x: 75, y: 210 },
      { x: 120, y: 140 },
      { x: 180, y: 125 },
      { x: 240, y: 140 },
      { x: 285, y: 210 },
    ]],
    clueText: 'Draw a curved road above or below the boulder to connect both ends.',
    bgColor: '#F3FAF0',
    reaction: 'Clear road ahead!',
    accessibilityDescription: 'A road blocked in the middle by a boulder.',
    elements: [
      { type: 'rect', x: 10, y: 192, width: 70, height: 36, fill: '#6C757D', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'rect', x: 280, y: 192, width: 70, height: 36, fill: '#6C757D', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 180, cy: 210, r: 34, fill: '#ADB5BD', stroke: INK_OUTLINE, strokeWidth: 4 },
    ],
  }),

  // 5. Train Track Gap
  buildConnectRepairLevel({
    id: 'cr-05-track',
    chapterId: 'ch-05-vehicles',
    order: 6,
    difficulty: 'easy',
    title: 'Missing Rails',
    objective: 'Connect both parallel train rails across the gap',
    anchors: [
      { id: 't1', x: 110, y: 185, radius: 13, group: 'top' },
      { id: 't2', x: 250, y: 185, radius: 13, group: 'top' },
      { id: 'b1', x: 110, y: 235, radius: 13, group: 'bot' },
      { id: 'b2', x: 250, y: 235, radius: 13, group: 'bot' },
    ],
    requiredPairs: [
      ['t1', 't2'],
      ['b1', 'b2'],
    ],
    clueText: 'Draw two horizontal rail lines bridging the left and right tracks.',
    bgColor: '#FFF7ED',
    reaction: 'Full steam ahead!',
    accessibilityDescription: 'Broken parallel railway tracks in the center.',
    elements: [
      { type: 'line', x: 20, y: 185, x2: 110, y2: 185, stroke: '#5C3D2E', strokeWidth: 6 },
      { type: 'line', x: 20, y: 235, x2: 110, y2: 235, stroke: '#5C3D2E', strokeWidth: 6 },
      { type: 'line', x: 250, y: 185, x2: 340, y2: 185, stroke: '#5C3D2E', strokeWidth: 6 },
      { type: 'line', x: 250, y: 235, x2: 340, y2: 235, stroke: '#5C3D2E', strokeWidth: 6 },
    ],
  }),

  // 6. Garden Hose to Flower
  buildConnectRepairLevel({
    id: 'cr-06-hose',
    chapterId: 'ch-02-home',
    order: 7,
    difficulty: 'easy',
    title: 'Thirsty Flower',
    objective: 'Connect the faucet to the thirsty flower',
    anchors: [
      { id: 'faucet', x: 80, y: 140, radius: 15 },
      { id: 'flower', x: 270, y: 295, radius: 15 },
    ],
    requiredPairs: [['faucet', 'flower']],
    clueText: 'Draw a hose from the faucet down to the flower pot.',
    bgColor: '#F1FBF3',
    reaction: 'Splash! Happy flower!',
    accessibilityDescription: 'A water faucet on the top-left and a wilted flower on the bottom-right.',
    elements: [
      { type: 'rect', x: 40, y: 110, width: 45, height: 30, fill: '#8D99AE', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'rect', x: 245, y: 285, width: 50, height: 55, fill: '#C86D51', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'circle', cx: 270, cy: 255, r: 20, fill: '#FFD166', stroke: INK_OUTLINE, strokeWidth: 3 },
    ],
  }),

  // 7. Speaker Cable
  buildConnectRepairLevel({
    id: 'cr-07-speaker',
    chapterId: 'ch-02-home',
    order: 8,
    difficulty: 'easy',
    title: 'Pump the Jam',
    objective: 'Plug the music player into the speaker',
    anchors: [
      { id: 'player', x: 95, y: 230, radius: 14 },
      { id: 'speaker', x: 265, y: 230, radius: 14 },
    ],
    requiredPairs: [['player', 'speaker']],
    clueText: 'Draw an audio cable between the two jacks.',
    bgColor: '#F5F2FF',
    reaction: 'Music is playing!',
    accessibilityDescription: 'A portable music player and a speaker disconnected.',
    elements: [
      { type: 'rounded_rect', x: 55, y: 170, width: 65, height: 100, rx: 10, fill: '#845EC2', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'rounded_rect', x: 245, y: 150, width: 75, height: 130, rx: 12, fill: '#3D3B48', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'circle', cx: 282, cy: 195, r: 22, fill: '#6C757D', stroke: INK_OUTLINE, strokeWidth: 3 },
    ],
  }),

  // 8. Robot Power Core
  buildConnectRepairLevel({
    id: 'cr-08-core',
    chapterId: 'ch-06-science',
    order: 3,
    difficulty: 'medium',
    title: 'Power Core',
    objective: 'Link the solar panel to the robot core without touching the puddle',
    anchors: [
      { id: 'solar', x: 80, y: 130, radius: 14 },
      { id: 'core', x: 280, y: 290, radius: 14 },
    ],
    requiredPairs: [['solar', 'core']],
    forbiddenZones: [{ x: 140, y: 190, width: 80, height: 55 }],
    solutionStrokes: [[
      { x: 80, y: 130 },
      { x: 245, y: 135 },
      { x: 280, y: 290 },
    ]],
    clueText: 'Route the cable around the water puddle in the middle.',
    bgColor: '#EEF6FA',
    reaction: '100% Charged!',
    accessibilityDescription: 'A solar panel and robot battery separated by a water puddle hazard.',
    elements: [
      { type: 'rect', x: 45, y: 95, width: 65, height: 45, fill: '#5B7CFA', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'ellipse', cx: 180, cy: 218, rx: 40, ry: 25, fill: '#8ECAE6', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'rounded_rect', x: 255, y: 255, width: 55, height: 65, rx: 10, fill: '#3B9B96', stroke: INK_OUTLINE, strokeWidth: 4 },
    ],
  }),

  // 9. Dog Leash
  buildConnectRepairLevel({
    id: 'cr-09-leash',
    chapterId: 'ch-03-animals',
    order: 6,
    difficulty: 'easy',
    title: 'Walkies!',
    objective: 'Connect the collar to the leash handle',
    anchors: [
      { id: 'collar', x: 110, y: 245, radius: 15 },
      { id: 'handle', x: 260, y: 145, radius: 15 },
    ],
    requiredPairs: [['collar', 'handle']],
    clueText: 'Draw a leash from the puppy’s collar up to the handle.',
    bgColor: '#FFF9F0',
    reaction: 'Woof! Walk time!',
    accessibilityDescription: 'A happy puppy on the bottom-left and a leash handle at top-right.',
    elements: [
      { type: 'circle', cx: 95, cy: 255, r: 36, fill: '#D9A072', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'circle', cx: 265, cy: 135, r: 18, fill: 'none', stroke: '#FF7A59', strokeWidth: 6 },
    ],
  }),

  // 10. Kite String
  buildConnectRepairLevel({
    id: 'cr-10-kitestring',
    chapterId: 'ch-09-seasonal',
    order: 5,
    difficulty: 'easy',
    title: 'Hold the Kite',
    objective: 'Connect the flying kite to the spool',
    anchors: [
      { id: 'kite', x: 245, y: 120, radius: 14 },
      { id: 'spool', x: 105, y: 305, radius: 14 },
    ],
    requiredPairs: [['kite', 'spool']],
    clueText: 'Draw a string connecting the kite to the wooden spool.',
    bgColor: '#EAF7FF',
    reaction: 'Steady breeze!',
    accessibilityDescription: 'A diamond kite in the top-right and a string spool at bottom-left.',
    elements: [
      { type: 'path', d: 'M 245 70 L 285 105 L 245 140 L 205 105 Z', fill: '#F4A236', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'rounded_rect', x: 85, y: 295, width: 40, height: 40, rx: 8, fill: '#C86D51', stroke: INK_OUTLINE, strokeWidth: 4 },
    ],
  }),

  // 11. Zipline
  buildConnectRepairLevel({
    id: 'cr-11-zipline',
    chapterId: 'ch-04-adventure',
    order: 2,
    difficulty: 'easy',
    title: 'Canyon Zipline',
    objective: 'String a zipline cable between the two cliff posts',
    anchors: [
      { id: 'leftPost', x: 75, y: 130, radius: 15 },
      { id: 'rightPost', x: 285, y: 220, radius: 15 },
    ],
    requiredPairs: [['leftPost', 'rightPost']],
    clueText: 'Draw a taut cable from the high left post to the lower right post.',
    bgColor: '#FFF5EB',
    reaction: 'Wheee!',
    accessibilityDescription: 'Two wooden zipline posts on opposite canyon cliffs.',
    elements: [
      { type: 'rect', x: 10, y: 180, width: 95, height: 220, fill: '#C86D51', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'rect', x: 255, y: 265, width: 95, height: 135, fill: '#C86D51', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'line', x: 75, y: 180, x2: 75, y2: 120, stroke: INK_OUTLINE, strokeWidth: 6 },
      { type: 'line', x: 285, y: 265, x2: 285, y2: 210, stroke: INK_OUTLINE, strokeWidth: 6 },
    ],
  }),

  // 12. Dual Pipe Maze
  buildConnectRepairLevel({
    id: 'cr-12-dualmaze',
    chapterId: 'ch-06-science',
    order: 4,
    difficulty: 'hard',
    title: 'Valve Bypass',
    objective: 'Connect matching pipes while avoiding the hot steam vent',
    anchors: [
      { id: 'a1', x: 80, y: 135, radius: 14, group: 'teal' },
      { id: 'a2', x: 280, y: 135, radius: 14, group: 'teal' },
      { id: 'b1', x: 80, y: 295, radius: 14, group: 'amber' },
      { id: 'b2', x: 280, y: 295, radius: 14, group: 'amber' },
    ],
    requiredPairs: [
      ['a1', 'a2'],
      ['b1', 'b2'],
    ],
    forbiddenZones: [{ x: 150, y: 185, width: 60, height: 60 }],
    clueText: 'Keep the top pipe above the center vent and the bottom pipe below it.',
    bgColor: '#F2F9F8',
    reaction: 'Pressure balanced!',
    accessibilityDescription: 'Two pairs of colored pipes with a hot steam vent in the middle.',
    elements: [
      { type: 'circle', cx: 180, cy: 215, r: 28, fill: '#FF7A59', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'circle', cx: 80, cy: 135, r: 14, fill: '#3B9B96', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 280, cy: 135, r: 14, fill: '#3B9B96', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 80, cy: 295, r: 14, fill: '#F4A236', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 280, cy: 295, r: 14, fill: '#F4A236', stroke: INK_OUTLINE, strokeWidth: 3 },
    ],
  }),

  // 13. Necklace String
  buildConnectRepairLevel({
    id: 'cr-13-necklace',
    chapterId: 'ch-01-everyday',
    order: 9,
    difficulty: 'easy',
    title: 'Pearl Clasp',
    objective: 'Connect the broken ends of the pearl necklace',
    anchors: [
      { id: 'n1', x: 120, y: 140, radius: 14 },
      { id: 'n2', x: 240, y: 140, radius: 14 },
    ],
    requiredPairs: [['n1', 'n2']],
    clueText: 'Draw a gentle curve between the two top pearls.',
    bgColor: '#FFF5F8',
    reaction: 'Sparkling!',
    accessibilityDescription: 'A pearl necklace open at the top clasp.',
    elements: [
      { type: 'circle', cx: 110, cy: 195, r: 14, fill: '#FFFFFF', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 140, cy: 245, r: 14, fill: '#FFFFFF', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 180, cy: 265, r: 14, fill: '#FFFFFF', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 220, cy: 245, r: 14, fill: '#FFFFFF', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 250, cy: 195, r: 14, fill: '#FFFFFF', stroke: INK_OUTLINE, strokeWidth: 3 },
    ],
  }),

  // 14. Gear Belt
  buildConnectRepairLevel({
    id: 'cr-14-belt',
    chapterId: 'ch-06-science',
    order: 5,
    difficulty: 'medium',
    title: 'Drive Belt',
    objective: 'Connect the top and bottom of the two pulleys',
    anchors: [
      { id: 'tl', x: 105, y: 170, radius: 13, group: 'top' },
      { id: 'tr', x: 255, y: 170, radius: 13, group: 'top' },
      { id: 'bl', x: 105, y: 250, radius: 13, group: 'bot' },
      { id: 'br', x: 255, y: 250, radius: 13, group: 'bot' },
    ],
    requiredPairs: [
      ['tl', 'tr'],
      ['bl', 'br'],
    ],
    clueText: 'Draw one belt line across the top and one across the bottom.',
    bgColor: '#F4F5F8',
    reaction: 'Spinning smoothly!',
    accessibilityDescription: 'Two mechanical pulley wheels missing their drive belts.',
    elements: [
      { type: 'circle', cx: 105, cy: 210, r: 40, fill: '#ADB5BD', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'circle', cx: 255, cy: 210, r: 40, fill: '#ADB5BD', stroke: INK_OUTLINE, strokeWidth: 4 },
    ],
  }),

  // 15. Constellation Stars
  buildConnectRepairLevel({
    id: 'cr-15-stars',
    chapterId: 'ch-08-creative',
    order: 4,
    difficulty: 'medium',
    title: 'Starry Triangle',
    objective: 'Connect all 3 glowing stars to form a constellation',
    anchors: [
      { id: 's1', x: 180, y: 110, radius: 15 },
      { id: 's2', x: 95, y: 270, radius: 15 },
      { id: 's3', x: 265, y: 270, radius: 15 },
    ],
    requiredPairs: [
      ['s1', 's2'],
      ['s2', 's3'],
      ['s3', 's1'],
    ],
    clueText: 'Connect all 3 stars with straight lines to make a triangle.',
    bgColor: '#1E2235',
    reaction: 'A bright new constellation!',
    accessibilityDescription: 'Three bright stars in a night sky.',
    elements: [
      { type: 'circle', cx: 180, cy: 110, r: 12, fill: '#FFD166' },
      { type: 'circle', cx: 95, cy: 270, r: 12, fill: '#FFD166' },
      { type: 'circle', cx: 265, cy: 270, r: 12, fill: '#FFD166' },
    ],
  }),

  // 16. Extension Cord
  buildConnectRepairLevel({
    id: 'cr-16-plug',
    chapterId: 'ch-02-home',
    order: 9,
    difficulty: 'easy',
    title: 'Plug In',
    objective: 'Connect the toaster cord to the wall outlet',
    anchors: [
      { id: 'cord', x: 115, y: 255, radius: 14 },
      { id: 'outlet', x: 280, y: 165, radius: 14 },
    ],
    requiredPairs: [['cord', 'outlet']],
    clueText: 'Draw a power cord from the toaster to the wall socket.',
    bgColor: '#FFF9F2',
    reaction: 'Toast is popping!',
    accessibilityDescription: 'A toaster on the left and a wall outlet on the right.',
    elements: [
      { type: 'rounded_rect', x: 50, y: 215, width: 75, height: 65, rx: 12, fill: '#FF7A59', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'rounded_rect', x: 260, y: 140, width: 42, height: 52, rx: 6, fill: '#FFFFFF', stroke: INK_OUTLINE, strokeWidth: 4 },
    ],
  }),

  // 17. Busy Bee to Flower
  buildConnectRepairLevel({
    id: 'cr-17-bee',
    chapterId: 'ch-03-animals',
    order: 7,
    difficulty: 'medium',
    title: 'Buzzing Path',
    objective: 'Guide the bee to the flower without touching the spiderweb',
    anchors: [
      { id: 'bee', x: 75, y: 285, radius: 15 },
      { id: 'bloom', x: 285, y: 135, radius: 15 },
    ],
    requiredPairs: [['bee', 'bloom']],
    forbiddenZones: [{ x: 145, y: 170, width: 70, height: 70 }],
    solutionStrokes: [[
      { x: 75, y: 285 },
      { x: 105, y: 135 },
      { x: 285, y: 135 },
    ]],
    clueText: 'Draw a flight path around the spiderweb in the center.',
    bgColor: '#FFFDF0',
    reaction: 'Bzzz! Sweet nectar!',
    accessibilityDescription: 'A bee at bottom-left, a flower at top-right, and a spiderweb in the center.',
    elements: [
      { type: 'circle', cx: 75, cy: 285, r: 22, fill: '#FFD166', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 180, cy: 205, r: 34, fill: '#E9ECEF', stroke: INK_OUTLINE, strokeWidth: 3, dashed: true },
      { type: 'circle', cx: 285, cy: 135, r: 24, fill: '#F28482', stroke: INK_OUTLINE, strokeWidth: 3 },
    ],
  }),

  // 18. Swing Chains
  buildConnectRepairLevel({
    id: 'cr-18-swing',
    chapterId: 'ch-07-funny',
    order: 4,
    difficulty: 'medium',
    title: 'Playground Swing',
    objective: 'Connect both chains from the crossbar to the swing seat',
    anchors: [
      { id: 'topL', x: 135, y: 105, radius: 13, group: 'left' },
      { id: 'botL', x: 135, y: 270, radius: 13, group: 'left' },
      { id: 'topR', x: 225, y: 105, radius: 13, group: 'right' },
      { id: 'botR', x: 225, y: 270, radius: 13, group: 'right' },
    ],
    requiredPairs: [
      ['topL', 'botL'],
      ['topR', 'botR'],
    ],
    clueText: 'Draw two vertical chains down from the top bar to the seat.',
    bgColor: '#F0F9FF',
    reaction: 'Higher and higher!',
    accessibilityDescription: 'A swing frame crossbar and seat on the ground, missing its chains.',
    elements: [
      { type: 'line', x: 75, y: 105, x2: 285, y2: 105, stroke: '#E85D75', strokeWidth: 10 },
      { type: 'rounded_rect', x: 125, y: 270, width: 110, height: 18, rx: 6, fill: '#F4A236', stroke: INK_OUTLINE, strokeWidth: 4 },
    ],
  }),

  // 19. Triple Circuit
  buildConnectRepairLevel({
    id: 'cr-19-triple',
    chapterId: 'ch-06-science',
    order: 6,
    difficulty: 'hard',
    title: 'Triple Switch',
    objective: 'Connect all 3 matching color terminals',
    anchors: [
      { id: 'c1a', x: 80, y: 120, radius: 13, group: 'c1' },
      { id: 'c1b', x: 280, y: 120, radius: 13, group: 'c1' },
      { id: 'c2a', x: 80, y: 210, radius: 13, group: 'c2' },
      { id: 'c2b', x: 280, y: 210, radius: 13, group: 'c2' },
      { id: 'c3a', x: 80, y: 300, radius: 13, group: 'c3' },
      { id: 'c3b', x: 280, y: 300, radius: 13, group: 'c3' },
    ],
    requiredPairs: [
      ['c1a', 'c1b'],
      ['c2a', 'c2b'],
      ['c3a', 'c3b'],
    ],
    clueText: 'Draw 3 horizontal wires connecting each matching pair.',
    bgColor: '#F3F6FA',
    reaction: 'Full power online!',
    accessibilityDescription: 'Three pairs of colored terminals arranged vertically.',
    elements: [
      { type: 'circle', cx: 80, cy: 120, r: 13, fill: '#FF7A59', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 280, cy: 120, r: 13, fill: '#FF7A59', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 80, cy: 210, r: 13, fill: '#3B9B96', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 280, cy: 210, r: 13, fill: '#3B9B96', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 80, cy: 300, r: 13, fill: '#5B7CFA', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 280, cy: 300, r: 13, fill: '#5B7CFA', stroke: INK_OUTLINE, strokeWidth: 3 },
    ],
  }),

  // 20. Squirrel to Acorn
  buildConnectRepairLevel({
    id: 'cr-20-squirrel',
    chapterId: 'ch-09-seasonal',
    order: 6,
    difficulty: 'medium',
    title: 'Acorn Trail',
    objective: 'Connect the squirrel to the acorn around the thorny bush',
    anchors: [
      { id: 'sq', x: 75, y: 145, radius: 15 },
      { id: 'acorn', x: 285, y: 280, radius: 15 },
    ],
    requiredPairs: [['sq', 'acorn']],
    forbiddenZones: [{ x: 140, y: 175, width: 75, height: 70 }],
    solutionStrokes: [[
      { x: 75, y: 145 },
      { x: 250, y: 145 },
      { x: 285, y: 280 },
    ]],
    clueText: 'Draw a path around the spiky bush in the middle.',
    bgColor: '#FFF5EB',
    reaction: 'Crunch! Tasty acorn!',
    accessibilityDescription: 'A squirrel at top-left, an acorn at bottom-right, and a thorny bush between.',
    elements: [
      { type: 'circle', cx: 75, cy: 145, r: 24, fill: '#C86D51', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'circle', cx: 178, cy: 210, r: 35, fill: '#4D8B55', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'ellipse', cx: 285, cy: 280, rx: 16, ry: 20, fill: '#D99B66', stroke: INK_OUTLINE, strokeWidth: 4 },
    ],
  }),

  // 21. Boat Dock Rope
  buildConnectRepairLevel({
    id: 'cr-21-rope',
    chapterId: 'ch-04-adventure',
    order: 3,
    difficulty: 'easy',
    title: 'Tie the Boat',
    objective: 'Tie the drifting boat to the wooden dock post',
    anchors: [
      { id: 'dock', x: 85, y: 195, radius: 15 },
      { id: 'boat', x: 255, y: 235, radius: 15 },
    ],
    requiredPairs: [['dock', 'boat']],
    clueText: 'Draw a rope from the dock post to the bow of the boat.',
    bgColor: '#EAF7FF',
    reaction: 'Moored safely!',
    accessibilityDescription: 'A wooden dock post on the left and a small boat on water to the right.',
    elements: [
      { type: 'rect', x: 20, y: 210, width: 85, height: 22, fill: '#C86D51', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'path', d: 'M 230 235 L 320 235 L 300 270 L 245 270 Z', fill: '#FF7A59', stroke: INK_OUTLINE, strokeWidth: 4 },
    ],
  }),

  // 22. Crossroads Bridge
  buildConnectRepairLevel({
    id: 'cr-22-cross',
    chapterId: 'ch-10-expert',
    order: 3,
    difficulty: 'hard',
    title: 'City Grid',
    objective: 'Connect East-West and North-South roads without hitting the park',
    anchors: [
      { id: 'w', x: 60, y: 210, radius: 13, group: 'ew' },
      { id: 'e', x: 300, y: 210, radius: 13, group: 'ew' },
      { id: 'n', x: 180, y: 80, radius: 13, group: 'ns' },
      { id: 's', x: 180, y: 340, radius: 13, group: 'ns' },
    ],
    requiredPairs: [
      ['w', 'e'],
      ['n', 's'],
    ],
    clueText: 'Draw one line across horizontally and one line vertically.',
    bgColor: '#F3F6F3',
    reaction: 'Traffic flowing!',
    accessibilityDescription: 'Four road stubs at North, South, East, and West.',
    elements: [
      { type: 'rect', x: 10, y: 196, width: 50, height: 28, fill: '#6C757D' },
      { type: 'rect', x: 300, y: 196, width: 50, height: 28, fill: '#6C757D' },
      { type: 'rect', x: 166, y: 30, width: 28, height: 50, fill: '#6C757D' },
      { type: 'rect', x: 166, y: 340, width: 28, height: 50, fill: '#6C757D' },
    ],
  }),

  // 23. Battery Bank
  buildConnectRepairLevel({
    id: 'cr-23-series',
    chapterId: 'ch-10-expert',
    order: 4,
    difficulty: 'hard',
    title: 'Series Link',
    objective: 'Link all 3 battery cells in a chain from left to right',
    anchors: [
      { id: 'b1', x: 85, y: 210, radius: 14 },
      { id: 'b2', x: 180, y: 210, radius: 14 },
      { id: 'b3', x: 275, y: 210, radius: 14 },
    ],
    requiredPairs: [
      ['b1', 'b2'],
      ['b2', 'b3'],
    ],
    clueText: 'Connect cell 1 to cell 2, and cell 2 to cell 3.',
    bgColor: '#F2F5FA',
    reaction: 'Max voltage!',
    accessibilityDescription: 'Three battery cells in a horizontal row.',
    elements: [
      { type: 'rounded_rect', x: 60, y: 170, width: 50, height: 80, rx: 8, fill: '#3B9B96', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'rounded_rect', x: 155, y: 170, width: 50, height: 80, rx: 8, fill: '#3B9B96', stroke: INK_OUTLINE, strokeWidth: 4 },
      { type: 'rounded_rect', x: 250, y: 170, width: 50, height: 80, rx: 8, fill: '#3B9B96', stroke: INK_OUTLINE, strokeWidth: 4 },
    ],
  }),

  // 24. Laser Mirror Link
  buildConnectRepairLevel({
    id: 'cr-24-laser',
    chapterId: 'ch-06-science',
    order: 7,
    difficulty: 'medium',
    title: 'Beam Bounce',
    objective: 'Connect the emitter to the mirror and the mirror to the sensor',
    anchors: [
      { id: 'emit', x: 75, y: 130, radius: 14 },
      { id: 'mirror', x: 265, y: 130, radius: 14 },
      { id: 'sensor', x: 265, y: 300, radius: 14 },
    ],
    requiredPairs: [
      ['emit', 'mirror'],
      ['mirror', 'sensor'],
    ],
    clueText: 'Draw a beam from top-left to top-right, then down to bottom-right.',
    bgColor: '#1E2235',
    reaction: 'Target locked!',
    accessibilityDescription: 'An emitter at top-left, mirror at top-right, and sensor at bottom-right.',
    elements: [
      { type: 'rect', x: 45, y: 115, width: 35, height: 30, fill: '#FF7A59', stroke: '#FFFFFF', strokeWidth: 3 },
      { type: 'circle', cx: 265, cy: 130, r: 16, fill: '#8ECAE6' },
      { type: 'circle', cx: 265, cy: 300, r: 18, fill: '#6BCB77' },
    ],
  }),

  // 25. Wishing Star String
  buildConnectRepairLevel({
    id: 'cr-25-garland',
    chapterId: 'ch-09-seasonal',
    order: 7,
    difficulty: 'medium',
    title: 'Party Garland',
    objective: 'Hang the festive garland between all 3 hooks',
    anchors: [
      { id: 'h1', x: 65, y: 140, radius: 14 },
      { id: 'h2', x: 180, y: 170, radius: 14 },
      { id: 'h3', x: 295, y: 140, radius: 14 },
    ],
    requiredPairs: [
      ['h1', 'h2'],
      ['h2', 'h3'],
    ],
    clueText: 'Connect the left hook to the middle hook, and the middle to the right.',
    bgColor: '#FFF8F0',
    reaction: 'Party ready!',
    accessibilityDescription: 'Three wall hooks waiting for a festive string.',
    elements: [
      { type: 'circle', cx: 65, cy: 140, r: 10, fill: '#F4A236', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 180, cy: 170, r: 10, fill: '#F4A236', stroke: INK_OUTLINE, strokeWidth: 3 },
      { type: 'circle', cx: 295, cy: 140, r: 10, fill: '#F4A236', stroke: INK_OUTLINE, strokeWidth: 3 },
    ],
  }),
];
