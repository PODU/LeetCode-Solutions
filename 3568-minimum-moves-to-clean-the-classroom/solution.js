// BFS over states (cell, collected-litter bitmask, remaining energy). At most 10 litter cells -> mask up
// to 2^10. Each move costs 1 move and 1 energy; you may only move while energy >= 1. Stepping onto 'R'
// resets energy to the max, stepping onto 'L' sets its bit. The first time a state reaches the full mask
/**
 * @param {string[]} classroom
 * @param {number} energy
 * @return {number}
 */
var minMoves = function (classroom, energy) {
  const m = classroom.length, n = classroom[0].length;
  const litterId = Array.from({ length: m }, () => new Int32Array(n).fill(-1));
  let L = 0, sr = 0, sc = 0;
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      const ch = classroom[i][j];
      if (ch === 'S') { sr = i; sc = j; }
      else if (ch === 'L') litterId[i][j] = L++;
    }
  }
  const full = (1 << L) - 1;
  if (full === 0) return 0;
  const E = energy + 1;
  const stateId = (i, j, mask, e) => ((i * n + j) * (1 << L) + mask) * E + e;
  const visited = new Uint8Array(m * n * (1 << L) * E);
  // queue of encoded states
  const qi = [], qj = [], qm = [], qe = [];
  let dist = 0;
  const push = (i, j, mask, e) => {
    const id = stateId(i, j, mask, e);
    if (visited[id]) return;
    visited[id] = 1; qi.push(i); qj.push(j); qm.push(mask); qe.push(e);
  };
  push(sr, sc, 0, energy);
  let head = 0;
  const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];
  while (head < qi.length) {
    const levelEnd = qi.length;
    for (; head < levelEnd; head++) {
      const i = qi[head], j = qj[head], mask = qm[head], e = qe[head];
      if (mask === full) return dist;
      if (e === 0) continue; // cannot move without energy
      for (const [di, dj] of dirs) {
        const ni = i + di, nj = j + dj;
        if (ni < 0 || nj < 0 || ni >= m || nj >= n) continue;
        const ch = classroom[ni][nj];
        if (ch === 'X') continue;
        let ne = e - 1;
        if (ch === 'R') ne = energy;
        let nmask = mask;
        if (ch === 'L') nmask |= (1 << litterId[ni][nj]);
        push(ni, nj, nmask, ne);
      }
    }
    dist++;
  }
  return -1;
};
