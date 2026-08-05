/**
 * @param {number[]} arr
 * @return {number}
 */
var numOfSubarrays = function(arr) {
    const MOD = 1000000007;
    let even = 1, odd = 0, parity = 0, ans = 0;
    for (const x of arr) {
        parity ^= x & 1;
        if (parity === 1) {
            ans = (ans + even) % MOD;
            odd++;
        } else {
            ans = (ans + odd) % MOD;
            even++;
        }
    }
    return ans;
};
