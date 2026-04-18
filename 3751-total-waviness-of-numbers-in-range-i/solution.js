// range <= 1e5: count peaks/valleys per number directly. O((num2-num1)*digits)
/**
 * @param {number} num1
 * @param {number} num2
 * @return {number}
 */
var totalWaviness = function (num1, num2) {
  let ans = 0;
  for (let x = num1; x <= num2; x++) {
    const s = String(x);
    for (let i = 1; i + 1 < s.length; i++) {
      const a = s.charCodeAt(i - 1), b = s.charCodeAt(i), c = s.charCodeAt(i + 1);
      if ((b > a && b > c) || (b < a && b < c)) ans++;
    }
  }
  return ans;
};
