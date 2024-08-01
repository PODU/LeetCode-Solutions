/**
 * @param {number} num
 * @return {number}
 */
// num <= 1000, so iterate 1..num and count those whose decimal digit
var countEven = function(num) {
    let cnt = 0;
    for (let i = 1; i <= num; i++) {
        let s = 0, x = i;
        while (x > 0) { s += x % 10; x = (x / 10) | 0; }
        if (s % 2 === 0) cnt++;
    }
    return cnt;
};
