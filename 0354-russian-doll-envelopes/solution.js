/**
 * @param {number[][]} envelopes
 * @return {number}
 */
var maxEnvelopes = function (envelopes) {
  const n = envelopes.length;
  if (n === 0) return 0;

  envelopes.sort((a, b) => (a[0] - b[0]) || (b[1] - a[1]));

  const tails = []; // tails[i] = smallest possible tail of an LIS of length i+1
  for (let i = 0; i < n; i++) {
    const h = envelopes[i][1];
    let lo = 0;
    let hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] < h) {
        lo = mid + 1;
      } else {
        hi = mid;
      }
    }
    tails[lo] = h;
  }

  return tails.length;
};
