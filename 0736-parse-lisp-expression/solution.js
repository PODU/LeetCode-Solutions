/**
 * @param {string} expression
 * @return {number}
 */
var evaluate = function(expression) {
  const scopes = []; // stack of Map(name -> value)
  let i = 0;

  const lookup = (name) => {
    for (let s = scopes.length - 1; s >= 0; s--) {
      if (scopes[s].has(name)) return scopes[s].get(name);
    }
    return undefined;
  };

  // read a "token": either a nested (...) expression, an integer literal, or a
  // variable name. Returns the evaluated integer value
  const evalToken = () => {
    if (expression[i] === '(') return evalExpr();

    let start = i;
    while (i < expression.length && expression[i] !== ' ' && expression[i] !== ')') i++;
    const token = expression.slice(start, i);

    if (token[0] === '-' || (token[0] >= '0' && token[0] <= '9')) {
      return parseInt(token, 10);
    }
    return lookup(token);
  };

  const readName = () => {
    let start = i;
    while (i < expression.length && expression[i] !== ' ' && expression[i] !== ')') i++;
    return expression.slice(start, i);
  };

  const evalExpr = () => {
    i++; // consume '('
    let result;

    if (expression[i] === 'a') { // add
      i += 4; // skip "add "
      const a = evalToken();
      i++; // skip ' '
      const b = evalToken();
      result = a + b;
    } else if (expression[i] === 'm') { // mult
      i += 5; // skip "mult "
      const a = evalToken();
      i++; // skip ' '
      const b = evalToken();
      result = a * b;
    } else { // let
      i += 4; // skip "let "
      const scope = new Map();
      scopes.push(scope);

      while (true) {
        // peek: if the next chunk is the final expression (a nested expr, a
        // number, or a lone variable), evaluate and finish
        if (expression[i] === '(') {
          result = evalExpr();
          break;
        }
        const name = readName();
        if (expression[i] === ')') {
          // `name` was the final expression (variable or number literal)
          result = (name[0] === '-' || (name[0] >= '0' && name[0] <= '9'))
            ? parseInt(name, 10)
            : lookup(name);
          break;
        }
        // otherwise `name` is a variable followed by its value expression
        i++; // skip ' '
        const value = evalToken();
        scope.set(name, value);
        i++; // skip ' ' before next pair/expr
      }

      scopes.pop();
    }

    i++; // consume ')'
    return result;
  };

  return evalExpr();
};
