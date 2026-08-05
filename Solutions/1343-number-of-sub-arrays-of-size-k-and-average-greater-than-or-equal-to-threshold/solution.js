/**
 * @param {number[]} arr
 * @param {number} k
 * @param {number} threshold
 * @return {number}
 */
// fixed-size sliding window; compare sum against k * threshold
var numOfSubarrays = function(arr, k, threshold) {
    const need = k * threshold;
    let sum = 0;
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
        if (i >= k) sum -= arr[i - k];
        if (i >= k - 1 && sum >= need) count++;
    }
    return count;
};
