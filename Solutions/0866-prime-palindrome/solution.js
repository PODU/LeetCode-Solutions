/**
 * @param {number} n
 * @return {number}
 */
var primePalindrome = function(n) {
    const isPrime = (x) => {
        if (x < 2) return false;
        if (x % 2 === 0) return x === 2;
        for (let i = 3; i * i <= x; i += 2) {
            if (x % i === 0) return false;
        }
        return true;
    };

    if (n <= 2) return 2;
    if (n <= 3) return 3;
    if (n <= 5) return 5;
    if (n <= 7) return 7;
    if (n <= 11) return 11;

    for (let len = 2; len <= 5; len++) {
        const lo = Math.pow(10, len - 1);
        const hi = Math.pow(10, len);
        for (let root = lo; root < hi; root++) {
            const s = String(root);
            const pal = Number(s + s.slice(0, -1).split('').reverse().join(''));
            if (pal >= n && isPrime(pal)) return pal;
        }
    }
    return -1; // unreachable within constraints
};
