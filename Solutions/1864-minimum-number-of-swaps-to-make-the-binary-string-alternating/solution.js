/**
 * @param {string} s
 * @return {number}
 */
var minSwaps = function(s) {
    let ones = 0, zeros = 0;
    for (const ch of s) { if (ch === '1') ones++; else zeros++; }

    const swapsFor = (start) => { // start = expected char at even indices
        let misplacedOnes = 0; // '1' where a '0' is expected
        for (let i = 0; i < s.length; i++) {
            const expected = (i % 2 === 0) ? start : (start === '1' ? '0' : '1');
            if (expected === '0' && s[i] === '1') misplacedOnes++;
        }
        return misplacedOnes;
    };

    if (Math.abs(ones - zeros) > 1) return -1;
    if (ones > zeros) return swapsFor('1');
    if (zeros > ones) return swapsFor('0');
    return Math.min(swapsFor('1'), swapsFor('0'));   // equal counts: both patterns valid
};
