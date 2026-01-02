// swapping backward is free, so reaching position i just needs paying the cheapest person among
// 0..i once, then sliding forward for free: answer[i] = prefix minimum of cost
/**
 * @param {number[]} cost
 * @return {number[]}
 */
var minCosts = function (cost) {
  const n = cost.length, ans = new Array(n);
  let m = Infinity;
  for (let i = 0; i < n; i++) { if (cost[i] < m) m = cost[i]; ans[i] = m; }
  return ans;
};
