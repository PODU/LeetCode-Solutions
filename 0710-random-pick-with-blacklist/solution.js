/**
 * @param {number} n
 * @param {number[]} blacklist
 */
var Solution = function(n, blacklist) {
    this.m = n - blacklist.length;
    this.map = new Map();

    var black = new Set(blacklist);
    // next available whitelist id in [m, n)
    var next = this.m;
    for (var i = 0; i < blacklist.length; i++) {
        var b = blacklist[i];
        if (b < this.m) {
            while (black.has(next)) next++;
            this.map.set(b, next);
            next++;
        }
    }
};

/**
 * @return {number}
 */
Solution.prototype.pick = function() {
    var x = Math.floor(Math.random() * this.m);
    return this.map.has(x) ? this.map.get(x) : x;
};

