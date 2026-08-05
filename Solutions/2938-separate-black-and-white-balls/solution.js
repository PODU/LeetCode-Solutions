/**
 * @param {string} s
 * @return {number}
 */
var minimumSteps = function (s) {
  let ones = 0, steps = 0;
  for (const c of s) {
    if (c === '1') ones++;
    else steps += ones;
  }
  return steps;
};
