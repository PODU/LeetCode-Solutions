/**
 * @param {number[]} order
 * @param {number[]} friends
 * @return {number[]}
 */
var recoverOrder = function (order, friends) {
  const set = new Set(friends);
  const res = [];
  for (const id of order) if (set.has(id)) res.push(id);
  return res;
};
