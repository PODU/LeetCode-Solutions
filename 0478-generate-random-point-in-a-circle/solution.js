/**
 * @param {number} radius
 * @param {number} x_center
 * @param {number} y_center
 */
var Solution = function(radius, x_center, y_center) {
  this.radius = radius;
  this.x = x_center;
  this.y = y_center;
};

/**
 * @return {number[]}
 */
Solution.prototype.randPoint = function() {
  const angle = 2 * Math.PI * Math.random();
  const r = this.radius * Math.sqrt(Math.random());
  return [this.x + r * Math.cos(angle), this.y + r * Math.sin(angle)];
};

