import pandas as pd
from collections import deque


def analyze_organization_hierarchy(employees: pd.DataFrame) -> pd.DataFrame:
    ids = employees['employee_id'].tolist()
    name = dict(zip(employees['employee_id'], employees['employee_name']))
    sal = dict(zip(employees['employee_id'], employees['salary']))
    mgr = dict(zip(employees['employee_id'], employees['manager_id']))
    children = {i: [] for i in ids}
    roots = []
    for i in ids:
        m = mgr[i]
        if pd.isna(m):
            roots.append(i)
        else:
            children[int(m)].append(i)

    level = {}
    for r in roots:
        dq = deque([(r, 1)])
        while dq:
            node, lv = dq.popleft()
            level[node] = lv
            for c in children[node]:
                dq.append((c, lv + 1))

    team = {i: 0 for i in ids}
    budget = {i: sal[i] for i in ids}
    for r in roots:
        # iterative post-order
        order = []
        stack = [r]
        while stack:
            node = stack.pop()
            order.append(node)
            for c in children[node]:
                stack.append(c)
        for node in reversed(order):
            for c in children[node]:
                team[node] += team[c] + 1
                budget[node] += budget[c]

    df = pd.DataFrame({
        'employee_id': ids,
        'employee_name': [name[i] for i in ids],
        'level': [level[i] for i in ids],
        'team_size': [team[i] for i in ids],
        'budget': [budget[i] for i in ids],
    })
    return df.sort_values(['level', 'budget', 'employee_name'],
                          ascending=[True, False, True]).reset_index(drop=True)
