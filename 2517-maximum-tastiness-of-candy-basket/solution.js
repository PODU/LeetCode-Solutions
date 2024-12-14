/**
 * @param {number[]} price
 * @param {number} k
 * @return {number}
 */
var maximumTastiness = function(price, k) {
    price.sort((a, b) => a - b);
    const n = price.length;
    const canPick = (d) => {
        let count = 1, last = price[0];
        for (let i = 1; i < n; i++) {
            if (price[i] - last >= d) { count++; last = price[i]; if (count >= k) return true; }
        }
        return count >= k;
    };
    let lo = 0, hi = price[n - 1] - price[0];
    while (lo < hi) {
        const mid = Math.ceil((lo + hi) / 2);
        if (canPick(mid)) lo = mid; else hi = mid - 1;
    }
    return lo;
};
