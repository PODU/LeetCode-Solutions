/**
 * @param {string} s
 * @return {string}
 */
var makeFancyString = function(s) {
    const out = [];
    let prev = '', run = 0;
    for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (ch === prev) run++;
        else { prev = ch; run = 1; }
        if (run <= 2) out.push(ch);
    }
    return out.join('');
};
