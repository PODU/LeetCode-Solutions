/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} k
 * @return {number}
 */
var kthSmallestProduct = function(nums1, nums2, k) {
    const m = nums2.length;
    const fdiv = (x, a) => { let q = Math.trunc(x / a); while (q * a > x) q--; while ((q + 1) * a <= x) q++; return q; };   // floor, a>0
    const cdiv = (X, A) => { let q = Math.trunc(X / A); while (q * A < X) q++; while ((q - 1) * A >= X) q--; return q; };   // ceil, A>0
    const ub = (t) => { let lo = 0, hi = m; while (lo < hi) { const mid = (lo + hi) >> 1; if (nums2[mid] <= t) lo = mid + 1; else hi = mid; } return lo; }; // count b<=t
    const lb = (t) => { let lo = 0, hi = m; while (lo < hi) { const mid = (lo + hi) >> 1; if (nums2[mid] < t) lo = mid + 1; else hi = mid; } return lo; }; // first b>=t

    const countLE = (x) => {
        let cnt = 0;
        for (const a of nums1) {
            if (a > 0) cnt += ub(fdiv(x, a));
            else if (a < 0) cnt += m - lb(cdiv(-x, -a));
            else if (x >= 0) cnt += m;
        }
        return cnt;
    };

    let lo = -10000000000, hi = 10000000000;
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (countLE(mid) >= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
};
