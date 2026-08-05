/**
 * @param {number} num
 * @return {number}
 */
var countDigits = function(num) {
    let count = 0;
    for (const ch of String(num)) {
        if (num % Number(ch) === 0) count++;
    }
    return count;
};
