/**
 * @param {string} num
 * @return {number[]}
 */
// backtracking. Fix the first two numbers by trying prefixes, then the
var splitIntoFibonacci = function(num) {
    const MAX = 2147483647; // 2^31 - 1
    const n = num.length;
    const seq = [];

    const parse = (start, end) => {
        if (end - start > 1 && num[start] === '0') return -1; // leading zero
        let val = 0;
        for (let i = start; i < end; i++) {
            val = val * 10 + (num.charCodeAt(i) - 48);
            if (val > MAX) return -1;
        }
        return val;
    };

    const backtrack = (start) => {
        if (start === n) return seq.length >= 3;

        for (let end = start + 1; end <= n; end++) {
            const val = parse(start, end);
            if (val === -1) break; // longer prefixes only get bigger / stay invalid

            const len = seq.length;
            if (len >= 2) {
                const expected = seq[len - 1] + seq[len - 2];
                if (val < expected) continue; // need a longer slice
                if (val > expected) break; // and it will only grow -> prune
            }

            seq.push(val);
            if (backtrack(end)) return true;
            seq.pop();
        }
        return false;
    };

    return backtrack(0) ? seq.slice() : [];
};
