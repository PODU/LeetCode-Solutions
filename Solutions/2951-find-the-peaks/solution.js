/**
 * @param {number[]} mountain
 * @return {number[]}
 */
var findPeaks = function (mountain) {
  const res = [];
  for (let i = 1; i + 1 < mountain.length; i++) {
    if (mountain[i] > mountain[i - 1] && mountain[i] > mountain[i + 1]) res.push(i);
  }
  return res;
};
