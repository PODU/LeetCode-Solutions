# Write your MySQL query statement below
# 100% bonus when employee_id is odd and name doesn't start with 'M', else 0.
SELECT employee_id,
       IF(employee_id % 2 = 1 AND name NOT LIKE 'M%', salary, 0) AS bonus
FROM Employees
ORDER BY employee_id;
