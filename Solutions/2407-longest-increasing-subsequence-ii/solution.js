/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var lengthOfLIS = function(nums, k) {
    const M = 100000;
    let SIZE = 1;
    while (SIZE < M + 1) SIZE <<= 1;
    const tree = new Int32Array(2 * SIZE);
    const update = (pos, val) => {
        let i = pos + SIZE;
        if (tree[i] >= val) return;
        tree[i] = val;
        for (i >>= 1; i >= 1; i >>= 1) {
            const nv = Math.max(tree[2 * i], tree[2 * i + 1]);
            if (tree[i] === nv) break;
            tree[i] = nv;
        }
    };
    const queryMax = (l, r) => { // inclusive [l, r]
        if (l > r) return 0;
        let res = 0;
        l += SIZE; r += SIZE + 1;
        while (l < r) {
            if (l & 1) res = Math.max(res, tree[l++]);
            if (r & 1) res = Math.max(res, tree[--r]);
            l >>= 1; r >>= 1;
        }
        return res;
    };
    let ans = 0;
    for (const num of nums) {
        const best = queryMax(Math.max(1, num - k), num - 1) + 1;
        update(num, best);
        if (best > ans) ans = best;
    }
    return ans;
};
