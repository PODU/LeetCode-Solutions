/**
 * @param {number[]} nums
 * @return {number}
 */
var maxDigitRange = function (nums) {
  const range = (x) => {
    let mn = 9, mx = 0;
    while (x > 0) {
      const d = x % 10;
      if (d < mn) mn = d;
      if (d > mx) mx = d;
      x = Math.floor(x / 10);
    }
    return mx - mn;
  };
  let best = -1, sum = 0;
  for (const v of nums) {
    const r = range(v);
    if (r > best) { best = r; sum = v; }
    else if (r === best) sum += v;
  }
  return sum;
};
