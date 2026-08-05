/**
 * @param {number[][]} statements
 * @return {number}
 */
var maximumGood = function(statements) {
    const n = statements.length;
    let ans = 0;
    for (let mask = 0; mask < (1 << n); mask++) {
        let ok = true;
        for (let i = 0; i < n && ok; i++) {
            if (!(mask & (1 << i))) continue; // i assumed bad -> ignore its claims
            for (let j = 0; j < n; j++) {
                const s = statements[i][j];
                if (s === 2) continue;
                const jGood = (mask >> j) & 1;
                if ((s === 1 && !jGood) || (s === 0 && jGood)) { ok = false; break; }
            }
        }
        if (ok) {
            let c = 0;
            for (let i = 0; i < n; i++) if (mask & (1 << i)) c++;
            if (c > ans) ans = c;
        }
    }
    return ans;
};
