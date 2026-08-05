/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} diff
 * @return {number}
 */
// rearrange nums1[i]-nums1[j] <= nums2[i]-nums2[j]+diff into
var numberOfPairs = function(nums1, nums2, diff) {
    const OFFSET = 20000; // a in [-2e4, 2e4]
    const SIZE = 60002; // covers a + diff up to ~5e4 after offset
    const bit = new Int32Array(SIZE + 1);
    const upd = (i) => { for (i++; i <= SIZE; i += i & -i) bit[i]++; };
    const qry = (i) => { if (i < 0) return 0; if (i > SIZE) i = SIZE; let s = 0; for (i++; i > 0; i -= i & -i) s += bit[i]; return s; };
    const n = nums1.length;
    let ans = 0;
    for (let j = 0; j < n; j++) {
        const aj = nums1[j] - nums2[j];
        ans += qry(aj + diff + OFFSET);
        upd(aj + OFFSET);
    }
    return ans;
};
