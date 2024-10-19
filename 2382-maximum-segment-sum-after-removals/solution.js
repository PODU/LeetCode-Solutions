/**
 * @param {number[]} nums
 * @param {number[]} removeQueries
 * @return {number[]}
 */
var maximumSegmentSum = function(nums, removeQueries) {
    const n = nums.length;
    const parent = new Array(n).fill(-1); // -1 = inactive
    const sum = new Array(n).fill(0);
    const active = new Uint8Array(n);
    const find = (x) => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };

    const ans = new Array(n).fill(0);
    let best = 0;
    for (let i = n - 1; i >= 0; i--) {
        ans[i] = best; // max before this element is (re)added
        const q = removeQueries[i];
        parent[q] = q;
        sum[q] = nums[q];
        active[q] = 1;
        for (const nb of [q - 1, q + 1]) {
            if (nb >= 0 && nb < n && active[nb]) {
                const rq = find(q), rn = find(nb);
                if (rq !== rn) { parent[rn] = rq; sum[rq] += sum[rn]; }
            }
        }
        best = Math.max(best, sum[find(q)]);
    }
    return ans;
};
