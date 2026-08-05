/**
 * @param {number[]} candies
 * @param {number} k
 * @return {number}
 */
var maximumCandies = function(candies, k) {
    let total = 0, mx = 0;
    for (const c of candies) { total += c; if (c > mx) mx = c; }
    if (total < k) return 0;
    const canFeed = (x) => {
        let cnt = 0;
        for (const c of candies) { cnt += Math.floor(c / x); if (cnt >= k) return true; }
        return cnt >= k;
    };
    let lo = 1, hi = mx, ans = 0;
    while (lo <= hi) {
        const mid = lo + Math.floor((hi - lo) / 2);
        if (canFeed(mid)) { ans = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    return ans;
};
