
CREATE TABLE IF NOT EXISTS produtos (
  id   INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT    NOT NULL,
  preco_compra  REAL,
  preco_venda   REAL,
  estoque       INTEGER DEFAULT 0
);


CREATE TABLE IF NOT EXISTS pedidos (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  produto_id  INTEGER,
  qtd         INTEGER,
  preco_unit  REAL,
  tipo        TEXT,
  status      TEXT DEFAULT 'pendente',
  ts          DATETIME DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE IF NOT EXISTS oportunidades (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  produto_id  INTEGER,
  preco_ext   REAL,
  preco_int   REAL,
  margem      REAL,
  executada   INTEGER DEFAULT 0,
  ts          DATETIME DEFAULT CURRENT_TIMESTAMP
);

