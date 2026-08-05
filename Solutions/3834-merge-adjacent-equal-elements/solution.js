// stack: push, then merge while the top pair is equal (leftmost-first
// semantics). O(n)
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var mergeAdjacent = function (nums) {
  const st = [];
  for (const v of nums) {
    let cur = v;
    while (st.length && st[st.length - 1] === cur) {
      cur += st.pop();
    }
    st.push(cur);
  }
  return st;
};
