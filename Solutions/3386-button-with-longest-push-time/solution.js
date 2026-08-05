// its own time). Track the max duration, breaking ties by the smaller button index. O(n)
/**
 * @param {number[][]} events
 * @return {number}
 */
var buttonWithLongestTime = function (events) {
  let bestIdx = events[0][0], bestDur = events[0][1];
  for (let i = 1; i < events.length; i++) {
    const dur = events[i][1] - events[i - 1][1];
    const idx = events[i][0];
    if (dur > bestDur || (dur === bestDur && idx < bestIdx)) { bestDur = dur; bestIdx = idx; }
  }
  return bestIdx;
};
