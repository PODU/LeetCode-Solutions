// each operation advances every occurrence of one letter to the next letter (circular, 'z' -> 'a'). To drive
// everything to 'a', the merged frontier must sweep from the smallest present non-'a' letter value v all the way
// around to 'a', one operation per value in [v, 25] then the wrap to 'a' = 26 - v operations; every larger letter is
// absorbed as the frontier passes its value. So the answer is 26 - (smallest non-zero letter value), or 0 if the
/**
 * @param {string} s
 * @return {number}
 */
var minOperations = function (s) {
  let minV = 26;
  for (let i = 0; i < s.length; i++) {
    const v = s.charCodeAt(i) - 97;
    if (v > 0 && v < minV) minV = v;
  }
  return minV === 26 ? 0 : 26 - minV;
};
