// optimal y is a palindrome near the median. Generate candidate palindromes by
// mirroring the median's first half (prefix-1, prefix, prefix+1), evaluate cost
// for each, take the min. O(n log n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumCost = function (nums) {
  nums.sort((a, b) => a - b);
  const n = nums.length;
  const med = nums[Math.floor((n - 1) / 2)];
  const makePal = (prefix, len) => {
    const p = String(prefix);
    const head = p.slice(0, Math.ceil(len / 2));
    const tail = head.slice(0, Math.floor(len / 2)).split('').reverse().join('');
    return parseInt(head + tail, 10);
  };
  const candidates = new Set();
  const s = String(med);
  const len = s.length;
  const half = parseInt(s.slice(0, Math.ceil(len / 2)), 10);
  for (const h of [half - 1, half, half + 1]) {
    if (h > 0) {
      const hs = String(h);
      // same digit-count reconstruction; length may shift when prefix rolls over
      const L = hs.length === String(half).length ? len : (h < half ? len - 1 : len + 1);
      candidates.add(makePal(h, L));
    }
  }
  candidates.add(makePal(1, 1));
  candidates.add(Math.pow(10, len - 1) - 1); // 99…9 (len-1 digits)
  candidates.add(Math.pow(10, len) - 1); // 99…9 (len digits)
  candidates.add(Math.pow(10, len) + 1); // 10…01
  const cost = (y) => {
    let c = 0;
    for (const x of nums) c += Math.abs(x - y);
    return c;
  };
  let best = Infinity;
  for (const y of candidates) if (y > 0) best = Math.min(best, cost(y));
  return best;
};
