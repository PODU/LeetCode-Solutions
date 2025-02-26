// stack: pop when top+current forms "AB" or "CD". Leftover size is the answer. O(n)
/**
 * @param {string} s
 * @return {number}
 */
var minLength = function (s) {
  const st = [];
  for (const ch of s) {
    const top = st[st.length - 1];
    if ((top === 'A' && ch === 'B') || (top === 'C' && ch === 'D')) st.pop();
    else st.push(ch);
  }
  return st.length;
};
