// the free time splits into n+1 gaps around the n meetings. Rescheduling at most k meetings while
// gaps into one contiguous free block. Answer = max sum over any window of k+1 consecutive gaps
/**
 * @param {number} eventTime
 * @param {number} k
 * @param {number[]} startTime
 * @param {number[]} endTime
 * @return {number}
 */
var maxFreeTime = function (eventTime, k, startTime, endTime) {
  const n = startTime.length;
  const gaps = new Array(n + 1);
  gaps[0] = startTime[0];
  for (let i = 1; i < n; i++) gaps[i] = startTime[i] - endTime[i - 1];
  gaps[n] = eventTime - endTime[n - 1];
  const w = k + 1, m = gaps.length;
  let sum = 0;
  for (let i = 0; i < w && i < m; i++) sum += gaps[i];
  let best = sum;
  for (let i = w; i < m; i++) { sum += gaps[i] - gaps[i - w]; if (sum > best) best = sum; }
  return best;
};
