/**
 * @param {string} num
 * @param {number} k
 * @return {string}
 */
var removeKdigits = function(num, k) {
  const stack = [];

  for (const digit of num) {
    while (k > 0 && stack.length > 0 && stack[stack.length - 1] > digit) {
      stack.pop();
      k--;
    }
    stack.push(digit);
  }

  // remove any remaining k digits from the end
  while (k > 0) {
    stack.pop();
    k--;
  }

  let i = 0;
  while (i < stack.length && stack[i] === '0') i++;

  const result = stack.slice(i).join('');
  return result === '' ? '0' : result;
};
