/**
 * @param {number[]} sides
 * @return {number[]}
 */
var internalAngles = function (sides) {
  const [a, b, c] = sides;
  if (a + b <= c || a + c <= b || b + c <= a) return [];
  const deg = x => Math.acos(x) * 180 / Math.PI;
  const A = deg((b * b + c * c - a * a) / (2 * b * c));
  const B = deg((a * a + c * c - b * b) / (2 * a * c));
  const C = 180 - A - B;
  return [A, B, C].sort((x, y) => x - y);
};
