/**
 * @param {string} s
 * @return {number}
 */
var maxProduct = function(s) {
    const n = s.length;
    const d1 = new Array(n).fill(0);
    for (let i = 0, l = 0, r = -1; i < n; i++) {
        let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
        while (i - k >= 0 && i + k < n && s[i - k] === s[i + k]) k++;
        d1[i] = k;
        if (i + k - 1 > r) { l = i - k + 1; r = i + k - 1; }
    }
    const L = new Array(n).fill(1); // longest odd palindrome ending at i
    const S = new Array(n).fill(1); // longest odd palindrome starting at i
    for (let i = 0; i < n; i++) {
        const len = 2 * d1[i] - 1;
        const e = i + d1[i] - 1, st = i - d1[i] + 1;
        if (len > L[e]) L[e] = len;
        if (len > S[st]) S[st] = len;
    }
    for (let i = n - 2; i >= 0; i--) if (L[i + 1] - 2 > L[i]) L[i] = L[i + 1] - 2;
    for (let i = 1; i < n; i++) if (S[i - 1] - 2 > S[i]) S[i] = S[i - 1] - 2;
    const left = new Array(n), right = new Array(n);
    left[0] = L[0];
    for (let i = 1; i < n; i++) left[i] = Math.max(left[i - 1], L[i]);
    right[n - 1] = S[n - 1];
    for (let i = n - 2; i >= 0; i--) right[i] = Math.max(right[i + 1], S[i]);
    let ans = 0;
    for (let i = 0; i < n - 1; i++) {
        const p = left[i] * right[i + 1];
        if (p > ans) ans = p;
    }
    return ans;
};
