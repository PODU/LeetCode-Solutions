/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumGap = function(nums) {
  const n = nums.length;
  if (n < 2) return 0;

  let min = Infinity;
  let max = -Infinity;
  for (const x of nums) {
    if (x < min) min = x;
    if (x > max) max = x;
  }
  if (min === max) return 0;

  const bucketSize = Math.ceil((max - min) / (n - 1));
  const bucketCount = Math.floor((max - min) / bucketSize) + 1;
  const bucketMin = new Array(bucketCount).fill(Infinity);
  const bucketMax = new Array(bucketCount).fill(-Infinity);

  for (const x of nums) {
    const idx = Math.floor((x - min) / bucketSize);
    if (x < bucketMin[idx]) bucketMin[idx] = x;
    if (x > bucketMax[idx]) bucketMax[idx] = x;
  }

  let maxGap = 0;
  let prevMax = min;
  for (let i = 0; i < bucketCount; i++) {
    if (bucketMin[i] === Infinity) continue; // empty bucket
    maxGap = Math.max(maxGap, bucketMin[i] - prevMax);
    prevMax = bucketMax[i];
  }
  return maxGap;
};
