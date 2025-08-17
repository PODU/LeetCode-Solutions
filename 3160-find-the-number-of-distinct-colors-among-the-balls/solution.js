// decrement the old color's count (dropping it at zero) and increment the new
/**
 * @param {number} limit
 * @param {number[][]} queries
 * @return {number[]}
 */
var queryResults = function (limit, queries) {
  const ball = new Map(), colorCnt = new Map();
  const res = [];
  for (const [b, c] of queries) {
    if (ball.has(b)) {
      const oc = ball.get(b), n = colorCnt.get(oc) - 1;
      if (n === 0) colorCnt.delete(oc); else colorCnt.set(oc, n);
    }
    ball.set(b, c);
    colorCnt.set(c, (colorCnt.get(c) || 0) + 1);
    res.push(colorCnt.size);
  }
  return res;
};
