SELECT
    e.employee_id,
    e.employee_name,
    e.department,
    COUNT(*) AS meeting_heavy_weeks
FROM employees e
JOIN (
    SELECT employee_id, YEARWEEK(meeting_date, 3) AS wk
    FROM meetings
    GROUP BY employee_id, YEARWEEK(meeting_date, 3)
    HAVING SUM(duration_hours) > 20
) w ON w.employee_id = e.employee_id
GROUP BY e.employee_id, e.employee_name, e.department
HAVING COUNT(*) >= 2
ORDER BY meeting_heavy_weeks DESC, e.employee_name ASC;
