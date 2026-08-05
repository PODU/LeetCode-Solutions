/**
 * @param {string} s
 * @param {number[]} answers
 * @return {number}
 */
var scoreOfStudents = function(s, answers) {
    const digits = [], ops = [];
    for (let i = 0; i < s.length; i++) {
        if (i % 2 === 0) digits.push(+s[i]);
        else ops.push(s[i]);
    }
    const n = digits.length;

    const stack = [digits[0]];
    for (let i = 0; i < ops.length; i++) {
        if (ops[i] === '*') stack[stack.length - 1] *= digits[i + 1];
        else stack.push(digits[i + 1]);
    }
    let correct = 0;
    for (const v of stack) correct += v;

    const poss = Array.from({ length: n }, () => new Array(n).fill(null));
    for (let i = 0; i < n; i++) poss[i][i] = new Set([digits[i]]);
    for (let len = 2; len <= n; len++) {
        for (let i = 0; i + len - 1 < n; i++) {
            const j = i + len - 1;
            const set = new Set();
            for (let k = i; k < j; k++) {
                const op = ops[k];
                for (const a of poss[i][k]) for (const b of poss[k + 1][j]) {
                    const v = op === '*' ? a * b : a + b;
                    if (v <= 1000) set.add(v);
                }
            }
            poss[i][j] = set;
        }
    }
    const reachable = poss[0][n - 1];

    let score = 0;
    for (const ans of answers) {
        if (ans === correct) score += 5;
        else if (reachable.has(ans)) score += 2;
    }
    return score;
};
