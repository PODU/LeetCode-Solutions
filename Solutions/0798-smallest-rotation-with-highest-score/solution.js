/**
 * @param {number[]} nums
 * @return {number}
 */
var bestRotation = function(nums) {
    const n = nums.length;
    // diff is a standard difference array over k in [0, n)
    const diff = new Array(n + 1).fill(0);

    for (let i = 0; i < n; i++) {
        diff[0] += 1;
        diff[n] -= 1;

        if (nums[i] === 0) continue;

        // failing circular k-range: [i - nums[i] + 1, i] (mod n)
        const lo = ((i - nums[i] + 1) % n + n) % n;
        const hi = i; // already in [0, n)

        if (lo <= hi) {
            diff[lo] -= 1;
            diff[hi + 1] += 1;
        } else {
            // range wraps around the end of the array
            diff[lo] -= 1;
            diff[n] += 1;
            diff[0] -= 1;
            diff[hi + 1] += 1;
        }
    }

    let best = -1;
    let bestK = 0;
    let running = 0;
    for (let k = 0; k < n; k++) {
        running += diff[k];
        if (running > best) {
            best = running;
            bestK = k;
        }
    }
    return bestK;
};
