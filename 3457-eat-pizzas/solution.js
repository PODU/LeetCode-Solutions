// D = n/4 days; odd days (ceil(D/2)) gain the max of their 4 pizzas, even days (floor(D/2)) gain the
/**
 * @param {number[]} pizzas
 * @return {number}
 */
var maxWeight = function (pizzas) {
  pizzas.sort((a, b) => b - a);
  const D = pizzas.length / 4;
  const odd = Math.ceil(D / 2), even = Math.floor(D / 2);
  let sum = 0;
  for (let i = 0; i < odd; i++) sum += pizzas[i];
  for (let j = 0; j < even; j++) sum += pizzas[odd + 2 * j + 1];
  return sum;
};
