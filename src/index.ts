export interface Env {
  DB: D1Database;
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);

    // ---------- HEALTH ----------
    if (url.pathname === "/") return new Response("bot-farm-adult ok");

    // ---------- ESTOQUE ----------
    if (url.pathname === "/estoque") {
      const { results } = await env.DB.prepare("SELECT * FROM produtos").all();
      return Response.json(results);
    }

    // ---------- COMPRA ----------
    if (url.pathname === "/compra" && req.method === "POST") {
      const b = await req.json();
      await env.DB.prepare(
        "INSERT INTO pedidos(produto_id,qtd,preco_unit,tipo) VALUES (?,?,?,'compra')"
      ).bind(b.produto_id, b.qtd, b.preco).run();
      return Response.json({ ok: true });
    }

    // ---------- VENDA ----------
    if (url.pathname === "/venda" && req.method === "POST") {
      const b = await req.json();
      await env.DB.prepare(
        "INSERT INTO pedidos(produto_id,qtd,preco_unit,tipo) VALUES (?,?,?,'venda')"
      ).bind(b.produto_id, b.qtd, b.preco).run();
      return Response.json({ ok: true });
    }

    // ---------- WEBHOOK PAGAMENTO ----------
    if (url.pathname === "/webhook" && req.method === "POST") {
      const { pedido_id } = await req.json();
      await env.DB.prepare("UPDATE pedidos SET status='pago' WHERE id=?")
        .bind(pedido_id).run();
      return Response.json({ ok: true });
    }

    return new Response("rota inválida", { status: 404 });
  }
};
