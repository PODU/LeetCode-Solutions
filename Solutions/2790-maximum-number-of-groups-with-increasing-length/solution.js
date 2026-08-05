/**
 * @param {number[]} usageLimits
 * @return {number}
 */
var maxIncreasingGroups = function (usageLimits) {
  usageLimits.sort((a, b) => a - b);
  let sum = 0, cnt = 0;
  for (const u of usageLimits) {
    sum += u;
    if (sum >= ((cnt + 1) * (cnt + 2)) / 2) cnt++;
  }
  return cnt;
};
