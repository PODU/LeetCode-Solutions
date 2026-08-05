-- aggregate per day, then window SUM/AVG over 6 preceding rows;

WITH daily AS (
    SELECT visited_on, SUM(amount) AS amt
    FROM Customer
    GROUP BY visited_on
)
SELECT visited_on, amount, average_amount
FROM (
    SELECT visited_on,
           SUM(amt) OVER w AS amount,
           ROUND(AVG(amt) OVER w, 2) AS average_amount,
           ROW_NUMBER() OVER (ORDER BY visited_on) AS rn
    FROM daily
    WINDOW w AS (ORDER BY visited_on ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)
) t
WHERE rn >= 7
ORDER BY visited_on;
