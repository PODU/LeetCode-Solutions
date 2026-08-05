/**
 * @param {string} s
 * @param {string} c
 * @return {number[]}
 */
var shortestToChar = function(s, c) {
  const n = s.length;
  const res = new Array(n);
  const INF = Number.MAX_SAFE_INTEGER;

  let prev = -INF;
  for (let i = 0; i < n; i++) {
    if (s[i] === c) prev = i;
    res[i] = i - prev;
  }

  prev = INF;
  for (let i = n - 1; i >= 0; i--) {
    if (s[i] === c) prev = i;
    res[i] = Math.min(res[i], prev - i);
  }

  return res;
};
