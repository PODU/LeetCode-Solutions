// dijkstra over special-road destinations. dist[i] = min cost to arrive at
// road i's endpoint. Answer = min over nodes of dist + manhattan-to-target
// (plus the direct walk). O(N^2), N = #roads
/**
 * @param {number[]} start
 * @param {number[]} target
 * @param {number[][]} specialRoads
 * @return {number}
 */
var minimumCost = function (start, target, specialRoads) {
  const man = (ax, ay, bx, by) => Math.abs(ax - bx) + Math.abs(ay - by);
  const N = specialRoads.length;
  const dist = new Array(N).fill(Infinity);
  let ans = man(start[0], start[1], target[0], target[1]);
  for (let i = 0; i < N; i++) {
    dist[i] = man(start[0], start[1], specialRoads[i][0], specialRoads[i][1]) + specialRoads[i][4];
  }
  const used = new Array(N).fill(false);
  for (let iter = 0; iter < N; iter++) {
    let u = -1, best = Infinity;
    for (let i = 0; i < N; i++) if (!used[i] && dist[i] < best) { best = dist[i]; u = i; }
    if (u === -1) break;
    used[u] = true;
    const ux = specialRoads[u][2], uy = specialRoads[u][3];
    ans = Math.min(ans, dist[u] + man(ux, uy, target[0], target[1]));
    for (let v = 0; v < N; v++) if (!used[v]) {
      const nd = dist[u] + man(ux, uy, specialRoads[v][0], specialRoads[v][1]) + specialRoads[v][4];
      if (nd < dist[v]) dist[v] = nd;
    }
  }
  return ans;
};
