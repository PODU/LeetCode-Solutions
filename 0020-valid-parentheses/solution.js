/**
 * @param {string} s
 * @return {boolean}
 */
// stack; push expected closer, mismatch or leftover => invalid
var isValid = function (s) {
  const close = { '(': ')', '[': ']', '{': '}' };
  const stack = [];
  for (const c of s) {
    if (close[c]) stack.push(close[c]);
    else if (stack.pop() !== c) return false;
  }
  return stack.length === 0;
};
