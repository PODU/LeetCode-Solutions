// sum over positions of (reversed-alphabet value: 'a'=26..'z'=1) * (1-indexed position)
/**
 * @param {string} s
 * @return {number}
 */
var reverseDegree = function (s) {
  let sum = 0;
  for (let i = 0; i < s.length; i++) sum += (26 - (s.charCodeAt(i) - 97)) * (i + 1);
  return sum;
};
