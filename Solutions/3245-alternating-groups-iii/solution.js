// look at the n circular "gaps": gap g (between tile g and tile g+1) is a BREAK when
// colors[g] == colors[g+1]. Breaks cut the circle into maximal alternating segments;
// with B > 0 breaks there are B segments whose tile-lengths are the circular distances
// between consecutive breaks (they sum to n). A size-s alternating group is any window
// of s consecutive alternating tiles, so a segment of length L contributes
// max(0, L - s + 1) windows. Hence a type-1 query for size s is
// sum over segments of (L - s + 1) for L >= s
// = (n - sum of lengths < s) - (s-1) * (#segments - #segments with length < s)
// if B == 0 (whole circle alternating) every start works, giving n
// maintain: a Fenwick over gap positions marking breaks (for circular predecessor /
// successor of a break), and two Fenwicks over segment lengths (count and sum) so the
// type-1 answer is O(log n). A type-2 update toggles at most two gaps; toggling a break
// splits a segment (add) or merges two (remove), each O(log n)
/**
 * @param {number[]} colors
 * @param {number[][]} queries
 * @return {number[]}
 */
var numberOfAlternatingGroups = function (colors, queries) {
  const n = colors.length;
  const mod = (x) => { let r = x % n; if (r < 0) r += n; return r; };

  // ---- Fenwick over gap positions (1..n) marking breaks ----
  const bt = new Int32Array(n + 1);
  let LOG = 1; while ((LOG << 1) <= n) LOG <<= 1;
  const btUpd = (i, d) => { for (; i <= n; i += i & -i) bt[i] += d; };
  const btPre = (i) => { let s = 0; for (; i > 0; i -= i & -i) s += bt[i]; return s; };
  // smallest 1-based index whose prefix count >= k
  const btKth = (k) => { let pos = 0, r = k; for (let pw = LOG; pw > 0; pw >>= 1) { if (pos + pw <= n && bt[pos + pw] < r) { pos += pw; r -= bt[pos]; } } return pos + 1; };
  let breakCount = 0;
  const rank0 = (g) => btPre(g + 1); // breaks in gaps [0..g]
  const predCirc = (a) => { // largest break gap <= a (circular), a is 0-based (may be -1)
    if (a < 0) return btKth(breakCount) - 1;
    const r = rank0(a);
    if (r > 0) return btKth(r) - 1;
    return btKth(breakCount) - 1;
  };
  const succCirc = (a) => { // smallest break gap >= a (circular), a is 0-based (may be n)
    if (a > n - 1) return btKth(1) - 1;
    const r = a > 0 ? rank0(a - 1) : 0;
    if (r < breakCount) return btKth(r + 1) - 1;
    return btKth(1) - 1;
  };

  const cbt = new Int32Array(n + 2);
  const sbt = new Float64Array(n + 2);
  const cUpd = (i, d) => { for (; i <= n; i += i & -i) cbt[i] += d; };
  const sUpd = (i, d) => { for (; i <= n; i += i & -i) sbt[i] += d; };
  const cPre = (i) => { let s = 0; for (; i > 0; i -= i & -i) s += cbt[i]; return s; };
  const sPre = (i) => { let s = 0; for (; i > 0; i -= i & -i) s += sbt[i]; return s; };
  const addSeg = (L) => { cUpd(L, 1); sUpd(L, L); };
  const removeSeg = (L) => { cUpd(L, -1); sUpd(L, -L); };

  const addBreak = (p) => {
    if (breakCount === 0) { addSeg(n); btUpd(p + 1, 1); breakCount = 1; return; }
    const prev = predCirc(p - 1), next = succCirc(p + 1);
    const oldLen = (breakCount === 1) ? n : mod(next - prev);
    removeSeg(oldLen);
    addSeg(mod(p - prev));
    addSeg(mod(next - p));
    btUpd(p + 1, 1); breakCount++;
  };
  const removeBreak = (p) => {
    if (breakCount === 1) { removeSeg(n); btUpd(p + 1, -1); breakCount = 0; return; }
    const prev = predCirc(p - 1), next = succCirc(p + 1);
    removeSeg(mod(p - prev));
    removeSeg(mod(next - p));
    const merged = (breakCount === 2) ? n : mod(next - prev);
    addSeg(merged);
    btUpd(p + 1, -1); breakCount--;
  };

  const gapBad = new Uint8Array(n);
  for (let g = 0; g < n; g++) {
    if (colors[g] === colors[(g + 1) % n]) { gapBad[g] = 1; addBreak(g); }
  }

  const answer = (s) => {
    if (breakCount === 0) return n;
    const cntLess = cPre(s - 1); // segments with length <= s-1
    const sumLess = sPre(s - 1); // sum of their lengths
    return (n - sumLess) - (s - 1) * (breakCount - cntLess);
  };

  const retoggle = (g) => {
    const nb = colors[g] === colors[(g + 1) % n] ? 1 : 0;
    if (nb === gapBad[g]) return;
    if (nb) addBreak(g); else removeBreak(g);
    gapBad[g] = nb;
  };

  const res = [];
  for (const q of queries) {
    if (q[0] === 1) {
      res.push(answer(q[1]));
    } else {
      const idx = q[1], c = q[2];
      if (colors[idx] === c) continue;
      colors[idx] = c;
      retoggle((idx - 1 + n) % n);
      retoggle(idx);
    }
  }
  return res;
};
