/**
 * @param {number[]} nums
 * @return {boolean}
 */
// two values can be swapped (directly or transitively) iff they lie in
var gcdSort = function(nums) {
    let mx = 0;
    for (const v of nums) if (v > mx) mx = v;
    const spf = new Int32Array(mx + 1);
    for (let i = 2; i <= mx; i++) if (!spf[i]) for (let j = i; j <= mx; j += i) if (!spf[j]) spf[j] = i;
    const par = new Int32Array(mx + 1);
    for (let i = 0; i <= mx; i++) par[i] = i;
    const find = (x) => { while (par[x] !== x) { par[x] = par[par[x]]; x = par[x]; } return x; };
    const un = (a, b) => { const ra = find(a), rb = find(b); if (ra !== rb) par[ra] = rb; };
    for (const v of nums) {
        let x = v;
        while (x > 1) { const p = spf[x]; un(v, p); while (x % p === 0) x /= p; }
    }
    const sorted = nums.slice().sort((a, b) => a - b);
    for (let i = 0; i < nums.length; i++) if (find(nums[i]) !== find(sorted[i])) return false;
    return true;
};
