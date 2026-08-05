var MyHashMap = function () {
  this.nbuckets = 769;
  this.buckets = new Array(this.nbuckets);
  for (var i = 0; i < this.nbuckets; i++) this.buckets[i] = [];
};

/**
 * @param {number} key
 * @param {number} value
 * @return {void}
 */
MyHashMap.prototype.put = function (key, value) {
  var bucket = this.buckets[key % this.nbuckets];
  for (var i = 0; i < bucket.length; i++) {
    if (bucket[i][0] === key) {
      bucket[i][1] = value;
      return;
    }
  }
  bucket.push([key, value]);
};

/**
 * @param {number} key
 * @return {number}
 */
MyHashMap.prototype.get = function (key) {
  var bucket = this.buckets[key % this.nbuckets];
  for (var i = 0; i < bucket.length; i++) {
    if (bucket[i][0] === key) return bucket[i][1];
  }
  return -1;
};

/**
 * @param {number} key
 * @return {void}
 */
MyHashMap.prototype.remove = function (key) {
  var bucket = this.buckets[key % this.nbuckets];
  for (var i = 0; i < bucket.length; i++) {
    if (bucket[i][0] === key) {
      bucket.splice(i, 1);
      return;
    }
  }
};

