/**
 * @param {number[]} arr
 * @return {number}
 */
var sumSubarrayMins = function(arr) {
    const MOD = 1000000007;
    const n = arr.length;

    const left = new Array(n); // distance to previous strictly smaller
    const right = new Array(n); // distance to next smaller-or-equal
    const stack = [];

    for (let i = 0; i < n; i++) {
        while (stack.length > 0 && arr[stack[stack.length - 1]] >= arr[i]) stack.pop();
        left[i] = stack.length === 0 ? i + 1 : i - stack[stack.length - 1];
        stack.push(i);
    }
    stack.length = 0;
    for (let i = n - 1; i >= 0; i--) {
        while (stack.length > 0 && arr[stack[stack.length - 1]] > arr[i]) stack.pop();
        right[i] = stack.length === 0 ? n - i : stack[stack.length - 1] - i;
        stack.push(i);
    }

    let total = 0;
    for (let i = 0; i < n; i++) {
        total = (total + arr[i] * left[i] % MOD * right[i]) % MOD;
    }
    return total;
};
