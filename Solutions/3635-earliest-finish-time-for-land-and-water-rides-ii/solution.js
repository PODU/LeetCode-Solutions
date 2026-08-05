// only the minimum land finish matters. Thus land-first = min over water rides of max(minLandFinish,
/**
 * @param {number[]} landStartTime
 * @param {number[]} landDuration
 * @param {number[]} waterStartTime
 * @param {number[]} waterDuration
 * @return {number}
 */
var earliestFinishTime = function (landStartTime, landDuration, waterStartTime, waterDuration) {
  const n = landStartTime.length, m = waterStartTime.length;
  let minLandFinish = Infinity, minWaterFinish = Infinity;
  for (let i = 0; i < n; i++) minLandFinish = Math.min(minLandFinish, landStartTime[i] + landDuration[i]);
  for (let j = 0; j < m; j++) minWaterFinish = Math.min(minWaterFinish, waterStartTime[j] + waterDuration[j]);
  let ans = Infinity;
  for (let j = 0; j < m; j++) ans = Math.min(ans, Math.max(minLandFinish, waterStartTime[j]) + waterDuration[j]);
  for (let i = 0; i < n; i++) ans = Math.min(ans, Math.max(minWaterFinish, landStartTime[i]) + landDuration[i]);
  return ans;
};
