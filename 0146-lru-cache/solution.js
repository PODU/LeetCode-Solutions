/**
 * @param {number} capacity
 */
// uses a JS Map, which preserves insertion order
var LRUCache = function(capacity) {
  this.capacity = capacity;
  this.map = new Map();
};

/**
 * @param {number} key
 * @return {number}
 */
LRUCache.prototype.get = function(key) {
  if (!this.map.has(key)) return -1;
  const value = this.map.get(key);
  // mark as most recently used by reinserting at the end
  this.map.delete(key);
  this.map.set(key, value);
  return value;
};

/**
 * @param {number} key
 * @param {number} value
 * @return {void}
 */
LRUCache.prototype.put = function(key, value) {
  if (this.map.has(key)) {
    this.map.delete(key);
  } else if (this.map.size >= this.capacity) {
    const lruKey = this.map.keys().next().value;
    this.map.delete(lruKey);
  }
  this.map.set(key, value);
};
