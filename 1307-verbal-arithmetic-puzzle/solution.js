/**
 * @param {string[]} words
 * @param {string} result
 * @return {boolean}
 */
// column-wise backtracking from the least significant digit —
var isSolvable = function(words, result) {
    const maxLen = result.length;
    for (const w of words) {
        if (w.length > maxLen) return false;
    }

    const assign = new Array(26).fill(-1);
    const used = new Array(10).fill(false);
    const nonZero = new Set();
    for (const w of [...words, result]) {
        if (w.length > 1) nonZero.add(w[0]);
    }
    const code = (ch) => ch.charCodeAt(0) - 65;

    // col: current digit column (0 = least significant); row: index into
    // words (words.length means handle the result letter); sum: column sum
    const dfs = (col, row, sum) => {
        if (col === maxLen) return sum === 0;

        if (row < words.length) {
            const w = words[row];
            if (col >= w.length) return dfs(col, row + 1, sum);
            const ch = w[w.length - 1 - col];
            const existing = assign[code(ch)];
            if (existing !== -1) return dfs(col, row + 1, sum + existing);
            for (let d = 0; d < 10; d++) {
                if (used[d]) continue;
                if (d === 0 && nonZero.has(ch)) continue;
                assign[code(ch)] = d;
                used[d] = true;
                if (dfs(col, row + 1, sum + d)) return true;
                assign[code(ch)] = -1;
                used[d] = false;
            }
            return false;
        }

        const ch = result[result.length - 1 - col];
        const digit = sum % 10;
        const carry = (sum - digit) / 10;
        const idx = code(ch);
        if (assign[idx] !== -1) {
            return assign[idx] === digit && dfs(col + 1, 0, carry);
        }
        if (used[digit]) return false;
        if (digit === 0 && nonZero.has(ch)) return false;
        assign[idx] = digit;
        used[digit] = true;
        const ok = dfs(col + 1, 0, carry);
        assign[idx] = -1;
        used[digit] = false;
        return ok;
    };

    return dfs(0, 0, 0);
};
