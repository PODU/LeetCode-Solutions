/**
 * @param {number} num
 * @return {boolean}
 */
// A perfect number equals the sum of its proper positive divisors
var checkPerfectNumber = function(num) {
    if (num <= 1) return false;

    let sum = 1; // 1 is always a proper divisor for num > 1
    const root = Math.floor(Math.sqrt(num));
    for (let i = 2; i <= root; i++) {
        if (num % i === 0) {
            sum += i;
            const pair = num / i;
            if (pair !== i) sum += pair;
        }
    }
    return sum === num;
};
