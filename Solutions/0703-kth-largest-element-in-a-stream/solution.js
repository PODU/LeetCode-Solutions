/**
 * @param {number} k
 * @param {number[]} nums
 */
// kth Largest Element in a Stream
var KthLargest = function(k, nums) {
  this.k = k;
  this.heap = []; // min-heap of the k largest values

  this._swap = (i, j) => {
    const t = this.heap[i];
    this.heap[i] = this.heap[j];
    this.heap[j] = t;
  };

  this._up = (i) => {
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.heap[parent] <= this.heap[i]) break;
      this._swap(parent, i);
      i = parent;
    }
  };

  this._down = (i) => {
    const n = this.heap.length;
    while (true) {
      let smallest = i;
      const l = 2 * i + 1;
      const r = 2 * i + 2;
      if (l < n && this.heap[l] < this.heap[smallest]) smallest = l;
      if (r < n && this.heap[r] < this.heap[smallest]) smallest = r;
      if (smallest === i) break;
      this._swap(i, smallest);
      i = smallest;
    }
  };

  this._push = (val) => {
    this.heap.push(val);
    this._up(this.heap.length - 1);
  };

  this._pop = () => {
    const top = this.heap[0];
    const last = this.heap.pop();
    if (this.heap.length > 0) {
      this.heap[0] = last;
      this._down(0);
    }
    return top;
  };

  for (const num of nums) this.add(num);
};

/**
 * @param {number} val
 * @return {number} the kth largest element after inserting val
 */
KthLargest.prototype.add = function(val) {
  this._push(val);
  while (this.heap.length > this.k) this._pop();
  return this.heap[0];
};

