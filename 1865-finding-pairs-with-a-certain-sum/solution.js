/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 */
var FindSumPairs = function(nums1, nums2) {
    this.nums1 = nums1;
    this.nums2 = nums2;
    this.freq2 = new Map();
    for (const x of nums2) this.freq2.set(x, (this.freq2.get(x) || 0) + 1);
};

/**
 * @param {number} index
 * @param {number} val
 * @return {void}
 */
FindSumPairs.prototype.add = function(index, val) {
    const old = this.nums2[index];
    this.freq2.set(old, this.freq2.get(old) - 1);
    const nv = old + val;
    this.nums2[index] = nv;
    this.freq2.set(nv, (this.freq2.get(nv) || 0) + 1);
};

/**
 * @param {number} tot
 * @return {number}
 */
FindSumPairs.prototype.count = function(tot) {
    let c = 0;
    for (const x of this.nums1) {
        const need = tot - x;
        if (this.freq2.has(need)) c += this.freq2.get(need);
    }
    return c;
};
