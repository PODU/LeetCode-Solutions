/**
 * @param {string} number
 * @param {character} digit
 * @return {string}
 */
var removeDigit = function(number, digit) {
    let best = '';
    for (let i = 0; i < number.length; i++) {
        if (number[i] === digit) {
            const cand = number.slice(0, i) + number.slice(i + 1);
            if (cand > best) best = cand;
        }
    }
    return best;
};
