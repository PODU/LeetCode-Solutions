/**
 * @param {integer} init
 * @return {Object}
 */
var createCounter = function (init) {
  let x = init;
  return {
    increment() { return ++x; },
    decrement() { return --x; },
    reset() { x = init; return x; },
  };
};
