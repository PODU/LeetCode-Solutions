/**
 * @param {string} digits
 * @return {string[]}
 */
// backtracking over the digit->letters mapping
var letterCombinations = function (digits) {
  if (!digits.length) return [];
  const map = { 2: 'abc', 3: 'def', 4: 'ghi', 5: 'jkl', 6: 'mno', 7: 'pqrs', 8: 'tuv', 9: 'wxyz' };
  const res = [];
  const backtrack = (i, cur) => {
    if (i === digits.length) { res.push(cur); return; }
    for (const c of map[digits[i]]) backtrack(i + 1, cur + c);
  };
  backtrack(0, '');
  return res;
};
