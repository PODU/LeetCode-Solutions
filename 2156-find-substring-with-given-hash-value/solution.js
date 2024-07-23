/**
 * @param {string} s
 * @param {number} power
 * @param {number} modulo
 * @param {number} k
 * @param {number} hashValue
 * @return {string}
 */
// compute the polynomial hash with a rolling window, but scan right to left
var subStrHash = function(s, power, modulo, k, hashValue) {
    const n = s.length;
    const P = BigInt(power), M = BigInt(modulo), HV = BigInt(hashValue);
    const val = (i) => BigInt(s.charCodeAt(i) - 96);
    let pk = 1n;
    for (let i = 0; i < k - 1; i++) pk = pk * P % M;

    let hash = 0n, pw = 1n;
    for (let t = 0; t < k; t++) { hash = (hash + val(n - k + t) * pw) % M; pw = pw * P % M; }
    let ans = hash === HV ? n - k : -1;

    for (let i = n - k - 1; i >= 0; i--) {
        const removed = (val(i + k) * pk) % M;
        hash = ((val(i) + P * ((hash - removed + M) % M)) % M + M) % M;
        if (hash === HV) ans = i;
    }
    return s.slice(ans, ans + k);
};
