-- Cada produto pode ter vários registros de estoque, um por depósito.
ALTER TABLE stock ADD CONSTRAINT fk_stock_product
    FOREIGN KEY (product_id) REFERENCES product(id)
    ON UPDATE CASCADE ON DELETE RESTRICT;
