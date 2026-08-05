/**
 * @param {number} k
 * @return {number}
 */
// greedy Zeckendorf — repeatedly subtract the largest Fibonacci
var findMinFibonacciNumbers = function(k) {
    const fibs = [1, 1];
    while (fibs[fibs.length - 1] <= k) {
        fibs.push(fibs[fibs.length - 1] + fibs[fibs.length - 2]);
    }

    let count = 0;
    let i = fibs.length - 1;
    while (k > 0) {
        if (fibs[i] <= k) {
            k -= fibs[i];
            count++;
        } else {
            i--;
        }
    }
    return count;
};
