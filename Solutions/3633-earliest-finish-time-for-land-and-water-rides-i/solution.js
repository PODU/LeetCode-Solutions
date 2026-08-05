// try every land ride paired with every water ride in both orders. Doing ride1 first: it finishes at
// start1 + dur1, then ride2 starts at max(that, start2) and finishes plus dur2. Take the minimum finish
// over all pairs and both orders. O(n*m)
/**
 * @param {number[]} landStartTime
 * @param {number[]} landDuration
 * @param {number[]} waterStartTime
 * @param {number[]} waterDuration
 * @return {number}
 */
var earliestFinishTime = function (landStartTime, landDuration, waterStartTime, waterDuration) {
  const n = landStartTime.length, m = waterStartTime.length;
  let best = Infinity;
  for (let i = 0; i < n; i++) {
    const lf = landStartTime[i] + landDuration[i];
    for (let j = 0; j < m; j++) {
      const wf = waterStartTime[j] + waterDuration[j];
      const landFirst = Math.max(lf, waterStartTime[j]) + waterDuration[j];
      const waterFirst = Math.max(wf, landStartTime[i]) + landDuration[i];
      const c = Math.min(landFirst, waterFirst);
      if (c < best) best = c;
    }
  }
  return best;
};
