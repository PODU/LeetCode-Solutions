/**
 * @param {string} s
 * @return {number}
 */
// for each starting index, extend the substring one character at a
var beautySum = function(s) {
    const n = s.length;
    let total = 0;
    for (let i = 0; i < n; i++) {
        const freq = new Int32Array(26);
        for (let j = i; j < n; j++) {
            freq[s.charCodeAt(j) - 97]++;
            let max = 0, min = Infinity;
            for (let k = 0; k < 26; k++) {
                const f = freq[k];
                if (f === 0) continue;
                if (f > max) max = f;
                if (f < min) min = f;
            }
            total += max - min;
        }
    }
    return total;
};
