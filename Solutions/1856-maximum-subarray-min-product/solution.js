/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSumMinProduct = function(nums) {
    const MOD = 1000000007n;
    const n = nums.length;
    const prefix = new Array(n + 1);
    prefix[0] = 0;
    for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + nums[i];

    const left = new Int32Array(n); // first index to the left with value < nums[i]
    const right = new Int32Array(n); // first index to the right with value < nums[i]
    const stack = [];
    for (let i = 0; i < n; i++) {
        while (stack.length && nums[stack[stack.length - 1]] >= nums[i]) stack.pop();
        left[i] = stack.length ? stack[stack.length - 1] : -1;
        stack.push(i);
    }
    stack.length = 0;
    for (let i = n - 1; i >= 0; i--) {
        while (stack.length && nums[stack[stack.length - 1]] >= nums[i]) stack.pop();
        right[i] = stack.length ? stack[stack.length - 1] : n;
        stack.push(i);
    }

    let best = 0n;
    for (let i = 0; i < n; i++) {
        const l = left[i] + 1, r = right[i] - 1; // inclusive range [l, r]
        const sum = prefix[r + 1] - prefix[l];
        const prod = BigInt(nums[i]) * BigInt(sum);
        if (prod > best) best = prod;
    }
    return Number(best % MOD);
};
