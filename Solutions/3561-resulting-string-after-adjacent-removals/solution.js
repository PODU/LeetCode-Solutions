// repeatedly removing the leftmost adjacent pair of alphabet-consecutive characters is exactly a
// left-to-right stack reduction: push each character, but if it and the current stack top are
// consecutive in the (circular) alphabet, pop instead. What remains on the stack is the final string
/**
 * @param {string} s
 * @return {string}
 */
var resultingString = function (s) {
  const st = [];
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    if (st.length) {
      const d = Math.abs(st[st.length - 1] - c);
      if (d === 1 || d === 25) { st.pop(); continue; }
    }
    st.push(c);
  }
  return String.fromCharCode(...st);
};
