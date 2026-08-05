// battery[i] > tested. O(n)
/**
 * @param {number[]} batteryPercentages
 * @return {number}
 */
var countTestedDevices = function (batteryPercentages) {
  let tested = 0;
  for (const b of batteryPercentages) if (b > tested) tested++;
  return tested;
};
