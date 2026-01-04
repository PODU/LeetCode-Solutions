/**
 * @param {number} memoryLimit
 */
var Router = function (memoryLimit) {
  this.limit = memoryLimit;
  this.q = [];
  this.qh = 0;
  this.seen = new Set();
  this.dest = new Map(); // destination -> { ts: [], head }
};
/**
 * @param {number} source
 * @param {number} destination
 * @param {number} timestamp
 * @return {boolean}
 */
Router.prototype.addPacket = function (source, destination, timestamp) {
  const key = source + ',' + destination + ',' + timestamp;
  if (this.seen.has(key)) return false;
  this.seen.add(key);
  this.q.push([source, destination, timestamp]);
  let d = this.dest.get(destination);
  if (!d) { d = { ts: [], head: 0 }; this.dest.set(destination, d); }
  d.ts.push(timestamp);
  if (this.q.length - this.qh > this.limit) this._evict();
  return true;
};
Router.prototype._evict = function () {
  const p = this.q[this.qh++];
  this.seen.delete(p[0] + ',' + p[1] + ',' + p[2]);
  this.dest.get(p[1]).head++;
};
/**
 * @return {number[]}
 */
Router.prototype.forwardPacket = function () {
  if (this.q.length - this.qh === 0) return [];
  const p = this.q[this.qh++];
  this.seen.delete(p[0] + ',' + p[1] + ',' + p[2]);
  this.dest.get(p[1]).head++;
  return p;
};
/**
 * @param {number} destination
 * @param {number} startTime
 * @param {number} endTime
 * @return {number}
 */
Router.prototype.getCount = function (destination, startTime, endTime) {
  const d = this.dest.get(destination);
  if (!d) return 0;
  const a = d.ts, head = d.head, len = a.length;
  let lo = head, hi = len;
  while (lo < hi) { const m = (lo + hi) >> 1; if (a[m] < startTime) lo = m + 1; else hi = m; }
  const left = lo;
  lo = head; hi = len;
  while (lo < hi) { const m = (lo + hi) >> 1; if (a[m] <= endTime) lo = m + 1; else hi = m; }
  const right = lo;
  return right - left;
};
