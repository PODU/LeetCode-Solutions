/**
 * @param {string} s
 * @param {number} k
 * @param {character} letter
 * @param {number} repetition
 * @return {string}
 */
var smallestSubsequence = function(s, k, letter, repetition) {
    const n = s.length;
    let remLetter = 0; // occurrences of letter in s[i..n-1] (includes current i)
    for (const ch of s) if (ch === letter) remLetter++;
    const stack = [];
    let inStackLetter = 0;
    for (let i = 0; i < n; i++) {
        const ch = s[i];
        while (stack.length) {
            const top = stack[stack.length - 1];
            if (top <= ch) break;
            if (stack.length - 1 + (n - i) < k) break; // would fall short of length k
            if (top === letter && inStackLetter - 1 + remLetter < repetition) break;
            stack.pop();
            if (top === letter) inStackLetter--;
        }
        if (stack.length < k) {
            if (ch === letter) { stack.push(ch); inStackLetter++; }
            else {
                const slotsLeft = k - stack.length - 1;
                const needLetter = repetition - inStackLetter;
                if (needLetter <= slotsLeft) stack.push(ch);
            }
        }
        if (ch === letter) remLetter--;
    }
    return stack.join('');
};
