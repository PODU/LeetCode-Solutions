// pointer over the sorted order. Record the unmarked sum after each query. O((n+q) log n)
/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var unmarkedSumArray = function (nums, queries) {
  const n = nums.length;
  const order = [...Array(n).keys()].sort((a, b) => nums[a] - nums[b] || a - b);
  const marked = new Array(n).fill(false);
  let total = nums.reduce((a, b) => a + b, 0);
  let ptr = 0;
  const res = [];
  for (const [idx, k] of queries) {
    if (!marked[idx]) { marked[idx] = true; total -= nums[idx]; }
    let cnt = k;
    while (cnt > 0 && ptr < n) {
      const j = order[ptr];
      if (!marked[j]) { marked[j] = true; total -= nums[j]; cnt--; }
      ptr++;
    }
    res.push(total);
  }
  return res;
};
