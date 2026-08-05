-- window running sum by turn; keep rows within the limit and take

SELECT person_name
FROM (
    SELECT person_name, SUM(weight) OVER (ORDER BY turn) AS running
    FROM Queue
) t
WHERE running <= 1000
ORDER BY running DESC
LIMIT 1;
