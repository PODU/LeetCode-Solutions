/**
 * @param {number[]} digits
 * @return {string}
 */
// use all digits sorted descending; if sum % 3 == r, drop the
var largestMultipleOfThree = function(digits) {
    const counts = new Array(10).fill(0);
    let sum = 0;
    for (const d of digits) {
        counts[d]++;
        sum += d;
    }

    const dropOne = (residue) => {
        for (let d = residue; d <= 9; d += 3) {
            if (counts[d] > 0) {
                counts[d]--;
                return true;
            }
        }
        return false;
    };

    const rem = sum % 3;
    if (rem !== 0) {
        if (!dropOne(rem)) {
            const other = 3 - rem;
            if (!dropOne(other) || !dropOne(other)) return '';
        }
    }

    let out = '';
    for (let d = 9; d >= 0; d--) {
        out += String(d).repeat(counts[d]);
    }
    if (out === '') return '';
    return out[0] === '0' ? '0' : out;
};
