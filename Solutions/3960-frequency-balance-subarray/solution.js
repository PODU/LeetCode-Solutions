// freq-of-freq table, distinct count, current max freq, and lazily-advanced
// min freq. Valid iff one distinct value, or maxF == 2*minF with every
// distinct value at one of those two frequencies (both nonempty)
/**
 * @param {number[]} nums
 * @return {number}
 */
var getLength = function (nums) {
  const n = nums.length;
  // compress values
  const sorted = [...new Set(nums)].sort((a, b) => a - b);
  const id = new Map();
  sorted.forEach((v, i) => id.set(v, i));
  const a = nums.map((v) => id.get(v));
  const m = sorted.length;
  const cnt = new Int32Array(m);
  const freqCnt = new Int32Array(n + 2);
  let ans = 1;
  for (let l = 0; l < n; l++) {
    cnt.fill(0);
    freqCnt.fill(0);
    let distinct = 0, maxF = 0, minF = 1;
    for (let r = l; r < n; r++) {
      const v = a[r];
      const f = cnt[v];
      if (f === 0) distinct++;
      else freqCnt[f]--;
      cnt[v] = f + 1;
      freqCnt[f + 1]++;
      if (f + 1 > maxF) maxF = f + 1;
      if (f === 0) minF = 1;
      while (freqCnt[minF] === 0) minF++;
      let ok = false;
      if (distinct === 1) ok = true;
      else if (maxF === 2 * minF && freqCnt[minF] > 0 && freqCnt[maxF] > 0 &&
               freqCnt[minF] + freqCnt[maxF] === distinct) ok = true;
      if (ok && r - l + 1 > ans) ans = r - l + 1;
    }
  }
  return ans;
};
