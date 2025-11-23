export async function onRequest(context: EventContext<Env, any, any>) {
  const { results } = await context.env.DB.prepare(
    "SELECT * FROM oportunidades WHERE executada=0 ORDER BY margem DESC LIMIT 1"
  ).all();
  if (results.length) {
    const op = results[0];
    // compra externa / vende interno
    await context.env.DB.prepare(
      "UPDATE oportunidades SET executada=1 WHERE id=?"
    ).bind(op.id).run();
    // grava pedidos de compra e venda
    await context.env.DB.prepare(
      "INSERT INTO pedidos(produto_id,qtd,preco_unit,tipo,status) VALUES (?,(SELECT estoque FROM produtos WHERE id=?),?,'compra','pago')"
    ).bind(op.produto_id, op.produto_id, op.preco_ext).run();
    await context.env.DB.prepare(
      "INSERT INTO pedidos(produto_id,qtd,preco_unit,tipo,status) VALUES (?,(SELECT estoque FROM produtos WHERE id=?),?,'venda','pago')"
    ).bind(op.produto_id, op.produto_id, op.preco_int).run();
  }
  return new Response("arbitrado");
}

