/**
 * @param {number[]} arr
 * @return {number}
 */
var mctFromLeafValues = function(arr) {
    let cost = 0;
    const stack = [Infinity];

    for (const v of arr) {
        while (stack[stack.length - 1] <= v) {
            const mid = stack.pop();
            cost += mid * Math.min(stack[stack.length - 1], v);
        }
        stack.push(v);
    }
    while (stack.length > 2) {
        cost += stack.pop() * stack[stack.length - 1];
    }
    return cost;
};
