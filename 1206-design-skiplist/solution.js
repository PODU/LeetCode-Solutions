var Skiplist = function() {
    this.MAX_LEVEL = 16;
    this.head = { val: -Infinity, next: new Array(this.MAX_LEVEL).fill(null) };
    this.level = 1;
};

Skiplist.prototype._randomLevel = function() {
    let lvl = 1;
    while (lvl < this.MAX_LEVEL && Math.random() < 0.5) lvl++;
    return lvl;
};

/**
 * @param {number} target
 * @return {boolean}
 */
Skiplist.prototype.search = function(target) {
    let node = this.head;
    for (let l = this.level - 1; l >= 0; l--) {
        while (node.next[l] !== null && node.next[l].val < target) {
            node = node.next[l];
        }
    }
    const candidate = node.next[0];
    return candidate !== null && candidate.val === target;
};

/**
 * @param {number} num
 * @return {void}
 */
Skiplist.prototype.add = function(num) {
    const update = new Array(this.MAX_LEVEL).fill(this.head);
    let node = this.head;
    for (let l = this.level - 1; l >= 0; l--) {
        while (node.next[l] !== null && node.next[l].val < num) {
            node = node.next[l];
        }
        update[l] = node;
    }

    const lvl = this._randomLevel();
    if (lvl > this.level) this.level = lvl;

    const fresh = { val: num, next: new Array(lvl).fill(null) };
    for (let l = 0; l < lvl; l++) {
        fresh.next[l] = update[l].next[l];
        update[l].next[l] = fresh;
    }
};

/**
 * @param {number} num
 * @return {boolean}
 */
Skiplist.prototype.erase = function(num) {
    const update = new Array(this.MAX_LEVEL).fill(this.head);
    let node = this.head;
    for (let l = this.level - 1; l >= 0; l--) {
        while (node.next[l] !== null && node.next[l].val < num) {
            node = node.next[l];
        }
        update[l] = node;
    }

    const target = node.next[0];
    if (target === null || target.val !== num) return false;

    for (let l = 0; l < this.level; l++) {
        if (update[l].next[l] === target) {
            update[l].next[l] = target.next[l];
        }
    }
    while (this.level > 1 && this.head.next[this.level - 1] === null) {
        this.level--;
    }
    return true;
};
