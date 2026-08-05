/**
 * @param {number[]} data
 * @return {boolean}
 */
// only the low 8 bits of each integer matter
var validUtf8 = function(data) {
    let remaining = 0; // continuation bytes still expected

    for (const num of data) {
        const byte = num & 0xff;

        if (remaining === 0) {
            if (byte >> 7 === 0b0) {
                remaining = 0;
            } else if (byte >> 5 === 0b110) {
                remaining = 1;
            } else if (byte >> 4 === 0b1110) {
                remaining = 2;
            } else if (byte >> 3 === 0b11110) {
                remaining = 3;
            } else {
                return false;
            }
        } else {
            if (byte >> 6 !== 0b10) return false;
            remaining--;
        }
    }

    return remaining === 0;
};
