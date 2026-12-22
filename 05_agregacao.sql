-- Quantidade de lotes e de unidades por produto, incluindo os sem estoque.
SELECT p.id, p.name, COUNT(s.id) AS stock_entries,
       COALESCE(SUM(s.quantity), 0) AS total_units
FROM product AS p
LEFT JOIN stock AS s ON s.product_id = p.id
GROUP BY p.id, p.name
ORDER BY p.id;

SELECT COALESCE(SUM(quantity), 0) AS all_units FROM stock;
