// mark existing coverage with a diff array, then greedy: at the leftmost
// dark position p place a radius-1 bulb at p+1 (covers p..p+2). O(n)
/**
 * @param {number[]} lights
 * @return {number}
 */
var minLights = function (lights) {
  const n = lights.length;
  const diff = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) {
    const v = lights[i];
    if (v > 0) {
      diff[Math.max(0, i - v)]++;
      diff[Math.min(n - 1, i + v) + 1]--;
    }
  }
  let cov = 0, ans = 0;
  let i = 0;
  const run = new Int32Array(n);
  for (let j = 0; j < n; j++) {
    cov += diff[j];
    run[j] = cov > 0 ? 1 : 0;
  }
  while (i < n) {
    if (run[i]) { i++; continue; }
    ans++;
    i += 3; // bulb at i+1 covers i, i+1, i+2
  }
  return ans;
};
