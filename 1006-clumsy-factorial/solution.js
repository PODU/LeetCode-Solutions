/**
 * @param {number} n
 * @return {number}
 */
var clumsy = function(n) {
    const chunk = (x) => {
        // x * (x-1) / (x-2) using what's available
        if (x >= 3) return Math.floor(x * (x - 1) / (x - 2));
        if (x === 2) return 2; // 2 * 1
        return x; // 1 or 0
    };

    let result = chunk(n); // first group is positive
    n -= 3;
    while (n > 0) {
        result += n; // the '+' term
        n--;
        if (n > 0) result -= chunk(n); // subtracted * / group
        n -= 3;
    }
    return result;
};
