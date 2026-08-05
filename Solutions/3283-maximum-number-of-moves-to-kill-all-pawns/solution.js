// the knight captures pawns one at a time; each turn a player picks a remaining pawn and
// captured so far) maximizes the running total, Bob (odd) minimizes. Precompute knight-move
// distances between every relevant source (each pawn, plus the start) and every board cell
// via BFS. Then minimax over states (knight position, bitmask of remaining pawns) -- the
// turn is determined by how many pawns have been captured. O(2^P * P^2)
/**
 * @param {number} kx
 * @param {number} ky
 * @param {number[][]} positions
 * @return {number}
 */
var maxMoves = function (kx, ky, positions) {
  const N = 50;
  const P = positions.length;
  const KM = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];
  const bfs = (sx, sy) => {
    const dist = new Int32Array(N * N).fill(-1);
    dist[sx * N + sy] = 0;
    const q = [sx * N + sy];
    let h = 0;
    while (h < q.length) {
      const id = q[h++]; const x = (id / N) | 0, y = id % N; const d = dist[id];
      for (const [dx, dy] of KM) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || nx >= N || ny < 0 || ny >= N) continue;
        const nid = nx * N + ny;
        if (dist[nid] === -1) { dist[nid] = d + 1; q.push(nid); }
      }
    }
    return dist;
  };
  const srcDist = new Array(P + 1);
  for (let i = 0; i < P; i++) srcDist[i] = bfs(positions[i][0], positions[i][1]);
  srcDist[P] = bfs(kx, ky);
  // distM[src][p] = knight distance from source to pawn p
  const distM = Array.from({ length: P + 1 }, (_, s) =>
    Array.from({ length: P }, (_, p) => srcDist[s][positions[p][0] * N + positions[p][1]]));

  const FULL = (1 << P) - 1;
  const memo = new Float64Array((P + 1) * (1 << P)).fill(-1);
  const popcount = (m) => { let c = 0; while (m) { m &= m - 1; c++; } return c; };

  const solve = (pos, mask) => {
    if (mask === 0) return 0;
    const key = pos * (1 << P) + mask;
    if (memo[key] >= 0) return memo[key];
    const captured = P - popcount(mask);
    const alice = (captured & 1) === 0;
    let best = alice ? -Infinity : Infinity;
    for (let p = 0; p < P; p++) {
      if (!(mask & (1 << p))) continue;
      const v = distM[pos][p] + solve(p, mask ^ (1 << p));
      if (alice) { if (v > best) best = v; } else { if (v < best) best = v; }
    }
    memo[key] = best;
    return best;
  };

  return solve(P, FULL);
};
