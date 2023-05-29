/**
 * @param {number[]} customers
 * @param {number[]} grumpy
 * @param {number} minutes
 * @return {number}
 */
var maxSatisfied = function(customers, grumpy, minutes) {
    const n = customers.length;
    let base = 0;
    for (let i = 0; i < n; i++) {
        if (grumpy[i] === 0) base += customers[i];
    }

    let gain = 0;
    let bestGain = 0;
    for (let i = 0; i < n; i++) {
        if (grumpy[i] === 1) gain += customers[i];
        if (i >= minutes && grumpy[i - minutes] === 1) gain -= customers[i - minutes];
        if (gain > bestGain) bestGain = gain;
    }
    return base + bestGain;
};
