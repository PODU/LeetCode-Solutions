/**
 * @param {string} s
 * @return {string}
 */
var removeDuplicateLetters = function(s) {
  const n = s.length;
  const last = new Array(26).fill(-1);
  const A = 97; // 'a'
  for (let i = 0; i < n; i++) last[s.charCodeAt(i) - A] = i;

  const inStack = new Array(26).fill(false);
  const stack = [];

  for (let i = 0; i < n; i++) {
    const c = s.charCodeAt(i) - A;
    if (inStack[c]) continue;

    // pop larger chars that still appear later
    while (
      stack.length > 0 &&
      stack[stack.length - 1] > c &&
      last[stack[stack.length - 1]] > i
    ) {
      inStack[stack.pop()] = false;
    }

    stack.push(c);
    inStack[c] = true;
  }

  let out = '';
  for (let i = 0; i < stack.length; i++) out += String.fromCharCode(stack[i] + A);
  return out;
};
