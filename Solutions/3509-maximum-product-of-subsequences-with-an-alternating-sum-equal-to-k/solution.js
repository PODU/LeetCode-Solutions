// build subsequences element by element. State = (parity of the next position, alternating sum so far,
// product so far, capped at limit+1 = OVER). Reachability set updated per element: a new element can
// product). At the end take the max product (<= limit) among states whose alternating sum == k
/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} limit
 * @return {number}
 */
var maxProduct = function (nums, k, limit) {
  const OFF = 1800, RANGE = 3601, PROD = limit + 2, OVER = limit + 1;
  const seen = new Uint8Array(2 * RANGE * PROD);
  const idx = (p, as, pr) => (p * RANGE + (as + OFF)) * PROD + pr;
  let cur = [];
  const tryAdd = (p, as, pr, list) => {
    if (as < -OFF || as > OFF) return;
    const id = idx(p, as, pr);
    if (!seen[id]) { seen[id] = 1; list.push(p, as, pr); }
  };
  for (const v of nums) {
    const nl = [];
    tryAdd(1, v, v > limit ? OVER : v, nl); // fresh single element at position 0 (+v)
    for (let t = 0; t < cur.length; t += 3) {
      const p = cur[t], as = cur[t + 1], pr = cur[t + 2];
      const np = p ^ 1;
      const nas = p === 0 ? as + v : as - v;
      let npr;
      if (pr === OVER) npr = v === 0 ? 0 : OVER;
      else { const m = pr * v; npr = m > limit ? OVER : m; }
      tryAdd(np, nas, npr, nl);
    }
    for (let t = 0; t < nl.length; t++) cur.push(nl[t]);
  }
  let ans = -1;
  for (let t = 0; t < cur.length; t += 3) {
    if (cur[t + 1] === k && cur[t + 2] !== OVER && cur[t + 2] > ans) ans = cur[t + 2];
  }
  return ans;
};
