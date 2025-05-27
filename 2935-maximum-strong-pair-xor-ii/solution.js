// counting binary trie (20 bits); for each y query the max XOR. O(n * 20)
/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumStrongPairXor = function (nums) {
  nums.sort((a, b) => a - b);
  const BITS = 20;
  // trie as flat arrays
  const cap = nums.length * (BITS + 1) + 2;
  const child = [new Int32Array(cap), new Int32Array(cap)];
  const cnt = new Int32Array(cap);
  let nodes = 1;
  const insert = (x, delta) => {
    let cur = 0;
    for (let b = BITS - 1; b >= 0; b--) {
      const bit = (x >> b) & 1;
      if (child[bit][cur] === 0) { child[bit][cur] = nodes++; }
      cur = child[bit][cur];
      cnt[cur] += delta;
    }
  };
  const query = (x) => {
    let cur = 0, res = 0;
    for (let b = BITS - 1; b >= 0; b--) {
      const bit = (x >> b) & 1;
      const want = 1 - bit;
      if (child[want][cur] !== 0 && cnt[child[want][cur]] > 0) {
        res |= 1 << b;
        cur = child[want][cur];
      } else {
        cur = child[bit][cur];
        if (cur === 0) break;
      }
    }
    return res;
  };
  let best = 0, l = 0;
  for (let r = 0; r < nums.length; r++) {
    insert(nums[r], 1);
    while (2 * nums[l] < nums[r]) { insert(nums[l], -1); l++; }
    best = Math.max(best, query(nums[r]));
  }
  return best;
};
