// FIFO queues with a cancelled set; match pops the earliest live rider and
// earliest driver. O(1) amortized per op
var RideSharingSystem = function () {
  this.riders = [];
  this.rh = 0;
  this.drivers = [];
  this.dh = 0;
  this.cancelled = new Set();
  this.matched = new Set();
  this.exists = new Set();
};

RideSharingSystem.prototype.addRider = function (riderId) {
  this.riders.push(riderId);
  this.exists.add(riderId);
};

RideSharingSystem.prototype.addDriver = function (driverId) {
  this.drivers.push(driverId);
};

RideSharingSystem.prototype.matchDriverWithRider = function () {
  while (this.rh < this.riders.length && this.cancelled.has(this.riders[this.rh])) this.rh++;
  if (this.rh >= this.riders.length || this.dh >= this.drivers.length) return [-1, -1];
  const rider = this.riders[this.rh++];
  const driver = this.drivers[this.dh++];
  this.matched.add(rider);
  return [driver, rider];
};

RideSharingSystem.prototype.cancelRider = function (riderId) {
  if (this.exists.has(riderId) && !this.matched.has(riderId)) this.cancelled.add(riderId);
};
