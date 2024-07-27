// store the raw bits plus a lazy `flipped` toggle so flip() is O(1) — the
var Bitset = function(size) {
    this.n = size;
    this.arr = new Uint8Array(size);
    this.flipped = false;
    this.ones = 0;
};

Bitset.prototype._get = function(i) { return this.flipped ? 1 - this.arr[i] : this.arr[i]; };
Bitset.prototype._set = function(i, v) { this.arr[i] = this.flipped ? 1 - v : v; };

/** @param {number} idx @return {void} */
Bitset.prototype.fix = function(idx) { if (this._get(idx) === 0) { this._set(idx, 1); this.ones++; } };

/** @param {number} idx @return {void} */
Bitset.prototype.unfix = function(idx) { if (this._get(idx) === 1) { this._set(idx, 0); this.ones--; } };

/** @return {void} */
Bitset.prototype.flip = function() { this.flipped = !this.flipped; this.ones = this.n - this.ones; };

/** @return {boolean} */
Bitset.prototype.all = function() { return this.ones === this.n; };

/** @return {boolean} */
Bitset.prototype.one = function() { return this.ones > 0; };

/** @return {number} */
Bitset.prototype.count = function() { return this.ones; };

/** @return {string} */
Bitset.prototype.toString = function() {
    let s = '';
    for (let i = 0; i < this.n; i++) s += this._get(i);
    return s;
};
