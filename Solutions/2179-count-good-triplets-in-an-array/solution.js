/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var goodTriplets = function(nums1, nums2) {
    const n = nums1.length;
    const pos2 = new Array(n);
    for (let i = 0; i < n; i++) pos2[nums2[i]] = i;
    const B = new Array(n);
    for (let i = 0; i < n; i++) B[i] = pos2[nums1[i]];

    const bit = new Array(n + 1).fill(0);
    const upd = (i) => { for (i++; i <= n; i += i & -i) bit[i]++; };
    const qry = (i) => { let s = 0; for (i++; i > 0; i -= i & -i) s += bit[i]; return s; };

    let ans = 0;
    for (let j = 0; j < n; j++) {
        const b = B[j];
        const smallerBefore = b > 0 ? qry(b - 1) : 0;
        const greaterAfter = (n - 1 - b) - (j - smallerBefore);
        ans += smallerBefore * greaterAfter;
        upd(b);
    }
    return ans;
};
