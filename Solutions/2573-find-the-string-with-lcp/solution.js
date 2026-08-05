/**
 * @param {number[][]} lcp
 * @return {string}
 */
// A positive lcp[i][j] forces word[i] == word[j], so greedily assign letters: sweep i, and
var findTheString = function(lcp) {
    const n = lcp.length;
    const word = new Array(n).fill(0); // 0 = unassigned, else char code
    let c = 0;
    for (let i = 0; i < n; i++) {
        if (word[i] === 0) {
            if (c === 26) return '';
            word[i] = 97 + c;
            c++;
        }
        for (let j = i + 1; j < n; j++) {
            if (lcp[i][j] > 0) {
                if (word[j] !== 0 && word[j] !== word[i]) return '';
                word[j] = word[i];
            }
        }
    }

    // verify: recompute lcp from the constructed word
    for (let i = n - 1; i >= 0; i--) {
        for (let j = n - 1; j >= 0; j--) {
            let expected;
            if (word[i] === word[j]) {
                expected = (i + 1 < n && j + 1 < n) ? lcp[i + 1][j + 1] + 1 : 1;
            } else {
                expected = 0;
            }
            if (lcp[i][j] !== expected) return '';
        }
    }
    return String.fromCharCode(...word);
};
