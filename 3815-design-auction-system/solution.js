// per item: Map userId -> amount plus a lazy max-heap of [amount, userId];
var AuctionSystem = function () {
  this.items = new Map(); // itemId -> {bids: Map, heap: []}
};

AuctionSystem.prototype._item = function (itemId) {
  let it = this.items.get(itemId);
  if (!it) { it = { bids: new Map(), heap: [] }; this.items.set(itemId, it); }
  return it;
};

// heap entries [amount, userId]; max by amount then userId
AuctionSystem.prototype._push = function (h, e) {
  h.push(e);
  let i = h.length - 1;
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (h[p][0] > e[0] || (h[p][0] === e[0] && h[p][1] >= e[1])) break;
    h[i] = h[p]; i = p;
  }
  h[i] = e;
};

AuctionSystem.prototype._pop = function (h) {
  const top = h[0], last = h.pop();
  if (h.length) {
    let i = 0;
    for (;;) {
      let m = i;
      const l = 2 * i + 1, r = l + 1;
      const better = (a, b) => a[0] > b[0] || (a[0] === b[0] && a[1] > b[1]);
      if (l < h.length && better(h[l], m === i ? last : h[m])) m = l;
      if (r < h.length && better(h[r], m === i ? last : h[m])) m = r;
      if (m === i) break;
      h[i] = h[m]; i = m;
    }
    h[i] = last;
  }
  return top;
};

AuctionSystem.prototype.addBid = function (userId, itemId, bidAmount) {
  const it = this._item(itemId);
  it.bids.set(userId, bidAmount);
  this._push(it.heap, [bidAmount, userId]);
};

AuctionSystem.prototype.updateBid = function (userId, itemId, newAmount) {
  this.addBid(userId, itemId, newAmount);
};

AuctionSystem.prototype.removeBid = function (userId, itemId) {
  const it = this._item(itemId);
  it.bids.delete(userId);
};

AuctionSystem.prototype.getHighestBidder = function (itemId) {
  const it = this._item(itemId);
  const h = it.heap;
  while (h.length) {
    const [amt, uid] = h[0];
    if (it.bids.get(uid) === amt) return uid;
    this._pop(h);
  }
  return -1;
};
