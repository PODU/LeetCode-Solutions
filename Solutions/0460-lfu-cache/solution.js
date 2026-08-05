/**
 * @param {number} capacity
 */
var LFUCache = function(capacity) {
  this.capacity = capacity;
  this.minFreq = 0;
  this.keyToVal = new Map(); // key -> { value, freq }
  this.freqToKeys = new Map(); // freq -> Map(key -> true), insertion ordered
};

/**
 * @param {number} key
 * @return {number} the stored value
 */
LFUCache.prototype._touch = function(key) {
  const node = this.keyToVal.get(key);
  const oldFreq = node.freq;

  const oldBucket = this.freqToKeys.get(oldFreq);
  oldBucket.delete(key);
  if (oldBucket.size === 0) {
    this.freqToKeys.delete(oldFreq);
    if (this.minFreq === oldFreq) this.minFreq++;
  }

  const newFreq = oldFreq + 1;
  node.freq = newFreq;
  let newBucket = this.freqToKeys.get(newFreq);
  if (newBucket === undefined) {
    newBucket = new Map();
    this.freqToKeys.set(newFreq, newBucket);
  }
  newBucket.set(key, true);

  return node.value;
};

/**
 * @param {number} key
 * @return {number}
 */
LFUCache.prototype.get = function(key) {
  if (!this.keyToVal.has(key)) return -1;
  return this._touch(key);
};

/**
 * @param {number} key
 * @param {number} value
 * @return {void}
 */
LFUCache.prototype.put = function(key, value) {
  if (this.capacity <= 0) return;

  if (this.keyToVal.has(key)) {
    this.keyToVal.get(key).value = value;
    this._touch(key);
    return;
  }

  if (this.keyToVal.size >= this.capacity) {
    // evict the least-recently-used key in the minFreq bucket
    const bucket = this.freqToKeys.get(this.minFreq);
    const evictKey = bucket.keys().next().value;
    bucket.delete(evictKey);
    if (bucket.size === 0) this.freqToKeys.delete(this.minFreq);
    this.keyToVal.delete(evictKey);
  }

  this.keyToVal.set(key, { value: value, freq: 1 });
  let bucket = this.freqToKeys.get(1);
  if (bucket === undefined) {
    bucket = new Map();
    this.freqToKeys.set(1, bucket);
  }
  bucket.set(key, true);
  this.minFreq = 1;
};

