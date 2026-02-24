WITH ranked AS (
    SELECT
        store_id, product_name, quantity, price,
        ROW_NUMBER() OVER (PARTITION BY store_id ORDER BY price DESC) AS rnh,
        ROW_NUMBER() OVER (PARTITION BY store_id ORDER BY price ASC) AS rnl,
        COUNT(*) OVER (PARTITION BY store_id) AS cnt
    FROM inventory
),
exp AS (SELECT store_id, product_name AS ep, quantity AS eq, cnt FROM ranked WHERE rnh = 1),
cheap AS (SELECT store_id, product_name AS cp, quantity AS cq FROM ranked WHERE rnl = 1)
SELECT
    s.store_id,
    s.store_name,
    s.location,
    e.ep AS most_exp_product,
    c.cp AS cheapest_product,
    ROUND(c.cq / e.eq, 2) AS imbalance_ratio
FROM stores s
JOIN exp e ON e.store_id = s.store_id
JOIN cheap c ON c.store_id = s.store_id
WHERE e.cnt >= 3 AND e.eq < c.cq
ORDER BY imbalance_ratio DESC, s.store_name ASC;
