/**
 * @param {number[]} asteroids
 * @return {number[]}
 */
// simulate collisions using a stack
var asteroidCollision = function(asteroids) {
  const stack = [];

  for (const a of asteroids) {
    let alive = true;

    while (alive && a < 0 && stack.length > 0 && stack[stack.length - 1] > 0) {
      const top = stack[stack.length - 1];
      if (top < -a) {
        stack.pop(); // top explodes, a continues
      } else if (top === -a) {
        stack.pop(); // both explode
        alive = false;
      } else {
        alive = false; // a explodes, top survives
      }
    }

    if (alive) stack.push(a);
  }

  return stack;
};
