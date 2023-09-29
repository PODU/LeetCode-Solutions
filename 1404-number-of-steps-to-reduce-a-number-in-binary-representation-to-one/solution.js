/**
 * @param {string} s
 * @return {number}
 */
var numSteps = function(s) {
    let steps = 0;
    let carry = 0;
    for (let i = s.length - 1; i > 0; i--) {
        const bit = (s.charCodeAt(i) - 48) + carry;
        if (bit === 1) {
            steps += 2; // add 1 (making it even), then shift
            carry = 1;
        } else {
            steps += 1; // shift only
            carry = bit === 2 ? 1 : 0;
        }
    }
    // A leftover carry turns the leading 1 into 10, costing one more shift
    return steps + carry;
};
