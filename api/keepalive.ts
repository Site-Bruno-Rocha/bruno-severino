// Chamada diária da Vercel Cron (vercel.json). O Supabase Free pausa o projeto
// depois de 7 dias sem uso, e aí o blog para de carregar. Uma consulta por dia
// à tabela de posts mantém o banco ativo.
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    return Response.json({ ok: false, erro: "variáveis do Supabase ausentes" }, { status: 500 });
  }

  let resposta: Response;
  try {
    resposta = await fetch(`${url}/rest/v1/posts?select=id&status=eq.published&limit=1`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
    });
  } catch (erro) {
    // Sem DNS: o projeto já está pausado e precisa ser restaurado no painel.
    return Response.json({ ok: false, erro: String(erro) }, { status: 502 });
  }

  return Response.json(
    { ok: resposta.ok, status: resposta.status, em: new Date().toISOString() },
    { status: resposta.ok ? 200 : 502 },
  );
}
