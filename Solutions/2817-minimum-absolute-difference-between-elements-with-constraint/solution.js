// closest value to nums[j]. O(n log n)
/**
 * @param {number[]} nums
 * @param {number} x
 * @return {number}
 */
var minAbsoluteDifference = function (nums, x) {
  let seed = 123456789;
  const nextPri = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff);
  let root = null;
  const rotR = (t) => { const l = t.l; t.l = l.r; l.r = t; return l; };
  const rotL = (t) => { const r = t.r; t.r = r.l; r.l = t; return r; };
  const insert = (t, v) => {
    if (!t) return { v, pri: nextPri(), l: null, r: null };
    if (v < t.v) { t.l = insert(t.l, v); if (t.l.pri > t.pri) t = rotR(t); }
    else { t.r = insert(t.r, v); if (t.r.pri > t.pri) t = rotL(t); }
    return t;
  };
  const query = (v) => {
    let t = root, best = Infinity;
    while (t) {
      const d = Math.abs(t.v - v);
      if (d < best) best = d;
      if (v < t.v) t = t.l;
      else if (v > t.v) t = t.r;
      else return 0;
    }
    return best;
  };
  let ans = Infinity;
  for (let j = x; j < nums.length; j++) {
    root = insert(root, nums[j - x]);
    const d = query(nums[j]);
    if (d < ans) ans = d;
  }
  return ans;
};
