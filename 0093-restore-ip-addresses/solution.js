/**
 * @param {string} s
 * @return {string[]}
 */
var restoreIpAddresses = function(s) {
    const n = s.length;
    const res = [];
    if (n < 4 || n > 12) return res;

    const parts = [];

    const backtrack = (start, seg) => {
        if (seg === 4) {
            if (start === n) res.push(parts.join('.'));
            return;
        }
        const remaining = 4 - seg;
        const left = n - start;
        if (left < remaining || left > remaining * 3) return;

        for (let len = 1; len <= 3 && start + len <= n; len++) {
            const part = s.slice(start, start + len);
            if (len > 1 && part[0] === '0') break; // leading zero
            if (len === 3 && Number(part) > 255) break;
            parts.push(part);
            backtrack(start + len, seg + 1);
            parts.pop();
        }
    };

    backtrack(0, 0);
    return res;
};
