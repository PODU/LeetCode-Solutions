/**
 * @param {number[]} hours
 * @param {number} target
 * @return {number}
 */
var numberOfEmployeesWhoMetTarget = function (hours, target) {
  let c = 0;
  for (const h of hours) if (h >= target) c++;
  return c;
};
