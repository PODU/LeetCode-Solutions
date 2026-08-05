/**
 * @param {number[]} arr - sorted array containing 1 and primes
 * @param {number} k
 * @return {number[]} [p, q] such that p/q is the k-th smallest fraction
 */
var kthSmallestPrimeFraction = function(arr, k) {
    const n = arr.length;
    let lo = 0, hi = 1;

    while (true) {
        const mid = (lo + hi) / 2;
        let count = 0;
        let bestP = 0, bestQ = 1; // largest fraction <= mid seen so far
        let j = 1;

        for (let i = 0; i < n - 1; i++) {
            if (j <= i) j = i + 1;
            while (j < n && arr[i] > mid * arr[j]) j++;
            const cnt = n - j;
            count += cnt;
            if (cnt > 0 && arr[i] * bestQ > bestP * arr[j]) {
                bestP = arr[i];
                bestQ = arr[j];
            }
        }

        if (count === k) return [bestP, bestQ];
        if (count < k) lo = mid;
        else hi = mid;
    }
};
