// n+1 gaps around n meetings. Moving at most one meeting (order may change): meeting i can always
// too -> gaps[i]+dur+gaps[i+1]. Track the top-3 gaps by size so we can always find one outside the
// two excluded indices. O(n)
/**
 * @param {number} eventTime
 * @param {number[]} startTime
 * @param {number[]} endTime
 * @return {number}
 */
var maxFreeTime = function (eventTime, startTime, endTime) {
  const n = startTime.length;
  const gaps = new Array(n + 1);
  gaps[0] = startTime[0];
  for (let i = 1; i < n; i++) gaps[i] = startTime[i] - endTime[i - 1];
  gaps[n] = eventTime - endTime[n - 1];
  // indices of the three largest gaps
  const top = [];
  for (let i = 0; i < gaps.length; i++) {
    top.push(i);
    top.sort((a, b) => gaps[b] - gaps[a]);
    if (top.length > 3) top.pop();
  }
  let best = 0;
  for (let i = 0; i < n; i++) {
    const dur = endTime[i] - startTime[i];
    let cand = gaps[i] + gaps[i + 1];
    for (const idx of top) {
      if (idx !== i && idx !== i + 1) { if (gaps[idx] >= dur) cand += dur; break; }
    }
    if (cand > best) best = cand;
  }
  return best;
};
