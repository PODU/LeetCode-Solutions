// need indices p<q<r<s with gaps > 1 and nums[p]*nums[r] == nums[q]*nums[s], i.e.
// nums[p]/nums[q] == nums[s]/nums[r]. Assign each quadruple uniquely to its q. Sweep q left to right:
// - leftValFreq holds values at indices [0, q-2] (a valid p)
// r >= q+2 and s >= r+2; it shrinks as q grows (drop pairs with r == q+1)
/**
 * @param {number[]} nums
 * @return {number}
 */
var numberOfSubsequences = function (nums) {
  const n = nums.length;
  const gcd = (a, b) => { while (b) { const t = a % b; a = b; b = t; } return a; };
  const key = (x, y) => { const g = gcd(x, y); return (x / g) * 2001 + (y / g); };

  // right pairs grouped by r
  const pairsByR = Array.from({ length: n }, () => []);
  for (let r = 0; r < n; r++) {
    for (let s = r + 2; s < n; s++) pairsByR[r].push(key(nums[s], nums[r]));
  }
  const rightBeyond = new Map();
  const addPairs = (r) => { for (const kk of pairsByR[r]) rightBeyond.set(kk, (rightBeyond.get(kk) || 0) + 1); };
  const remPairs = (r) => { for (const kk of pairsByR[r]) { const c = rightBeyond.get(kk) - 1; if (c === 0) rightBeyond.delete(kk); else rightBeyond.set(kk, c); } };
  // init: for q = 0, valid r >= 2
  for (let r = 2; r < n; r++) addPairs(r);

  const leftFreq = new Map();
  let total = 0;
  for (let q = 0; q < n; q++) {
    if (q >= 1 && q + 1 < n) remPairs(q + 1); // pairs with r == q+1 are no longer valid (r >= q+2)
    if (q >= 2) { const a = nums[q - 2]; leftFreq.set(a, (leftFreq.get(a) || 0) + 1); }
    const vq = nums[q];
    if (rightBeyond.size && leftFreq.size) {
      for (const [a, cnt] of leftFreq) {
        const kk = key(a, vq);
        const rb = rightBeyond.get(kk);
        if (rb) total += cnt * rb;
      }
    }
  }
  return total;
};
