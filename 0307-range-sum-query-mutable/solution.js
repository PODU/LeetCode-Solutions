/**
 * @param {number[]} nums
 */
// fenwick tree (Binary Indexed Tree) with 1-based indexing
var NumArray = function(nums) {
    var n = nums.length;
    this.n = n;
    this.nums = nums.slice();
    this.tree = new Array(n + 1).fill(0);

    // linear build: add each value to its parent range
    for (var i = 1; i <= n; i++) {
        this.tree[i] += nums[i - 1];
        var parent = i + (i & -i);
        if (parent <= n) this.tree[parent] += this.tree[i];
    }
};

/**
 * @param {number} index
 * @param {number} val
 * @return {void}
 */
NumArray.prototype.update = function(index, val) {
    var delta = val - this.nums[index];
    this.nums[index] = val;
    for (var i = index + 1; i <= this.n; i += i & -i) {
        this.tree[i] += delta;
    }
};

/**
 * @param {number} i
 * @return {number}
 */
NumArray.prototype._prefix = function(i) {
    var sum = 0;
    for (; i > 0; i -= i & -i) {
        sum += this.tree[i];
    }
    return sum;
};

/**
 * @param {number} left
 * @param {number} right
 * @return {number}
 */
NumArray.prototype.sumRange = function(left, right) {
    return this._prefix(right + 1) - this._prefix(left);
};
