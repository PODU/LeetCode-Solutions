// ones only move left and cannot cross, so a chosen set Q (|Q| = m ones) is
// exceeded. O(n log n)
/**
 * @param {number[]} nums
 * @param {string} s
 * @return {number}
 */
var maximumScore = function (nums, s) {
  const n = nums.length;
  let m = 0;
  for (let i = 0; i < n; i++) if (s[i] === '1') m++;
  if (m === 0) return 0;
  const h = [];
  const push = v => {
    h.push(v);
    let i = h.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (h[p] <= h[i]) break;
      const t = h[p]; h[p] = h[i]; h[i] = t; i = p;
    }
  };
  const pop = () => {
    const top = h[0], last = h.pop();
    if (h.length) {
      h[0] = last;
      let i = 0;
      for (;;) {
        let sm = i;
        const l = 2 * i + 1, r = l + 1;
        if (l < h.length && h[l] < h[sm]) sm = l;
        if (r < h.length && h[r] < h[sm]) sm = r;
        if (sm === i) break;
        const t = h[sm]; h[sm] = h[i]; h[i] = t; i = sm;
      }
    }
    return top;
  };
  // onesBefore(t) for the sweep: maintain while going right to left
  let onesBefore = m; // ones strictly before t, start t = n
  for (let t = n - 1; t >= 0; t--) {
    if (s[t] === '1') onesBefore--;
    push(nums[t]);
    const cap = m - onesBefore;
    while (h.length > cap) pop();
  }
  let sum = 0;
  for (const v of h) sum += v;
  return sum;
};
