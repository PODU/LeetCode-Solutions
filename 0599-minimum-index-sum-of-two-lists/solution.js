/**
 * @param {string[]} list1
 * @param {string[]} list2
 * @return {string[]}
 */
var findRestaurant = function(list1, list2) {
  const idx = new Map();
  for (let i = 0; i < list1.length; i++) idx.set(list1[i], i);

  let best = Infinity;
  let res = [];
  for (let j = 0; j < list2.length; j++) {
    if (idx.has(list2[j])) {
      const sum = idx.get(list2[j]) + j;
      if (sum < best) {
        best = sum;
        res = [list2[j]];
      } else if (sum === best) {
        res.push(list2[j]);
      }
    }
  }
  return res;
};
