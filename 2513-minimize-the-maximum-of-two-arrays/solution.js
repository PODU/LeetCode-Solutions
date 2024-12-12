/**
 * @param {number} divisor1
 * @param {number} divisor2
 * @param {number} uniqueCnt1
 * @param {number} uniqueCnt2
 * @return {number}
 */
var minimizeSet = function(divisor1, divisor2, uniqueCnt1, uniqueCnt2) {
    const gcd = (a, b) => { while (b) { [a, b] = [b, a % b]; } return a; };
    const lcm = divisor1 / gcd(divisor1, divisor2) * divisor2;
    const feasible = (x) => {
        const only1 = x - Math.floor(x / divisor1);      // usable by arr1
        const only2 = x - Math.floor(x / divisor2);      // usable by arr2
        const total = x - Math.floor(x / lcm);           // usable by either
        return only1 >= uniqueCnt1 && only2 >= uniqueCnt2 && total >= uniqueCnt1 + uniqueCnt2;
    };
    let lo = 1, hi = 2e10;
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (feasible(mid)) hi = mid; else lo = mid + 1;
    }
    return lo;
};
