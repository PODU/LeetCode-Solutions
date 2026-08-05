// every letter must keep >= 1 copy. Greedy stack: pop a larger top when
// another copy exists later or the stack already holds a second copy; push
/**
 * @param {string} s
 * @return {string}
 */
var lexSmallestAfterDeletion = function (s) {
  const n = s.length;
  const later = new Int32Array(26);
  for (let i = 0; i < n; i++) later[s.charCodeAt(i) - 97]++;
  const inStack = new Int32Array(26);
  const st = [];
  for (let i = 0; i < n; i++) {
    const c = s.charCodeAt(i) - 97;
    later[c]--;
    while (st.length) {
      const t = st[st.length - 1];
      if (t > c && (later[t] > 0 || inStack[t] > 1)) {
        st.pop();
        inStack[t]--;
      } else break;
    }
    st.push(c);
    inStack[c]++;
  }
  while (st.length && inStack[st[st.length - 1]] > 1) {
    inStack[st[st.length - 1]]--;
    st.pop();
  }
  return st.map(c => String.fromCharCode(97 + c)).join('');
};
