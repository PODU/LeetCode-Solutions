// process left to right with a monotonic non-decreasing stack of pending positive values. A larger value
/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
  const st = [];
  let count = 0;
  for (const x of nums) {
    while (st.length && st[st.length - 1] > x) st.pop();
    if (st.length && st[st.length - 1] === x) continue; // same level, already counted
    if (x > 0) count++;
    st.push(x);
  }
  return count;
};
