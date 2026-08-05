/**
 * @param {string} word
 * @return {number}
 */
var minimumDistance = function(word) {
    const dist = (a, b) => {
        if (a === 26 || b === 26) return 0; // unplaced finger: free placement
        return Math.abs(Math.floor(a / 6) - Math.floor(b / 6)) +
               Math.abs(a % 6 - b % 6);
    };
    const code = (ch) => ch.charCodeAt(0) - 65;

    let dp = new Array(27).fill(Infinity);
    dp[26] = 0;
    let prev = code(word[0]); // first press is free (finger starts there)

    for (let i = 1; i < word.length; i++) {
        const cur = code(word[i]);
        const next = new Array(27).fill(Infinity);
        for (let other = 0; other < 27; other++) {
            if (dp[other] === Infinity) continue;
            const a = dp[other] + dist(prev, cur);
            if (a < next[other]) next[other] = a;
            // move the other finger (it lands on cur; prev stays put)
            const b = dp[other] + dist(other, cur);
            if (b < next[prev]) next[prev] = b;
        }
        dp = next;
        prev = cur;
    }
    return Math.min(...dp);
};
