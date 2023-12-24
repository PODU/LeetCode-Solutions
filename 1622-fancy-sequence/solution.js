var Fancy = function() {
    this.MOD = 1000000007n;
    this.vals = []; // normalized stored values
    this.mul = 1n;
    this.add = 0n;
};

const _modpow = (b, e, MOD) => {
    let r = 1n; b %= MOD;
    while (e > 0n) { if (e & 1n) r = (r * b) % MOD; b = (b * b) % MOD; e >>= 1n; }
    return r;
};

/**
 * @param {number} val
 * @return {void}
 */
Fancy.prototype.append = function(val) {
    const inv = _modpow(this.mul, this.MOD - 2n, this.MOD);
    const normalized = ((BigInt(val) - this.add + this.MOD) % this.MOD) * inv % this.MOD;
    this.vals.push(normalized);
};

/**
 * @param {number} inc
 * @return {void}
 */
Fancy.prototype.addAll = function(inc) {
    this.add = (this.add + BigInt(inc)) % this.MOD;
};

/**
 * @param {number} m
 * @return {void}
 */
Fancy.prototype.multAll = function(m) {
    const bm = BigInt(m);
    this.mul = (this.mul * bm) % this.MOD;
    this.add = (this.add * bm) % this.MOD;
};

/**
 * @param {number} idx
 * @return {number}
 */
Fancy.prototype.getIndex = function(idx) {
    if (idx >= this.vals.length) return -1;
    return Number((this.vals[idx] * this.mul + this.add) % this.MOD);
};
