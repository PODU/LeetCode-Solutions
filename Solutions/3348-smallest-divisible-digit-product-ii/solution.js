// (A,B,C,D) of those primes; any other prime factor makes the answer "-1". We then need the
//
// picking fewest digits (so the number can be padded with leading 1s) and, among those, the
// lexicographically smallest ascending arrangement. Fives force '5's, sevens force '7's; for the
// 2s/3s we try k sixes (each = one 2 and one 3) then cover the rest greedily with 8/4/2 and 9/3
//
// prefix of num, raising one position i to a digit g > num[i] (or any 1-9 where num has its first
// 0), and filling the remaining r positions with the minimal cover padded by leading 1s. Larger i
// scan from the top stops within O(h) positions. If no same-length X exists we fall back to the
/**
 * @param {string} num
 * @param {number} t
 * @return {string}
 */
var smallestNumber = function (num, t) {
  let A = 0, B = 0, C = 0, D = 0;
  let tt = t;
  while (tt % 2 === 0) { A++; tt /= 2; }
  while (tt % 3 === 0) { B++; tt /= 3; }
  while (tt % 5 === 0) { C++; tt /= 5; }
  while (tt % 7 === 0) { D++; tt /= 7; }
  if (tt !== 1) return "-1";

  const coverCount = (a, b, c, d) => {
    let best = Infinity;
    const mm = a < b ? a : b;
    for (let k = 0; k <= mm; k++) {
      const r2 = a - k > 0 ? a - k : 0;
      const r3 = b - k > 0 ? b - k : 0;
      const e8 = (r2 / 3) | 0, rem2 = r2 - e8 * 3;
      const n9 = (r3 / 2) | 0, rem3 = r3 - n9 * 2;
      const cnt = c + d + k + e8 + (rem2 ? 1 : 0) + n9 + (rem3 ? 1 : 0);
      if (cnt < best) best = cnt;
    }
    return best;
  };

  const coverDigits = (a, b, c, d) => {
    let best = null;
    const mm = a < b ? a : b;
    for (let k = 0; k <= mm; k++) {
      const r2 = a - k > 0 ? a - k : 0;
      const r3 = b - k > 0 ? b - k : 0;
      const e8 = (r2 / 3) | 0, rem2 = r2 - e8 * 3;
      const n9 = (r3 / 2) | 0, rem3 = r3 - n9 * 2;
      const digits = [];
      for (let i = 0; i < c; i++) digits.push(5);
      for (let i = 0; i < d; i++) digits.push(7);
      for (let i = 0; i < k; i++) digits.push(6);
      for (let i = 0; i < e8; i++) digits.push(8);
      if (rem2 === 1) digits.push(2); else if (rem2 === 2) digits.push(4);
      for (let i = 0; i < n9; i++) digits.push(9);
      if (rem3 === 1) digits.push(3);
      digits.sort((x, y) => x - y);
      if (best === null || digits.length < best.length) { best = digits; continue; }
      if (digits.length === best.length) {
        for (let i = 0; i < digits.length; i++) {
          if (digits[i] !== best[i]) { if (digits[i] < best[i]) best = digits; break; }
        }
      }
    }
    return best === null ? [] : best;
  };

  const dexp = (g) => {
    switch (g) {
      case 2: return [1, 0, 0, 0];
      case 3: return [0, 1, 0, 0];
      case 4: return [2, 0, 0, 0];
      case 5: return [0, 0, 1, 0];
      case 6: return [1, 1, 0, 0];
      case 7: return [0, 0, 0, 1];
      case 8: return [3, 0, 0, 0];
      case 9: return [0, 2, 0, 0];
      default: return [0, 0, 0, 0]; // 0 and 1
    }
  };

  const L = num.length;
  const digs = new Uint8Array(L);
  for (let i = 0; i < L; i++) digs[i] = num.charCodeAt(i) - 48;

  const pre = new Array(L + 1);
  pre[0] = [0, 0, 0, 0];
  for (let i = 0; i < L; i++) {
    const e = dexp(digs[i]);
    pre[i + 1] = [pre[i][0] + e[0], pre[i][1] + e[1], pre[i][2] + e[2], pre[i][3] + e[3]];
  }

  let z0 = L;
  for (let i = 0; i < L; i++) if (digs[i] === 0) { z0 = i; break; }

  const covers = (e) => e[0] >= A && e[1] >= B && e[2] >= C && e[3] >= D;
  if (z0 === L && covers(pre[L])) return num;

  const maxI = Math.min(z0, L - 1);
  for (let i = maxI; i >= 0; i--) {
    const p = pre[i];
    const r = L - 1 - i;
    const lowG = Math.max(1, digs[i] + 1);
    for (let g = lowG; g <= 9; g++) {
      const e = dexp(g);
      let n2 = A - p[0] - e[0]; if (n2 < 0) n2 = 0;
      let n3 = B - p[1] - e[1]; if (n3 < 0) n3 = 0;
      let n5 = C - p[2] - e[2]; if (n5 < 0) n5 = 0;
      let n7 = D - p[3] - e[3]; if (n7 < 0) n7 = 0;
      if (coverCount(n2, n3, n5, n7) <= r) {
        const heavy = coverDigits(n2, n3, n5, n7);
        const suffix = '1'.repeat(r - heavy.length) + heavy.join('');
        return num.slice(0, i) + String(g) + suffix;
      }
    }
  }

  // fall back to the shortest longer number
  const heavy = coverDigits(A, B, C, D);
  const h = heavy.length;
  const len = h <= L ? L + 1 : h;
  return '1'.repeat(len - h) + heavy.join('');
};
