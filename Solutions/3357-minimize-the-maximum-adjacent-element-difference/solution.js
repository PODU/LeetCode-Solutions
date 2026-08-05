// missing entries (-1) are all replaced by one chosen pair (x, y). Binary-search the answer D and
// test feasibility. Fixed both-known adjacent pairs give a base lower bound. Every remaining
// constraint comes from a maximal run of -1 bounded by known value(s):
// - one known neighbor w: some filler must be within D of w
// |x-y|, so it is the best choice. Check every run against that (x, y). O(n log(maxVal))
/**
 * @param {number[]} nums
 * @return {number}
 */
var minDifference = function (nums) {
  const n = nums.length;
  let base = 0, mn = Infinity, mx = -Infinity, hasMissing = false;
  for (let i = 0; i < n; i++) {
    if (nums[i] === -1) hasMissing = true;
    if (i + 1 < n) {
      const a = nums[i], b = nums[i + 1];
      if (a !== -1 && b !== -1) { const d = Math.abs(a - b); if (d > base) base = d; }
      else if (a !== -1 && b === -1) { if (a < mn) mn = a; if (a > mx) mx = a; }
      else if (a === -1 && b !== -1) { if (b < mn) mn = b; if (b > mx) mx = b; }
    }
  }
  if (!hasMissing || mn === Infinity) return base; // nothing to fill, or no -1 touches a known value

  // enumerate runs of -1 with their known boundaries (null when open at array edge)
  const runs = [];
  let i = 0;
  while (i < n) {
    if (nums[i] === -1) {
      let j = i; while (j < n && nums[j] === -1) j++;
      const a = i > 0 ? nums[i - 1] : null;
      const b = j < n ? nums[j] : null;
      runs.push([a, b, j - i]);
      i = j;
    } else i++;
  }

  const feasibleRun = (a, b, len, x, y, D) => {
    if (a === null && b === null) return true;
    if (a === null || b === null) {
      const w = a === null ? b : a;
      return Math.abs(w - x) <= D || Math.abs(w - y) <= D;
    }
    const single = (Math.abs(a - x) <= D && Math.abs(b - x) <= D) ||
                   (Math.abs(a - y) <= D && Math.abs(b - y) <= D);
    if (single) return true;
    if (len < 2) return false; // one cell must be a single value
    const split = (Math.abs(a - x) <= D && Math.abs(b - y) <= D && Math.abs(x - y) <= D) ||
                  (Math.abs(a - y) <= D && Math.abs(b - x) <= D && Math.abs(x - y) <= D);
    return split;
  };

  const feasible = (D) => {
    if (base > D) return false;
    let x = mn + D;
    let y = mx - D;
    if (y < x) y = x; // when a single value covers all neighbors
    if (x < 1) x = 1;
    if (y < x) y = x;
    for (const [a, b, len] of runs) if (!feasibleRun(a, b, len, x, y, D)) return false;
    return true;
  };

  let lo = base, hi = mx - mn; // D never needs to exceed the neighbor spread
  if (hi < lo) hi = lo;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (feasible(mid)) hi = mid; else lo = mid + 1;
  }
  return lo;
};
