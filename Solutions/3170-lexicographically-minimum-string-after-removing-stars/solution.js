// each '*' deletes the smallest character to its left, breaking ties by removing
// stack. Emit the survivors in order. O(n * 26)
/**
 * @param {string} s
 * @return {string}
 */
var clearStars = function (s) {
  const stacks = Array.from({ length: 26 }, () => []);
  const removed = new Array(s.length).fill(false);
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '*') {
      removed[i] = true;
      for (let c = 0; c < 26; c++) if (stacks[c].length) { removed[stacks[c].pop()] = true; break; }
    } else stacks[s.charCodeAt(i) - 97].push(i);
  }
  let res = '';
  for (let i = 0; i < s.length; i++) if (!removed[i]) res += s[i];
  return res;
};
