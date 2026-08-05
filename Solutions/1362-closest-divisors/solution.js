/**
 * @param {number} num
 * @return {number[]}
 */
var closestDivisors = function(num) {
    const factor = (x) => {
        for (let d = Math.floor(Math.sqrt(x)); d >= 1; d--) {
            if (x % d === 0) return [d, x / d];
        }
        return [1, x];
    };

    const a = factor(num + 1);
    const b = factor(num + 2);
    return (a[1] - a[0] <= b[1] - b[0]) ? a : b;
};
