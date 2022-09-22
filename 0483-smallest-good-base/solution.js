/**
 * @param {string} n
 * @return {string}
 */
var smallestGoodBase = function (n) {
  var N = BigInt(n);

  function repunit(k, m) {
    var sum = 0n;
    var cur = 1n;
    for (var i = 0; i < m; i++) {
      sum += cur;
      cur *= k;
    }
    return sum;
  }

  for (var m = 60; m >= 2; m--) {
    var hi = BigInt(Math.floor(Math.pow(Number(N), 1 / (m - 1)))) + 2n;
    var lo = 2n;
    while (lo <= hi) {
      var mid = (lo + hi) >> 1n;
      var val = repunit(mid, m);
      if (val === N) return String(mid);
      if (val < N) lo = mid + 1n;
      else hi = mid - 1n;
    }
  }

  return String(N - 1n);
};
