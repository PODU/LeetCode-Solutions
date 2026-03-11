// the neighboring robot, so a robot's left shot only reaches into the gap to its left and its right shot
// into the gap to its right (each capped by its distance). Each interior gap between consecutive robots can
// be hit by the left robot shooting right and/or the right robot shooting left; the walls destroyed there
/**
 * @param {number[]} robots
 * @param {number[]} distance
 * @param {number[]} walls
 * @return {number}
 */
var maxWalls = function (robots, distance, walls) {
  const m = robots.length;
  const idx = Array.from({ length: m }, (_, i) => i).sort((a, b) => robots[a] - robots[b]);
  const R = new Array(m), D = new Array(m);
  for (let i = 0; i < m; i++) { R[i] = robots[idx[i]]; D[i] = distance[idx[i]]; }
  const robotSet = new Set(R);

  // walls not sitting on a robot; count coincident walls as always destroyed
  const W = [];
  let baseDestroyed = 0;
  for (const w of walls) { if (robotSet.has(w)) baseDestroyed++; else W.push(w); }
  W.sort((a, b) => a - b);
  const nw = W.length;
  // number of walls with lo <= w <= hi
  const cntRange = (lo, hi) => {
    if (lo > hi) return 0;
    let a = 0, b = nw;
    while (a < b) { const mid = (a + b) >> 1; if (W[mid] < lo) a = mid + 1; else b = mid; }
    const left = a;
    a = 0; b = nw;
    while (a < b) { const mid = (a + b) >> 1; if (W[mid] <= hi) a = mid + 1; else b = mid; }
    return a - left;
  };

  const NEG = -1e15;
  let dpL = cntRange(R[0] - D[0], R[0] - 1); // robot 0 open-left
  let dpR = 0;
  for (let i = 0; i < m - 1; i++) {
    // gap (R[i], R[i+1])
    const lo = R[i] + 1, hi = R[i + 1] - 1;
    const rCap = Math.min(R[i] + D[i], hi); // robot i right reaches up to here
    const lCap = Math.max(R[i + 1] - D[i + 1], lo); // robot i+1 left reaches down to here
    const Rcount = cntRange(lo, rCap);
    const Lcount = cntRange(lCap, hi);
    const overlap = cntRange(Math.max(lo, lCap), Math.min(hi, rCap));
    const union = Rcount + Lcount - overlap;
    // transitions to robot i+1
    const ndpL = Math.max(dpL + Lcount, dpR + union);
    // d'=R: from d=L (LR: 0) or d=R (RR: Rcount)
    const ndpR = Math.max(dpL + 0, dpR + Rcount);
    dpL = ndpL; dpR = ndpR;
  }
  const openRight = cntRange(R[m - 1] + 1, R[m - 1] + D[m - 1]);
  return baseDestroyed + Math.max(dpL, dpR + openRight);
};
