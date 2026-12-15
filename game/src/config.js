// config.js — canvas layout, panel geometry and shared palette for The Twin Conservatory.
export const W = 1280;
export const H = 720;

// The two twin pictures. Local scene coordinates run 0..596 x 0..500 inside a panel.
export const PANEL = { w: 596, h: 500, y: 104, leftX: 28, rightX: 656 };
export const panelX = (side) => (side === 0 ? PANEL.leftX : PANEL.rightX);

export const PALETTE = {
  ink: '#20301f',
  cream: '#f7eed2',
  gold: '#ffd97a',
  goldDeep: '#e8a93d',
  leaf: '#3f7d4e',
  leafDark: '#27563a',
  coral: '#e86a5e',
  teal: '#2e8b8b',
  plum: '#6b4a8a',
  sky: '#bfe6ef',
};

export const FONT = '"Trebuchet MS", "Segoe UI", system-ui, sans-serif';
export const font = (size, weight = 700) => `${weight} ${size}px ${FONT}`;

export const RULES = {
  wrongTimePenalty: 5,      // seconds lost on a wrong click (timed mode)
  wrongScorePenalty: 40,    // points lost on a wrong click (both modes)
  hearts: 3,                // wrong clicks allowed in timed mode
  hintsPerLevel: 3,
  hintScoreCost: 75,
  baseFindScore: 100,
  streakStep: 25,           // extra points per consecutive find
  timeBonusPerSecond: 4,    // awarded for clock left when a level is cleared
};
