/**
 * @param {string} s
 * @return {string[]}
 */
var letterCasePermutation = function(s) {
  const result = [];
  const chars = s.split('');
  const n = chars.length;

  const backtrack = (i) => {
    if (i === n) {
      result.push(chars.join(''));
      return;
    }
    const c = chars[i];
    if (c >= '0' && c <= '9') {
      backtrack(i + 1); // digit: single branch
    } else {
      chars[i] = c.toLowerCase();
      backtrack(i + 1);
      chars[i] = c.toUpperCase();
      backtrack(i + 1);
      chars[i] = c; // restore
    }
  };

  backtrack(0);
  return result;
};
