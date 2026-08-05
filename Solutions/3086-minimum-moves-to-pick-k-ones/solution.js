// distance d costs d swaps; a created one (maxChanges) costs 2 (create adjacent +
// gathered to their median at cost sum|pos-median|) and k-w created ones at cost
// 2 each, with w >= max(0,k-maxChanges). The objective 2(k-w)+bestWindow(w) is
// forced minimum and stop once it increases. Verified against brute force
/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} maxChanges
 * @return {number}
 */
var minimumMoves = function (nums, k, maxChanges) {
  const pos = [];
  for (let i = 0; i < nums.length; i++) if (nums[i] === 1) pos.push(i);
  const m = pos.length;
  const pre = new Float64Array(m + 1);
  for (let i = 0; i < m; i++) pre[i + 1] = pre[i] + pos[i];
  const windowCost = (l, r) => {
    const mid = (l + r) >> 1, medPos = pos[mid];
    const leftCnt = mid - l, rightCnt = r - mid;
    const leftSum = pre[mid] - pre[l];
    const rightSum = pre[r + 1] - pre[mid + 1];
    return (medPos * leftCnt - leftSum) + (rightSum - medPos * rightCnt);
  };
  const bestWindow = (w) => {
    if (w <= 0) return 0;
    let best = Infinity;
    for (let l = 0; l + w - 1 < m; l++) { const c = windowCost(l, l + w - 1); if (c < best) best = c; }
    return best;
  };
  const wForced = Math.max(0, k - maxChanges);
  const wCap = Math.min(m, k);
  let ans = Infinity;
  for (let w = wForced; w <= wCap; w++) {
    const total = 2 * (k - w) + bestWindow(w);
    if (total < ans) ans = total;
    else if (w > wForced) break;
  }
  return ans;
};
