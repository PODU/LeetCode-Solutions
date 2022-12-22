/**
 * @param {string[][]} accounts
 * @return {string[][]}
 */
var accountsMerge = function(accounts) {
  const n = accounts.length;
  const parent = new Array(n);
  for (let i = 0; i < n; i++) parent[i] = i;

  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };

  const union = (a, b) => {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) parent[ra] = rb;
  };

  const emailToIndex = new Map();
  for (let i = 0; i < n; i++) {
    for (let j = 1; j < accounts[i].length; j++) {
      const email = accounts[i][j];
      if (emailToIndex.has(email)) {
        union(i, emailToIndex.get(email));
      } else {
        emailToIndex.set(email, i);
      }
    }
  }

  const rootToEmails = new Map();
  for (const [email, idx] of emailToIndex) {
    const root = find(idx);
    if (!rootToEmails.has(root)) rootToEmails.set(root, []);
    rootToEmails.get(root).push(email);
  }

  const result = [];
  for (const [root, emails] of rootToEmails) {
    emails.sort();
    result.push([accounts[root][0], ...emails]);
  }

  return result;
};
