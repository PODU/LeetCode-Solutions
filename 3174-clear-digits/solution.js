// each digit deletes the nearest non-digit to its left: a stack where non-digits
/**
 * @param {string} s
 * @return {string}
 */
var clearDigits = function (s) {
  const st = [];
  for (const c of s) { if (c >= '0' && c <= '9') st.pop(); else st.push(c); }
  return st.join('');
};
