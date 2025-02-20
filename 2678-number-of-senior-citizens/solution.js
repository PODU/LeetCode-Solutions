/**
 * @param {string[]} details
 * @return {number}
 */
var countSeniors = function (details) {
  let c = 0;
  for (const s of details) if (Number(s.slice(11, 13)) > 60) c++;
  return c;
};
