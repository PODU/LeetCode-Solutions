/**
 * @param {number[]} nums
 * @return {number}
 */
var numOfWays = function(nums) {
    const MOD = 1000000007n;
    const n = nums.length;
    // pascal's triangle for C(n, k) mod p
    const C = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(0n));
    for (let i = 0; i <= n; i++) {
        C[i][0] = 1n;
        for (let j = 1; j <= i; j++) C[i][j] = (C[i - 1][j - 1] + C[i - 1][j]) % MOD;
    }
    const ways = arr => {
        if (arr.length <= 2) return 1n;
        const root = arr[0];
        const left = [], right = [];
        for (let i = 1; i < arr.length; i++) {
            if (arr[i] < root) left.push(arr[i]); else right.push(arr[i]);
        }
        return C[arr.length - 1][left.length] * ways(left) % MOD * ways(right) % MOD;
    };
    return Number((ways(nums) - 1n + MOD) % MOD);
};
