/**
 * @param {string} s
 * @return {number}
 */
var largestVariance = function(s) {
    const n = s.length;
    let ans = 0;
    for (let a = 0; a < 26; a++) {
        const ca = String.fromCharCode(97 + a);
        for (let b = 0; b < 26; b++) {
            if (a === b) continue;
            const cb = String.fromCharCode(97 + b);
            let aCnt = 0, bCnt = 0, hasPrevB = false;
            for (let i = 0; i < n; i++) {
                const ch = s[i];
                if (ch === ca) aCnt++;
                else if (ch === cb) bCnt++;
                if (bCnt > 0) { if (aCnt - bCnt > ans) ans = aCnt - bCnt; }
                else if (hasPrevB) { if (aCnt - 1 > ans) ans = aCnt - 1; }
                if (bCnt > aCnt) { aCnt = 0; bCnt = 0; hasPrevB = true; }
            }
        }
    }
    return ans;
};
