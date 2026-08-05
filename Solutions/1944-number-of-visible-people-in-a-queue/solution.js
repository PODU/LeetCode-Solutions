/**
 * @param {number[]} heights
 * @return {number[]}
 */
// monotonic decreasing stack scanned right to left. For person i, pop
var canSeePersonsCount = function(heights) {
    const n = heights.length;
    const ans = new Array(n).fill(0);
    const st = []; // decreasing heights to the right
    for (let i = n - 1; i >= 0; i--) {
        let c = 0;
        while (st.length && st[st.length - 1] < heights[i]) { st.pop(); c++; }
        if (st.length) c++; // the taller blocker is also visible
        ans[i] = c;
        st.push(heights[i]);
    }
    return ans;
};
