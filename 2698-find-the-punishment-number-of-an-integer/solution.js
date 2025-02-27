// for each i, backtrack over partitions of the digits of i*i seeking sum == i
/**
 * @param {number} n
 * @return {number}
 */
var punishmentNumber = function (n) {
  const can = (s, target, pos) => {
    if (pos === s.length) return target === 0;
    let num = 0;
    for (let k = pos; k < s.length; k++) {
      num = num * 10 + (s.charCodeAt(k) - 48);
      if (num > target) break;
      if (can(s, target - num, k + 1)) return true;
    }
    return false;
  };
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    const sq = i * i;
    if (can(String(sq), i, 0)) sum += sq;
  }
  return sum;
};
