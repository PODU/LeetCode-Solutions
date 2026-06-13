// a live-priority map; poll discards stale entries. O(log n) amortized
var EventManager = function (events) {
  this.pri = new Map();
  this.hp = [];
  for (const [id, p] of events) {
    this.pri.set(id, p);
    this._push([p, id]);
  }
};

EventManager.prototype._better = function (a, b) {
  return a[0] > b[0] || (a[0] === b[0] && a[1] < b[1]);
};

EventManager.prototype._push = function (e) {
  const h = this.hp;
  h.push(e);
  let i = h.length - 1;
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (!this._better(e, h[p])) break;
    h[i] = h[p]; i = p;
  }
  h[i] = e;
};

EventManager.prototype._pop = function () {
  const h = this.hp;
  const top = h[0], last = h.pop();
  if (h.length) {
    let i = 0;
    for (;;) {
      let m = i;
      const l = 2 * i + 1, r = l + 1;
      const at = idx => (idx === i ? last : h[idx]);
      if (l < h.length && this._better(h[l], at(m))) m = l;
      if (r < h.length && this._better(h[r], at(m))) m = r;
      if (m === i) break;
      h[i] = h[m]; i = m;
    }
    h[i] = last;
  }
  return top;
};

EventManager.prototype.updatePriority = function (eventId, newPriority) {
  this.pri.set(eventId, newPriority);
  this._push([newPriority, eventId]);
};

EventManager.prototype.pollHighest = function () {
  while (this.hp.length) {
    const [p, id] = this.hp[0];
    if (this.pri.get(id) === p) {
      this._pop();
      this.pri.delete(id);
      return id;
    }
    this._pop();
  }
  return -1;
};
