/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var kInversePairs = function (n, k) {
  var MOD = 1000000007;
  var prev = new Array(k + 1).fill(0);
  prev[0] = 1; // one array of 1..1 with 0 inverse pairs

  for (var i = 2; i <= n; i++) {
    var cur = new Array(k + 1).fill(0);
    for (var j = 0; j <= k; j++) {
      var val = prev[j];
      if (j > 0) val += cur[j - 1];
      if (j >= i) val -= prev[j - i];
      cur[j] = ((val % MOD) + MOD) % MOD;
    }
    prev = cur;
  }

  return prev[k];
};
