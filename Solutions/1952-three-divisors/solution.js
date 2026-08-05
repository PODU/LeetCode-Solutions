/**
 * @param {number} n
 * @return {boolean}
 */
var isThree = function(n) {
    let cnt = 0;
    for (let i = 1; i * i <= n; i++) {
        if (n % i === 0) cnt += (i * i === n) ? 1 : 2;
        if (cnt > 3) return false;
    }
    return cnt === 3;
};
