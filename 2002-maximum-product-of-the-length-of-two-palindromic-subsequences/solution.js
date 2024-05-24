/**
 * @param {string} s
 * @return {number}
 */
var maxProduct = function(s) {
    const n = s.length;
    const isPal = (mask) => {
        const idx = [];
        for (let i = 0; i < n; i++) if (mask & (1 << i)) idx.push(i);
        let l = 0, r = idx.length - 1;
        while (l < r) { if (s[idx[l]] !== s[idx[r]]) return false; l++; r--; }
        return true;
    };
    const pal = []; // [mask, length]
    for (let m = 1; m < (1 << n); m++) {
        if (isPal(m)) {
            let len = 0, x = m;
            while (x) { len += x & 1; x >>= 1; }
            pal.push([m, len]);
        }
    }
    let ans = 0;
    for (let i = 0; i < pal.length; i++) {
        for (let j = i + 1; j < pal.length; j++) {
            if ((pal[i][0] & pal[j][0]) === 0) {
                const p = pal[i][1] * pal[j][1];
                if (p > ans) ans = p;
            }
        }
    }
    return ans;
};
