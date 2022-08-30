var AllOne = function() {
    // bucket node factory (kept local to avoid top-level class redeclaration)
    var makeBucket = function(count) {
        return { count: count, keys: new Set(), prev: null, next: null };
    };

    this.head = makeBucket(-Infinity);
    this.tail = makeBucket(Infinity);
    this.head.next = this.tail;
    this.tail.prev = this.head;

    this.keyBucket = new Map();

    // insert bucket `node` immediately after `after`
    this._insertAfter = function(after, node) {
        node.prev = after;
        node.next = after.next;
        after.next.prev = node;
        after.next = node;
    };

    // remove bucket `node` from the list
    this._remove = function(node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    };

    this._makeBucket = makeBucket;
};

/**
 * @param {string} key
 * @return {void}
 */
AllOne.prototype.inc = function(key) {
    if (this.keyBucket.has(key)) {
        const cur = this.keyBucket.get(key);
        const target = cur.count + 1;
        let next = cur.next;
        if (next.count !== target) {
            next = this._makeBucket(target);
            this._insertAfter(cur, next);
        }
        next.keys.add(key);
        this.keyBucket.set(key, next);
        cur.keys.delete(key);
        if (cur.keys.size === 0) this._remove(cur);
    } else {
        let first = this.head.next;
        if (first.count !== 1) {
            first = this._makeBucket(1);
            this._insertAfter(this.head, first);
        }
        first.keys.add(key);
        this.keyBucket.set(key, first);
    }
};

/**
 * @param {string} key
 * @return {void}
 */
AllOne.prototype.dec = function(key) {
    if (!this.keyBucket.has(key)) return;
    const cur = this.keyBucket.get(key);
    if (cur.count === 1) {
        // count would drop to 0 -> remove key entirely
        this.keyBucket.delete(key);
    } else {
        const target = cur.count - 1;
        let prev = cur.prev;
        if (prev.count !== target) {
            prev = this._makeBucket(target);
            this._insertAfter(cur.prev, prev);
        }
        prev.keys.add(key);
        this.keyBucket.set(key, prev);
    }
    cur.keys.delete(key);
    if (cur.keys.size === 0) this._remove(cur);
};

/**
 * @return {string}
 */
AllOne.prototype.getMaxKey = function() {
    if (this.tail.prev === this.head) return '';
    return this.tail.prev.keys.values().next().value;
};

/**
 * @return {string}
 */
AllOne.prototype.getMinKey = function() {
    if (this.head.next === this.tail) return '';
    return this.head.next.keys.values().next().value;
};

