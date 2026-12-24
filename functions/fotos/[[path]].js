// O Pages manda o arquivo inteiro mesmo quando pedem um trecho; o Safari do iPhone precisa do 206.
export function trecho(cabecalho, tamanho) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(cabecalho || '')
  if (!m || (!m[1] && !m[2])) return null
  const ini = m[1] ? Number(m[1]) : Math.max(tamanho - Number(m[2]), 0)
  const fim = m[1] && m[2] ? Math.min(Number(m[2]), tamanho - 1) : tamanho - 1
  return ini <= fim ? [ini, fim] : null
}

export async function onRequest({ request, env }) {
  const pedido = request.headers.get('range')
  if (!pedido || request.method !== 'GET') return env.ASSETS.fetch(request)
  const limpo = new Headers(request.headers)
  for (const h of ['range', 'if-range', 'if-none-match', 'if-modified-since']) limpo.delete(h)
  const inteiro = await env.ASSETS.fetch(new Request(request.url, { headers: limpo }))
  if (inteiro.status !== 200) return inteiro
  const dados = await inteiro.arrayBuffer()
  const t = trecho(pedido, dados.byteLength)
  const headers = new Headers(inteiro.headers)
  headers.set('Accept-Ranges', 'bytes')
  if (!t) return new Response(dados, { status: 200, headers })
  headers.set('Content-Range', `bytes ${t[0]}-${t[1]}/${dados.byteLength}`)
  headers.set('Content-Length', String(t[1] - t[0] + 1))
  return new Response(dados.slice(t[0], t[1] + 1), { status: 206, headers })
}
