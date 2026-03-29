-- per customer: total orders, share made in peak hours (11:00-14:00 or 18:00-21:00, i.e.

SELECT
  customer_id,
  COUNT(*) AS total_orders,
  ROUND(100 * SUM(CASE WHEN HOUR(order_timestamp) BETWEEN 11 AND 13
                        OR HOUR(order_timestamp) BETWEEN 18 AND 20 THEN 1 ELSE 0 END) / COUNT(*)) AS peak_hour_percentage,
  ROUND(AVG(order_rating), 2) AS average_rating
FROM restaurant_orders
GROUP BY customer_id
HAVING COUNT(*) >= 3
   AND SUM(CASE WHEN HOUR(order_timestamp) BETWEEN 11 AND 13
                 OR HOUR(order_timestamp) BETWEEN 18 AND 20 THEN 1 ELSE 0 END) * 100 >= COUNT(*) * 60
   AND ROUND(AVG(order_rating), 2) >= 4.0
   AND COUNT(order_rating) * 2 >= COUNT(*)
ORDER BY average_rating DESC, customer_id DESC;
