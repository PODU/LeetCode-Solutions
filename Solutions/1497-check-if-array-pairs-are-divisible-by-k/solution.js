/**
 * @param {number[]} arr
 * @param {number} k
 * @return {boolean}
 */
var canArrange = function(arr, k) {
    const cnt = new Array(k).fill(0);
    for (const x of arr) cnt[((x % k) + k) % k]++;
    if (cnt[0] % 2 !== 0) return false;
    for (let r = 1; r * 2 < k; r++) {
        if (cnt[r] !== cnt[k - r]) return false;
    }
    if (k % 2 === 0 && cnt[k / 2] % 2 !== 0) return false;
    return true;
};
