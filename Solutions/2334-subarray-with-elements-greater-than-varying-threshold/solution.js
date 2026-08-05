/**
 * @param {number[]} nums
 * @param {number} threshold
 * @return {number}
 */
// for a subarray of length len whose minimum element is m, "every element >
var validSubarraySize = function(nums, threshold) {
    const n = nums.length;
    const left = new Array(n), right = new Array(n);
    const st = [];
    for (let i = 0; i < n; i++) {
        while (st.length && nums[st[st.length - 1]] >= nums[i]) st.pop();
        left[i] = st.length ? st[st.length - 1] : -1;
        st.push(i);
    }
    st.length = 0;
    for (let i = n - 1; i >= 0; i--) {
        while (st.length && nums[st[st.length - 1]] >= nums[i]) st.pop();
        right[i] = st.length ? st[st.length - 1] : n;
        st.push(i);
    }
    for (let i = 0; i < n; i++) {
        const len = right[i] - left[i] - 1;
        if (nums[i] * len > threshold) return len;
    }
    return -1;
};
