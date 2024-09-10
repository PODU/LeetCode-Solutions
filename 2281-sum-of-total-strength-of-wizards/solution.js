/**
 * @param {number[]} strength
 * @return {number}
 */
var totalStrength = function(strength) {
    const MOD = 1000000007n;
    const n = strength.length;
    const P = new Array(n + 1).fill(0n);
    for (let i = 0; i < n; i++) P[i + 1] = P[i] + BigInt(strength[i]);
    const PP = new Array(n + 2).fill(0n); // PP[k] for k in 0..n; use index shift so PP[-1]=0
    const ppPrefix = new Array(n + 1).fill(0n);
    ppPrefix[0] = P[0];
    for (let k = 1; k <= n; k++) ppPrefix[k] = (ppPrefix[k - 1] + P[k]) % MOD;
    const ppAt = (k) => (k < 0 ? 0n : ppPrefix[k]);

    const left = new Array(n), right = new Array(n);
    const st = [];
    for (let i = 0; i < n; i++) {
        while (st.length && strength[st[st.length - 1]] >= strength[i]) st.pop();
        left[i] = st.length ? st[st.length - 1] : -1;
        st.push(i);
    }
    st.length = 0;
    for (let i = n - 1; i >= 0; i--) {
        while (st.length && strength[st[st.length - 1]] > strength[i]) st.pop();
        right[i] = st.length ? st[st.length - 1] : n;
        st.push(i);
    }

    let ans = 0n;
    for (let i = 0; i < n; i++) {
        const L = left[i], R = right[i];
        const li = BigInt(i - L), ri = BigInt(R - i);
        const term = (li * ((ppAt(R) - ppAt(i)) % MOD) - ri * ((ppAt(i) - ppAt(L)) % MOD)) % MOD;
        ans = (ans + BigInt(strength[i]) % MOD * (term % MOD)) % MOD;
    }
    return Number(((ans % MOD) + MOD) % MOD);
};
