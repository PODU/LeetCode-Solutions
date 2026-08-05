// same trade as I, but the trade is constrained to the substring s[l..r] (augmented with '1' on both
// ends); the answer still counts active sections in the WHOLE string: total ones + best gain. A valid
// 1-block must lie strictly inside [l,r] (touching l or r merges with the augmented '1' and is not
// "surrounded by 0s"). Its gain = (left 0-block clipped to [l,r]) + (right 0-block clipped to [l,r])
// 1-run = len(left 0-run)+len(right 0-run). A sparse table gives the max full-val over interior 1-runs
// of a query, and the (at most) two boundary 1-runs get their clipped gain computed directly
// O((n+q) log n)
/**
 * @param {string} s
 * @param {number[][]} queries
 * @return {number[]}
 */
var maxActiveSectionsAfterTrade = function (s, queries) {
  const n = s.length;
  const ones = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) ones[i + 1] = ones[i] + (s[i] === '1' ? 1 : 0);

  const rStart = [], rEnd = [], rChar = [];
  { let i = 0; while (i < n) { let j = i; while (j < n && s[j] === s[i]) j++; rStart.push(i); rEnd.push(j - 1); rChar.push(s[i]); i = j; } }
  const R = rStart.length;
  const rLen = (i) => rEnd[i] - rStart[i] + 1;
  const posRun = new Int32Array(n);
  for (let i = 0; i < R; i++) for (let p = rStart[i]; p <= rEnd[i]; p++) posRun[p] = i;

  // val[i] = full gain of 1-run i (needs both 0-neighbours); -1 otherwise
  const val = new Int32Array(R).fill(-1);
  for (let i = 1; i < R - 1; i++) if (rChar[i] === '1') val[i] = rLen(i - 1) + rLen(i + 1);
  const LOG = Math.max(1, Math.floor(Math.log2(R)) + 1);
  const sp = [val];
  for (let k = 1; (1 << k) <= R; k++) {
    const prev = sp[k - 1], cur = new Int32Array(R - (1 << k) + 1);
    for (let i = 0; i + (1 << k) <= R; i++) cur[i] = Math.max(prev[i], prev[i + (1 << (k - 1))]);
    sp.push(cur);
  }
  const rangeMax = (lo, hi) => { // inclusive
    if (lo > hi) return -1;
    const k = Math.floor(Math.log2(hi - lo + 1));
    return Math.max(sp[k][lo], sp[k][hi - (1 << k) + 1]);
  };

  const ans = new Array(queries.length);
  for (let q = 0; q < queries.length; q++) {
    const l = queries[q][0], r = queries[q][1];
    const onesTotal = ones[n];
    const rl = posRun[l], rr = posRun[r];
    let G = 0;
    if (rl !== rr) {
      // firstI / lastI = first/last qualifying 1-run
      let firstI = (rChar[rl] === '1') ? rl + 2 : rl + 1;
      let lastI = (rChar[rr] === '1') ? rr - 2 : rr - 1;
      const gain = (i) => {
        const leftLen = (i - 1 === rl && rChar[rl] === '0') ? (rStart[i] - l) : rLen(i - 1);
        const rightLen = (i + 1 === rr && rChar[rr] === '0') ? (r - rEnd[i]) : rLen(i + 1);
        return leftLen + rightLen;
      };
      const valid = (i) => i >= 1 && i <= R - 2 && rChar[i] === '1' && rStart[i] > l && rEnd[i] < r;
      if (valid(firstI) && valid(lastI) && firstI <= lastI) {
        G = Math.max(G, gain(firstI), gain(lastI));
        const mm = rangeMax(firstI + 1, lastI - 1);
        if (mm > G) G = mm;
      } else if (valid(firstI)) {
        G = Math.max(G, gain(firstI));
      } else if (valid(lastI)) {
        G = Math.max(G, gain(lastI));
      }
    }
    ans[q] = onesTotal + G;
  }
  return ans;
};
