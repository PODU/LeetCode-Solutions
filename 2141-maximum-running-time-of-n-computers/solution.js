/**
 * @param {number} n
 * @param {number[]} batteries
 * @return {number}
 */
var maxRunTime = function(n, batteries) {
    let hi = 0;
    for (const b of batteries) hi += b;
    hi = Math.floor(hi / n);
    let lo = 1, ans = 0;
    while (lo <= hi) {
        const mid = lo + Math.floor((hi - lo) / 2);
        let sum = 0;
        for (const b of batteries) sum += Math.min(b, mid);
        if (sum >= n * mid) { ans = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    return ans;
};
