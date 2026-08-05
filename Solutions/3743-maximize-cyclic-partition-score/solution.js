// sum of ranges = choose per arc a +element (its max) and a -element (its
// (+,-) dominoes, one per arc (zero-range arcs can always be merged away)
// {A, Ba0, Ba+, Ba-, Ca} where the wrap domino pairs the first label l1
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumScore = function (nums, k) {
  const n = nums.length;
  const S = 12; // 0:L0 1:L+ 2:L- 3:A 4:B+0 5:B++ 6:B+- 7:B-0 8:B-+ 9:B-- 10:C+ 11:C-
  const NEG = -1e18;
  const W = k + 1;
  let cur = new Float64Array(S * W).fill(NEG);
  cur[0 * W + 0] = 0; // L0, t=0
  cur[3 * W + 0] = 0; // A, t=0
  const at = (s, t) => s * W + t;
  for (let i = 0; i < n; i++) {
    const v = nums[i];
    const nx = cur.slice(); // skip transition
    const up = (idx, val) => { if (val > nx[idx]) nx[idx] = val; };
    for (let t = 0; t <= k; t++) {
      // no-wrap
      const l0 = cur[at(0, t)];
      if (l0 > NEG && t < k) { up(at(1, t + 1), l0 + v); up(at(2, t + 1), l0 - v); }
      const lp = cur[at(1, t)];
      if (lp > NEG) up(at(0, t), lp - v);
      const lm = cur[at(2, t)];
      if (lm > NEG) up(at(0, t), lm + v);
      // wrap
      const a = cur[at(3, t)];
      if (a > NEG && t < k) { up(at(4, t + 1), a + v); up(at(7, t + 1), a - v); }
      const bp0 = cur[at(4, t)];
      if (bp0 > NEG) {
        if (t < k) { up(at(5, t + 1), bp0 + v); up(at(6, t + 1), bp0 - v); }
        up(at(10, t), bp0 - v); // close wrap: last label sign -
      }
      const bpp = cur[at(5, t)];
      if (bpp > NEG) up(at(4, t), bpp - v);
      const bpm = cur[at(6, t)];
      if (bpm > NEG) up(at(4, t), bpm + v);
      const bm0 = cur[at(7, t)];
      if (bm0 > NEG) {
        if (t < k) { up(at(8, t + 1), bm0 + v); up(at(9, t + 1), bm0 - v); }
        up(at(11, t), bm0 + v); // close wrap: last label sign +
      }
      const bmp = cur[at(8, t)];
      if (bmp > NEG) up(at(7, t), bmp - v);
      const bmm = cur[at(9, t)];
      if (bmm > NEG) up(at(7, t), bmm + v);
    }
    cur = nx;
  }
  let ans = 0;
  for (let t = 1; t <= k; t++) {
    for (const s of [0, 10, 11]) {
      const val = cur[at(s, t)];
      if (val > ans) ans = val;
    }
  }
  return ans;
};
