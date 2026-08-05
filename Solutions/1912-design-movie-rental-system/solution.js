/**
 * @param {number} n
 * @param {number[][]} entries
 */
var MovieRentingSystem = function(n, entries) {
    const E = entries.length;
    const byMovie = new Map();
    for (const [shop, movie, price] of entries) {
        if (!byMovie.has(movie)) byMovie.set(movie, []);
        byMovie.get(movie).push([price, shop]);
    }
    this.movieShops = new Map(); // movie -> array of shops in sorted order
    this.movieBit = new Map(); // movie -> Int32Array Fenwick (available copies)
    this.movieLog = new Map();
    const local = new Map(); // "shop,movie" -> local index within movie
    for (const [movie, arr] of byMovie) {
        arr.sort((a, b) => a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]);
        const shops = arr.map((x) => x[1]);
        this.movieShops.set(movie, shops);
        const sz = arr.length;
        const bit = new Int32Array(sz + 1);
        for (let i = 0; i < sz; i++) { local.set(shops[i] + ',' + movie, i); }
        // initialize all available
        for (let i = 1; i <= sz; i++) bit[i] = (i & -i); // all ones prefix trick
        this.movieBit.set(movie, bit);
        this.movieLog.set(movie, 31 - Math.clz32(sz || 1));
    }

    // global rented order sorted by (price, shop, movie)
    const all = entries.map(([shop, movie, price]) => [price, shop, movie]);
    all.sort((a, b) => a[0] !== b[0] ? a[0] - b[0] : (a[1] !== b[1] ? a[1] - b[1] : a[2] - b[2]));
    this.globalInfo = all; // globalInfo[rank] = [price, shop, movie]
    this.rentBit = new Int32Array(E + 1); // 1 = rented at that global rank
    this.rentLog = 31 - Math.clz32(E || 1);

    // maps for O(1) lookup at rent/drop
    this.price = new Map();
    this.local = local;
    this.globalRank = new Map();
    for (const [shop, movie, price] of entries) this.price.set(shop + ',' + movie, price);
    for (let r = 0; r < E; r++) {
        const [, shop, movie] = all[r];
        this.globalRank.set(shop + ',' + movie, r);
    }
    this.E = E;
};

MovieRentingSystem.prototype._bump = function(bit, size, i, delta) {
    for (i++; i <= size; i += i & -i) bit[i] += delta;
};
// 1-indexed position of the k-th present element (k >= 1)
MovieRentingSystem.prototype._kth = function(bit, size, log, k) {
    let pos = 0;
    for (let j = log; j >= 0; j--) {
        const nxt = pos + (1 << j);
        if (nxt <= size && bit[nxt] < k) { pos = nxt; k -= bit[nxt]; }
    }
    return pos + 1; // 1-indexed
};

/**
 * @param {number} movie
 * @return {number[]}
 */
MovieRentingSystem.prototype.search = function(movie) {
    const bit = this.movieBit.get(movie);
    if (!bit) return [];
    const size = bit.length - 1;
    const total = bit[size] + (size - (size & -size) > 0 ? 0 : 0);
    // total available = prefix sum up to size
    let avail = 0; for (let i = size; i > 0; i -= i & -i) avail += bit[i];
    const shops = this.movieShops.get(movie);
    const log = this.movieLog.get(movie);
    const res = [];
    for (let k = 1; k <= 5 && k <= avail; k++) {
        const pos = this._kth(bit, size, log, k); // 1-indexed
        res.push(shops[pos - 1]);
    }
    return res;
};

/**
 * @param {number} shop
 * @param {number} movie
 * @return {void}
 */
MovieRentingSystem.prototype.rent = function(shop, movie) {
    const key = shop + ',' + movie;
    const bit = this.movieBit.get(movie);
    this._bump(bit, bit.length - 1, this.local.get(key), -1);
    this._bump(this.rentBit, this.E, this.globalRank.get(key), 1);
};

/**
 * @param {number} shop
 * @param {number} movie
 * @return {void}
 */
MovieRentingSystem.prototype.drop = function(shop, movie) {
    const key = shop + ',' + movie;
    const bit = this.movieBit.get(movie);
    this._bump(bit, bit.length - 1, this.local.get(key), 1);
    this._bump(this.rentBit, this.E, this.globalRank.get(key), -1);
};

/**
 * @return {number[][]}
 */
MovieRentingSystem.prototype.report = function() {
    let rentedCount = 0; for (let i = this.E; i > 0; i -= i & -i) rentedCount += this.rentBit[i];
    const res = [];
    for (let k = 1; k <= 5 && k <= rentedCount; k++) {
        const pos = this._kth(this.rentBit, this.E, this.rentLog, k); // 1-indexed
        const [, shop, movie] = this.globalInfo[pos - 1];
        res.push([shop, movie]);
    }
    return res;
};
