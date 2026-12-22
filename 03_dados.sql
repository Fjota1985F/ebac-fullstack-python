-- Dados fictícios para o exercício. CPF de teste sem validade cadastral.
INSERT INTO customer (id, first_name, last_name, cpf, email) VALUES
    (1, 'Ana', 'Rios', '11111111111', 'ana@example.org'),
    (2, 'Davi', 'Melo', '22222222222', 'davi@example.org');
INSERT INTO product (id, name, brand, price) VALUES
    (1, 'Caderno', 'Papiro', 18.90),
    (2, 'Caneta', 'Traço', 4.50),
    (3, 'Agenda', 'Papiro', 31.00);
INSERT INTO stock (id, product_id, warehouse, quantity) VALUES
    (1, 1, 'Norte', 12),
    (2, 1, 'Sul', 8),
    (3, 2, 'Norte', 15);
