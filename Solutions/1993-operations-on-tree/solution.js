/**
 * @param {number[]} parent
 */
var LockingTree = function(parent) {
    const n = parent.length;
    this.parent = parent;
    this.children = Array.from({ length: n }, () => []);
    for (let i = 0; i < n; i++) if (parent[i] !== -1) this.children[parent[i]].push(i);
    this.owner = new Array(n).fill(-1);
};

/**
 * @param {number} num
 * @param {number} user
 * @return {boolean}
 */
LockingTree.prototype.lock = function(num, user) {
    if (this.owner[num] !== -1) return false;
    this.owner[num] = user;
    return true;
};

/**
 * @param {number} num
 * @param {number} user
 * @return {boolean}
 */
LockingTree.prototype.unlock = function(num, user) {
    if (this.owner[num] !== user) return false;
    this.owner[num] = -1;
    return true;
};

/**
 * @param {number} num
 * @param {number} user
 * @return {boolean}
 */
LockingTree.prototype.upgrade = function(num, user) {
    if (this.owner[num] !== -1) return false;
    for (let p = this.parent[num]; p !== -1; p = this.parent[p]) {
        if (this.owner[p] !== -1) return false;
    }
    let hasLocked = false;
    const lockedDesc = [];
    const stack = [...this.children[num]];
    while (stack.length) {
        const x = stack.pop();
        if (this.owner[x] !== -1) { hasLocked = true; lockedDesc.push(x); }
        for (const c of this.children[x]) stack.push(c);
    }
    if (!hasLocked) return false;
    for (const x of lockedDesc) this.owner[x] = -1;
    this.owner[num] = user;
    return true;
};
