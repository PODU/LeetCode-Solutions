/**
 * @param {number} num
 * @return {number}
 */
// maximize — replace the first non-9 digit with 9. Minimize —
var maxDiff = function(num) {
    const s = String(num);

    let high = s;
    for (const ch of s) {
        if (ch !== '9') {
            high = s.split(ch).join('9');
            break;
        }
    }

    let low = s;
    if (s[0] !== '1') {
        low = s.split(s[0]).join('1');
    } else {
        for (let i = 1; i < s.length; i++) {
            if (s[i] !== '0' && s[i] !== '1') {
                low = s.split(s[i]).join('0');
                break;
            }
        }
    }
    return Number(high) - Number(low);
};
