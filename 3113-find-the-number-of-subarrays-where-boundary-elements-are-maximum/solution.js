// A valid subarray has first == last == its maximum. Keep a decreasing monotonic
// stack of [value, count]. For each element pop smaller values; if the top equals
// O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var numberOfSubarrays = function (nums) {
  let ans = 0;
  const st = []; // [value, count]
  for (const x of nums) {
    while (st.length && st[st.length - 1][0] < x) st.pop();
    if (st.length && st[st.length - 1][0] === x) st[st.length - 1][1]++;
    else st.push([x, 1]);
    ans += st[st.length - 1][1];
  }
  return ans;
};
