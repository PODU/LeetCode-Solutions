// feasibility depends only on the segment endpoints: each player needs an
// per row/column with endpoint predicates plus a brute-force check for
/**
 * @param {number[][]} grid
 * @return {number}
 */
var maxScore = function (grid) {
  const m = grid.length, n = grid[0].length;
  const NEG = -Infinity;
  let ans = NEG;
  const cellKey = (r, c) => r * n + c;
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      const p1in = [];
      if (r >= 1) p1in.push(cellKey(r - 1, c));
      if (c >= 1) p1in.push(cellKey(r, c - 1));
      if (r === 0 && c === 0) p1in.push(-1);
      const p2in = [];
      if (r <= m - 2) p2in.push(cellKey(r + 1, c));
      if (c >= 1) p2in.push(cellKey(r, c - 1));
      if (r === m - 1 && c === 0) p2in.push(-2);
      const p1out = [];
      if (r <= m - 2) p1out.push(cellKey(r + 1, c));
      if (c <= n - 2) p1out.push(cellKey(r, c + 1));
      if (r === m - 1 && c === n - 1) p1out.push(-3);
      const p2out = [];
      if (r >= 1) p2out.push(cellKey(r - 1, c));
      if (c <= n - 2) p2out.push(cellKey(r, c + 1));
      if (r === 0 && c === n - 1) p2out.push(-4);
      let ok = false;
      for (const a of p1in) for (const b of p2in) for (const x of p1out) for (const y of p2out) {
        if (a !== b && a !== x && a !== y && b !== x && b !== y && x !== y) ok = true;
      }
      if (ok && grid[r][c] > ans) ans = grid[r][c];
    }
  }
  // ---- horizontal segments (c1 < c2) ----
  for (let r = 0; r < m; r++) {
    const LOK = c1 => {
      const p1 = (r >= 1) || (r === 0 && c1 === 0);
      const p1only = !(r >= 1) && !(r === 0 && c1 === 0) && c1 >= 1; // left only
      const p1any = p1 || c1 >= 1;
      const p2 = (r <= m - 2) || (r === m - 1 && c1 === 0);
      const p2only = !p2 && c1 >= 1;
      const p2any = p2 || c1 >= 1;
      if (!p1any || !p2any) return false;
      return !(p1only && p2only);
    };
    const ROK = c2 => {
      const p1 = (r <= m - 2) || (r === m - 1 && c2 === n - 1);
      const p1only = !p1 && c2 <= n - 2;
      const p1any = p1 || c2 <= n - 2;
      const p2 = (r >= 1) || (r === 0 && c2 === n - 1);
      const p2only = !p2 && c2 <= n - 2;
      const p2any = p2 || c2 <= n - 2;
      if (!p1any || !p2any) return false;
      return !(p1only && p2only);
    };
    let pref = 0;
    let bestStart = NEG; // max over valid c1 of (grid[r][c1] - pref-before-c1)
    for (let c = 0; c < n; c++) {
      // consider c as right endpoint c2 > c1
      if (c >= 1 && bestStart > NEG && ROK(c)) {
        const cand = bestStart + pref + grid[r][c]; // sum c1..c
        if (cand > ans) ans = cand;
      }
      // register c as potential left endpoint (uses pref BEFORE adding grid[r][c])
      if (LOK(c)) {
        const v = -pref;
        if (v > bestStart) bestStart = v;
      }
      pref += grid[r][c];
    }
  }
  // ---- vertical segments (r1 < r2) ----
  for (let c = 0; c < n; c++) {
    const TOK = r1 => {
      // P1 enters top: above (r1>=1), left (c>=1), start (0,0)
      const aAbove = r1 >= 1, aLeft = c >= 1, aStart = (r1 === 0 && c === 0);
      const bUp = r1 >= 1, bRight = c <= n - 2, bEnd = (r1 === 0 && c === n - 1);
      const aAny = aAbove || aLeft || aStart;
      const bAny = bUp || bRight || bEnd;
      if (!aAny || !bAny) return false;
      const aOnlyAbove = aAbove && !aLeft && !aStart;
      const bOnlyUp = bUp && !bRight && !bEnd;
      return !(aOnlyAbove && bOnlyUp);
    };
    const BOK = r2 => {
      const aDown = r2 <= m - 2, aRight = c <= n - 2, aEnd = (r2 === m - 1 && c === n - 1);
      // P2 enters bottom: below (r2<=m-2) shares down cell, left (c>=1), start (m-1, 0)
      const bBelow = r2 <= m - 2, bLeft = c >= 1, bStart = (r2 === m - 1 && c === 0);
      const aAny = aDown || aRight || aEnd;
      const bAny = bBelow || bLeft || bStart;
      if (!aAny || !bAny) return false;
      const aOnlyDown = aDown && !aRight && !aEnd;
      const bOnlyBelow = bBelow && !bLeft && !bStart;
      return !(aOnlyDown && bOnlyBelow);
    };
    let pref = 0;
    let bestStart = NEG;
    for (let r = 0; r < m; r++) {
      if (r >= 1 && bestStart > NEG && BOK(r)) {
        const cand = bestStart + pref + grid[r][c];
        if (cand > ans) ans = cand;
      }
      if (TOK(r)) {
        const v = -pref;
        if (v > bestStart) bestStart = v;
      }
      pref += grid[r][c];
    }
  }
  return ans;
};
