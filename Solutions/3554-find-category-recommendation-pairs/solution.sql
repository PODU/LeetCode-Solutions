WITH uc AS (
    SELECT DISTINCT p.user_id, i.category
    FROM ProductPurchases p
    JOIN ProductInfo i ON i.product_id = p.product_id
)
SELECT
    a.category AS category1,
    b.category AS category2,
    COUNT(DISTINCT a.user_id) AS customer_count
FROM uc a
JOIN uc b ON a.user_id = b.user_id AND a.category < b.category
GROUP BY a.category, b.category
HAVING COUNT(DISTINCT a.user_id) >= 3
ORDER BY customer_count DESC, category1 ASC, category2 ASC;
