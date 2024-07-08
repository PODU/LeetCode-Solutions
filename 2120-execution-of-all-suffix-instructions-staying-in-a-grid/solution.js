/**
 * @param {number} n
 * @param {number[]} startPos
 * @param {string} s
 * @return {number[]}
 */
var executeInstructions = function(n, startPos, s) {
    const m = s.length;
    const res = new Array(m);
    const [sr, sc] = startPos;
    for (let i = 0; i < m; i++) {
        let r = sr, c = sc, cnt = 0;
        for (let j = i; j < m; j++) {
            const ch = s[j];
            if (ch === 'L') c--; else if (ch === 'R') c++; else if (ch === 'U') r--; else r++;
            if (r < 0 || r >= n || c < 0 || c >= n) break;
            cnt++;
        }
        res[i] = cnt;
    }
    return res;
};
