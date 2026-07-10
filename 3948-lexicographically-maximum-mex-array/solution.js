// whole remaining array; taking the shortest prefix achieving M leaves the
// most material for later entries (equal-or-longer results are lex >=)
// shortest prefix = past the first occurrence of every v < M (M=0 -> k=1)
// current MEX under deletions. O(n) amortized (sum of M <= n)
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var maximumMEX = function (nums) {
  const n = nums.length;
  const cnt = new Int32Array(n + 2);
  for (const v of nums) if (v <= n) cnt[v]++;
  let mex = 0;
  while (cnt[mex] > 0) mex++;
  // occurrence lists per value (values > n can never affect MEX <= n)
  const occHead = new Int32Array(n + 2).fill(-1);
  const occNext = new Int32Array(n).fill(-1);
  const occTail = new Int32Array(n + 2).fill(-1);
  for (let i = 0; i < n; i++) {
    const v = nums[i];
    if (v > n) continue;
    if (occHead[v] === -1) occHead[v] = i;
    else occNext[occTail[v]] = i;
    occTail[v] = i;
  }
  const res = [];
  let start = 0;
  while (start < n) {
    const M = mex;
    let end; // exclusive
    if (M === 0) {
      end = start + 1;
    } else {
      end = start;
      for (let v = 0; v < M; v++) {
        // advance pointer past consumed indices
        while (occHead[v] !== -1 && occHead[v] < start) occHead[v] = occNext[occHead[v]];
        const pos = occHead[v];
        if (pos + 1 > end) end = pos + 1;
      }
    }
    // remove [start, end)
    for (let i = start; i < end; i++) {
      const v = nums[i];
      if (v > n) continue;
      cnt[v]--;
      if (cnt[v] === 0 && v < mex) mex = v;
    }
    res.push(M);
    start = end;
  }
  return res;
};
