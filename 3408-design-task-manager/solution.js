// add/edit push a fresh heap entry (stale ones stay); rmv/edit just update the map. execTop pops the
// heap until it finds an entry whose (taskId, priority) still matches the map (not stale/removed),
// executes it (returns userId, deletes from map), or returns -1. Amortized O(log N) per call
/**
 * @param {number[][]} tasks
 */
var TaskManager = function (tasks) {
  this.map = new Map(); // taskId -> [userId, priority]
  // binary max-heap of [priority, taskId]
  this.hp = [];
  for (const [u, t, p] of tasks) { this.map.set(t, [u, p]); this._push(p, t); }
};

TaskManager.prototype._push = function (p, t) {
  const hp = this.hp;
  hp.push([p, t]);
  let i = hp.length - 1;
  while (i > 0) {
    const par = (i - 1) >> 1;
    if (this._less(hp[par], hp[i])) { const tmp = hp[par]; hp[par] = hp[i]; hp[i] = tmp; i = par; }
    else break;
  }
};

// returns true if a is "less" than b (b is higher priority: larger priority, ties larger taskId)
TaskManager.prototype._less = function (a, b) {
  if (a[0] !== b[0]) return a[0] < b[0];
  return a[1] < b[1];
};

TaskManager.prototype._pop = function () {
  const hp = this.hp;
  const top = hp[0], last = hp.pop();
  if (hp.length) {
    hp[0] = last;
    let i = 0; const sz = hp.length;
    for (;;) {
      let l = 2 * i + 1, r = l + 1, big = i;
      if (l < sz && this._less(hp[big], hp[l])) big = l;
      if (r < sz && this._less(hp[big], hp[r])) big = r;
      if (big === i) break;
      const tmp = hp[big]; hp[big] = hp[i]; hp[i] = tmp; i = big;
    }
  }
  return top;
};

/**
 * @param {number} userId
 * @param {number} taskId
 * @param {number} priority
 * @return {void}
 */
TaskManager.prototype.add = function (userId, taskId, priority) {
  this.map.set(taskId, [userId, priority]);
  this._push(priority, taskId);
};

/**
 * @param {number} taskId
 * @param {number} newPriority
 * @return {void}
 */
TaskManager.prototype.edit = function (taskId, newPriority) {
  const e = this.map.get(taskId);
  e[1] = newPriority;
  this._push(newPriority, taskId);
};

/**
 * @param {number} taskId
 * @return {void}
 */
TaskManager.prototype.rmv = function (taskId) {
  this.map.delete(taskId);
};

/**
 * @return {number}
 */
TaskManager.prototype.execTop = function () {
  while (this.hp.length) {
    const [p, t] = this._pop();
    const e = this.map.get(t);
    if (e && e[1] === p) { this.map.delete(t); return e[0]; }
  }
  return -1;
};
