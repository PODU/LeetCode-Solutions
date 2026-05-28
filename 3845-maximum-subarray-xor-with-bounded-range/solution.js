// two pointers (max/min deques) give the minimal valid l per r; keep prefix
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxXor = function (nums, k) {
  const n = nums.length;
  const B = 15;
  const cap = 2 * (n + 1) * B + 4;
  const ch = new Int32Array(2 * cap);
  const cnt = new Int32Array(cap);
  let tot = 1; // node 0 = root
  const insert = (v, d) => {
    let cur = 0;
    for (let b = B - 1; b >= 0; b--) {
      const bit = (v >> b) & 1;
      let nx = ch[2 * cur + bit];
      if (nx === 0) { nx = tot++; ch[2 * cur + bit] = nx; }
      cur = nx;
      cnt[cur] += d;
    }
  };
  const queryMax = v => {
    let cur = 0, res = 0;
    for (let b = B - 1; b >= 0; b--) {
      const bit = (v >> b) & 1;
      const want = 1 - bit;
      const nx = ch[2 * cur + want];
      if (nx !== 0 && cnt[nx] > 0) { res |= 1 << b; cur = nx; }
      else cur = ch[2 * cur + bit];
    }
    return res;
  };
  const P = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) P[i + 1] = P[i] ^ nums[i];
  const maxD = new Int32Array(n), minD = new Int32Array(n);
  let maxH = 0, maxT = 0, minH = 0, minT = 0;
  let l = 0, ans = 0;
  for (let r = 0; r < n; r++) {
    while (maxT > maxH && nums[maxD[maxT - 1]] <= nums[r]) maxT--;
    maxD[maxT++] = r;
    while (minT > minH && nums[minD[minT - 1]] >= nums[r]) minT--;
    minD[minT++] = r;
    insert(P[r], 1); // candidate l = r
    while (nums[maxD[maxH]] - nums[minD[minH]] > k) {
      insert(P[l], -1);
      l++;
      if (maxD[maxH] < l) maxH++;
      if (minD[minH] < l) minH++;
    }
    const best = queryMax(P[r + 1]);
    if (best > ans) ans = best;
  }
  return ans;
};
