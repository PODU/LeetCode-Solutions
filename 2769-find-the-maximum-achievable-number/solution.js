// each op moves x down and num up by 1, closing a gap of 2, so max x = num + 2t
/**
 * @param {number} num
 * @param {number} t
 * @return {number}
 */
var theMaximumAchievableX = function (num, t) {
  return num + 2 * t;
};
