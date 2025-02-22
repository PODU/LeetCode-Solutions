// simulate passes until a friend receives twice; unseen friends are losers. O(n)
/**
 * @param {number} n
 * @param {number} k
 * @return {number[]}
 */
var circularGameLosers = function (n, k) {
  const seen = new Array(n).fill(false);
  let cur = 0;
  seen[0] = true;
  for (let i = 1; ; i++) {
    cur = (cur + i * k) % n;
    if (seen[cur]) break;
    seen[cur] = true;
  }
  const res = [];
  for (let j = 0; j < n; j++) if (!seen[j]) res.push(j + 1);
  return res;
};
