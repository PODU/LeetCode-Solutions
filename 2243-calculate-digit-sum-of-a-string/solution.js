/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
// while the string is longer than k, split it into consecutive groups of
var digitSum = function(s, k) {
    while (s.length > k) {
        let next = '';
        for (let i = 0; i < s.length; i += k) {
            const group = s.slice(i, i + k);
            let sum = 0;
            for (const ch of group) sum += ch.charCodeAt(0) - 48;
            next += sum;
        }
        s = next;
    }
    return s;
};
