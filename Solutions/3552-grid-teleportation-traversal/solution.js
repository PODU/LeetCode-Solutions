// same-letter cell for free. So it's a shortest path with 0-cost teleport edges: run Dijkstra where the
// first time we reach any cell of a letter we relax every same-letter cell at 0 cost (each letter's group
// expanded once). Return the distance to the bottom-right cell. O(m*n log(m*n))
/**
 * @param {string[]} matrix
 * @return {number}
 */
var minMoves = function (matrix) {
  const m = matrix.length, n = matrix[0].length;
  const N = m * n, dest = N - 1;
  const dist = new Int32Array(N).fill(0x7fffffff);
  // group cells by portal letter
  const groups = Array.from({ length: 26 }, () => []);
  for (let i = 0; i < m; i++) {
    const row = matrix[i];
    for (let j = 0; j < n; j++) {
      const ch = row.charCodeAt(j);
      if (ch >= 65 && ch <= 90) groups[ch - 65].push(i * n + j);
    }
  }
  const usedLetter = new Uint8Array(26);
  const hd = [], hn = [];
  const push = (d, node) => {
    hd.push(d); hn.push(node); let i = hd.length - 1;
    while (i > 0) { const p = (i - 1) >> 1; if (hd[i] < hd[p]) { [hd[i], hd[p]] = [hd[p], hd[i]];[hn[i], hn[p]] = [hn[p], hn[i]]; i = p; } else break; }
  };
  const pop = () => {
    const rd = hd[0], rn = hn[0], last = hd.length - 1;
    hd[0] = hd[last]; hn[0] = hn[last]; hd.pop(); hn.pop();
    let i = 0; const sz = hd.length;
    for (;;) { let s = i, a = 2 * i + 1, b = 2 * i + 2; if (a < sz && hd[a] < hd[s]) s = a; if (b < sz && hd[b] < hd[s]) s = b; if (s === i) break;[hd[i], hd[s]] = [hd[s], hd[i]];[hn[i], hn[s]] = [hn[s], hn[i]]; i = s; }
    return [rd, rn];
  };
  const isBlocked = (idx) => matrix[(idx / n) | 0].charCodeAt(idx % n) === 35; // '#'
  dist[0] = 0; push(0, 0);
  while (hd.length) {
    const [d, node] = pop();
    if (d > dist[node]) continue;
    if (node === dest) return d;
    const i = (node / n) | 0, j = node % n;
    const ch = matrix[i].charCodeAt(j);
    if (ch >= 65 && ch <= 90 && !usedLetter[ch - 65]) {
      usedLetter[ch - 65] = 1;
      for (const cell of groups[ch - 65]) if (d < dist[cell]) { dist[cell] = d; push(d, cell); }
    }
    const nd = d + 1;
    if (j + 1 < n) { const nb = node + 1; if (!isBlocked(nb) && nd < dist[nb]) { dist[nb] = nd; push(nd, nb); } }
    if (j - 1 >= 0) { const nb = node - 1; if (!isBlocked(nb) && nd < dist[nb]) { dist[nb] = nd; push(nd, nb); } }
    if (i + 1 < m) { const nb = node + n; if (!isBlocked(nb) && nd < dist[nb]) { dist[nb] = nd; push(nd, nb); } }
    if (i - 1 >= 0) { const nb = node - n; if (!isBlocked(nb) && nd < dist[nb]) { dist[nb] = nd; push(nd, nb); } }
  }
  return dist[dest] === 0x7fffffff ? -1 : dist[dest];
};
