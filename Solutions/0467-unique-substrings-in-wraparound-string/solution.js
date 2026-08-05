/**
 * @param {string} p
 * @return {number}
 */
var findSubstringInWraproundString = function(p) {
    const dp = new Array(26).fill(0); // longest run ending at each letter
    let run = 0;

    for (let i = 0; i < p.length; i++) {
        const c = p.charCodeAt(i) - 97;
        if (i > 0) {
            const prev = p.charCodeAt(i - 1) - 97;
            run = ((prev + 1) % 26 === c) ? run + 1 : 1;
        } else {
            run = 1;
        }
        if (run > dp[c]) dp[c] = run;
    }

    let total = 0;
    for (let i = 0; i < 26; i++) total += dp[i];
    return total;
};
