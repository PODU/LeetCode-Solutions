/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minKBitFlips = function(nums, k) {
    const n = nums.length;
    const diff = new Uint8Array(n + 1);
    let parity = 0;
    let flips = 0;

    for (let i = 0; i < n; i++) {
        parity ^= diff[i];
        if ((nums[i] ^ parity) === 0) {
            if (i + k > n) return -1;
            flips++;
            parity ^= 1;
            diff[i + k] ^= 1;
        }
    }
    return flips;
};
