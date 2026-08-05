/**
 * @param {number[]} nums
 * @return {number}
 */
var maxEqualFreq = function(nums) {
    const count = new Map(); // value -> occurrences
    const freq = new Map(); // occurrence count -> #values with it
    let maxCount = 0;
    let best = 0;

    for (let i = 0; i < nums.length; i++) {
        const v = nums[i];
        const old = count.get(v) || 0;
        if (old > 0) freq.set(old, freq.get(old) - 1);
        const now = old + 1;
        count.set(v, now);
        freq.set(now, (freq.get(now) || 0) + 1);
        if (now > maxCount) maxCount = now;

        const distinct = count.size;
        const len = i + 1;
        const ok =
            maxCount === 1 || // all singles: drop any
            (freq.get(1) === 1 && (freq.get(maxCount) || 0) * maxCount === len - 1) || // one single + uniform rest
            ((freq.get(maxCount) || 0) === 1 &&
             (freq.get(maxCount - 1) || 0) === distinct - 1); // one value one above the rest
        if (ok) best = len;
    }
    return best;
};
