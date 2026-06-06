// are few (~1500): enumerate them for |A| and |A n B|; count digit-sum-good
// numbers <= N with a (pos, sum, tight) digit DP over the good-sum set
/**
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
var countFancy = function (l, r) {
  const isGoodStr = str => {
    if (str.length === 1) return true;
    let inc = true, dec = true;
    for (let i = 1; i < str.length; i++) {
      if (!(str[i] > str[i - 1])) inc = false;
      if (!(str[i] < str[i - 1])) dec = false;
    }
    return inc || dec;
  };
  // enumerate all good numbers <= 1e16
  const goods = new Set();
  // strictly increasing: subsets of 1..9 in order
  for (let mask = 1; mask < (1 << 9); mask++) {
    let s = '';
    for (let d = 1; d <= 9; d++) if (mask & (1 << (d - 1))) s += d;
    goods.add(Number(s));
  }
  // strictly decreasing: subsets of 0..9 in descending order (skip lone 0)
  for (let mask = 1; mask < (1 << 10); mask++) {
    let s = '';
    for (let d = 9; d >= 0; d--) if (mask & (1 << d)) s += d;
    if (s === '0') continue;
    goods.add(Number(s));
  }
  const goodArr = [...goods];
  const goodSum = new Uint8Array(200);
  for (let s = 1; s < 200; s++) if (isGoodStr(String(s))) goodSum[s] = 1;
  const digitSum = x => {
    let t = 0;
    for (const ch of String(x)) t += +ch;
    return t;
  };
  function f(N) {
    if (N < 1) return 0;
    const s = String(N);
    const L = s.length;
    const memo = new Map();
    function go(pos, sum, tight, started) {
      if (pos === L) return started && goodSum[sum] ? 1 : 0;
      const key = (pos * 200 + sum) * 2 + (started ? 1 : 0);
      if (!tight && memo.has(key)) return memo.get(key);
      const hi = tight ? s.charCodeAt(pos) - 48 : 9;
      let res = 0;
      for (let d = 0; d <= hi; d++) {
        res += go(pos + 1, sum + d, tight && d === hi, started || d > 0);
      }
      if (!tight) memo.set(key, res);
      return res;
    }
    const B = go(0, 0, true, false);
    let A = 0, AB = 0;
    for (const g of goodArr) {
      if (g <= N) {
        A++;
        if (goodSum[digitSum(g)]) AB++;
      }
    }
    return A + B - AB;
  }
  return f(r) - f(l - 1);
};
