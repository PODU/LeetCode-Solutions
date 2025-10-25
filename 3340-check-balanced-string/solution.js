// balanced iff the alternating digit sum (even indices minus odd indices) is zero
/**
 * @param {string} num
 * @return {boolean}
 */
var isBalanced = function (num) {
  let diff = 0;
  for (let i = 0; i < num.length; i++) diff += (i & 1) ? -(num.charCodeAt(i) - 48) : (num.charCodeAt(i) - 48);
  return diff === 0;
};
