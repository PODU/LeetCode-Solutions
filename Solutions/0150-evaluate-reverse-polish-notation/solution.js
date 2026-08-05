/**
 * @param {string[]} tokens
 * @return {number}
 */
// scan the tokens left to right, pushing operands onto a stack
var evalRPN = function(tokens) {
  const stack = [];

  for (const token of tokens) {
    switch (token) {
      case '+': {
        const b = stack.pop();
        const a = stack.pop();
        stack.push(a + b);
        break;
      }
      case '-': {
        const b = stack.pop();
        const a = stack.pop();
        stack.push(a - b);
        break;
      }
      case '*': {
        const b = stack.pop();
        const a = stack.pop();
        stack.push(a * b);
        break;
      }
      case '/': {
        const b = stack.pop();
        const a = stack.pop();
        stack.push(Math.trunc(a / b));
        break;
      }
      default:
        stack.push(Number(token));
    }
  }

  return stack.pop();
};
