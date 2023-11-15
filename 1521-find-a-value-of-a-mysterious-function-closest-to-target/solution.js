/**
 * @param {number[]} arr
 * @param {number} target
 * @return {number}
 */
// func(arr, l, r) is the bitwise AND of arr[l..r]
var closestToTarget = function(arr, target) {
    let ans = Infinity;
    let prev = new Set();
    for (const x of arr) {
        const cur = new Set([x]);
        for (const v of prev) cur.add(v & x);
        for (const v of cur) {
            const d = Math.abs(v - target);
            if (d < ans) ans = d;
        }
        prev = cur;
    }
    return ans;
};
