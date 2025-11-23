// if that letter's stack is non-empty, its top is the closest earlier unmarked match j -> pop it,
/**
 * @param {string} s
 * @return {number}
 */
var calculateScore = function (s) {
  const stacks = Array.from({ length: 26 }, () => []);
  let score = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i) - 97;
    const mirror = 25 - c;
    const st = stacks[mirror];
    if (st.length) { score += i - st.pop(); }
    else stacks[c].push(i);
  }
  return score;
};
