/**
 * @param {Employee[]} employees
 * @param {number} id
 * @return {number} total importance of the employee and all subordinates
 */
var GetImportance = function(employees, id) {
  const byId = new Map();
  for (const emp of employees) {
    byId.set(emp.id, emp);
  }

  let total = 0;
  const queue = [id];
  while (queue.length > 0) {
    const current = byId.get(queue.pop());
    if (current === undefined) continue;
    total += current.importance;
    for (const subId of current.subordinates) {
      queue.push(subId);
    }
  }
  return total;
};
