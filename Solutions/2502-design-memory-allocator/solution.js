/**
 * @param {number} n
 */
var Allocator = function(n) {
    this.mem = new Array(n).fill(0);
};

/**
 * @param {number} size
 * @param {number} mID
 * @return {number}
 */
Allocator.prototype.allocate = function(size, mID) {
    const mem = this.mem, n = mem.length;
    let run = 0;
    for (let i = 0; i < n; i++) {
        if (mem[i] === 0) {
            if (++run === size) {
                const start = i - size + 1;
                for (let j = start; j <= i; j++) mem[j] = mID;
                return start;
            }
        } else run = 0;
    }
    return -1;
};

/**
 * @param {number} mID
 * @return {number}
 */
Allocator.prototype.freeMemory = function(mID) {
    let freed = 0;
    for (let i = 0; i < this.mem.length; i++) {
        if (this.mem[i] === mID) { this.mem[i] = 0; freed++; }
    }
    return freed;
};
