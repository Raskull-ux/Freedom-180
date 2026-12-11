// Draws the growth tree as an SVG string.
// stageIndex 0..9 controls size and branching. health 0..1 controls how full the leaves are.

function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function treeSVG({ stageIndex, health }) {
  const W = 260, H = 240, groundY = 200, cx = W / 2;
  const rand = seeded(180);
  const parts = [];

  // ground
  parts.push(`<ellipse cx="${cx}" cy="${groundY + 4}" rx="110" ry="14" fill="var(--ground)"/>`);

  if (stageIndex === 0) {
    parts.push(`<ellipse cx="${cx}" cy="${groundY - 2}" rx="9" ry="6" fill="var(--bark)"/>`);
    parts.push(`<path d="M${cx} ${groundY - 7} q2 -6 6 -8" stroke="var(--leaf)" stroke-width="2" fill="none" stroke-linecap="round"/>`);
    return wrap(parts, W, H);
  }

  // roots grow with stage; they never shrink
  const rootCount = Math.min(2 + stageIndex, 9);
  for (let i = 0; i < rootCount; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    const len = 14 + stageIndex * 4 + rand() * 10;
    const x2 = cx + dir * len, y2 = groundY + 6 + rand() * 10;
    parts.push(`<path d="M${cx} ${groundY} Q${cx + dir * len * 0.4} ${groundY + 2} ${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="var(--root)" stroke-width="${(1.2 + stageIndex * 0.25).toFixed(2)}" fill="none" stroke-linecap="round"/>`);
  }

  const trunkLen = 22 + stageIndex * 11;
  const trunkW = 3 + stageIndex * 1.4;
  const depth = Math.min(1 + Math.floor(stageIndex * 0.75), 7);
  const leaves = [];

  function branch(x, y, angle, len, width, level) {
    const rad = (angle * Math.PI) / 180;
    const x2 = x + Math.sin(rad) * len;
    const y2 = y - Math.cos(rad) * len;
    const bend = (rand() - 0.5) * len * 0.25;
    const mx = (x + x2) / 2 + bend, my = (y + y2) / 2;
    parts.push(`<path d="M${x.toFixed(1)} ${y.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="var(--bark)" stroke-width="${width.toFixed(2)}" fill="none" stroke-linecap="round"/>`);
    if (level >= depth) {
      leaves.push([x2, y2]);
      return;
    }
    const spread = 18 + rand() * 14;
    const kids = level === 0 && stageIndex > 3 ? 3 : 2;
    for (let k = 0; k < kids; k++) {
      const offset = kids === 3 ? (k - 1) * spread : (k === 0 ? -spread : spread);
      branch(x2, y2, angle + offset + (rand() - 0.5) * 10, len * (0.68 + rand() * 0.1), Math.max(width * 0.68, 0.8), level + 1);
    }
    if (level > 0) leaves.push([x2, y2]);
  }

  branch(cx, groundY, 0, trunkLen, trunkW, 0);

  // leaves: count scales with stage, fill scales with health
  const perPoint = stageIndex < 3 ? 1 : 2;
  const r = 3 + stageIndex * 0.55;
  leaves.forEach(([x, y]) => {
    for (let i = 0; i < perPoint; i++) {
      const keep = rand() < 0.25 + health * 0.75;
      const dx = (rand() - 0.5) * r * 2.6, dy = (rand() - 0.5) * r * 2.2;
      const color = keep ? (rand() < 0.5 ? 'var(--leaf)' : 'var(--leaf2)') : 'var(--leaf-dry)';
      const op = keep ? 0.92 : 0.55;
      parts.push(`<circle cx="${(x + dx).toFixed(1)}" cy="${(y + dy).toFixed(1)}" r="${(r * (0.7 + rand() * 0.5)).toFixed(1)}" fill="${color}" opacity="${op}"/>`);
    }
  });

  return wrap(parts, W, H);
}

function wrap(parts, W, H) {
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Your growth tree" xmlns="http://www.w3.org/2000/svg">${parts.join('')}</svg>`;
}
