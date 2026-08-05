/**
 * @param {number} k
 */
var MyCircularDeque = function(k) {
  this.cap = k;
  this.data = new Array(k);
  this.head = 0;
  this.count = 0;
};

/**
 * @param {number} value
 * @return {boolean}
 */
MyCircularDeque.prototype.insertFront = function(value) {
  if (this.count === this.cap) return false;
  this.head = (this.head - 1 + this.cap) % this.cap;
  this.data[this.head] = value;
  this.count++;
  return true;
};

/**
 * @param {number} value
 * @return {boolean}
 */
MyCircularDeque.prototype.insertLast = function(value) {
  if (this.count === this.cap) return false;
  const rear = (this.head + this.count) % this.cap;
  this.data[rear] = value;
  this.count++;
  return true;
};

/**
 * @return {boolean}
 */
MyCircularDeque.prototype.deleteFront = function() {
  if (this.count === 0) return false;
  this.head = (this.head + 1) % this.cap;
  this.count--;
  return true;
};

/**
 * @return {boolean}
 */
MyCircularDeque.prototype.deleteLast = function() {
  if (this.count === 0) return false;
  this.count--;
  return true;
};

/**
 * @return {number}
 */
MyCircularDeque.prototype.getFront = function() {
  if (this.count === 0) return -1;
  return this.data[this.head];
};

/**
 * @return {number}
 */
MyCircularDeque.prototype.getRear = function() {
  if (this.count === 0) return -1;
  const rear = (this.head + this.count - 1) % this.cap;
  return this.data[rear];
};

/**
 * @return {boolean}
 */
MyCircularDeque.prototype.isEmpty = function() {
  return this.count === 0;
};

/**
 * @return {boolean}
 */
MyCircularDeque.prototype.isFull = function() {
  return this.count === this.cap;
};

