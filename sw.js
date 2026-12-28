// Hora de brincar — deixa o jogo instalado funcionando sem internet.
// Este arquivo é gerado por montar_site.py: não edite a cópia que fica dentro do site.
const VERSAO = "5edff5db6625";      // muda sozinha quando qualquer arquivo do site muda
const NUCLEO = ["./", "formas-animais.js", "formas-objetos.js", "icones/apple-touch-icon.png", "icones/favicon-32.png", "icones/favicon-64.png", "icones/icone-192.png", "icones/icone-512.png", "icones/icone-mascara-192.png", "icones/icone-mascara-512.png", "index.html", "manifest.webmanifest"];        // arquivos pequenos: guardados já na instalação
const DEPOIS = ["voz/balao-abrir.mp3", "voz/balao-fim1.mp3", "voz/balao-fim2.mp3", "voz/balao-fim3.mp3", "voz/barco-abrir.mp3", "voz/barco-fim1.mp3", "voz/barco-fim2.mp3", "voz/barco-fim3.mp3", "voz/bola-abrir.mp3", "voz/bola-fim1.mp3", "voz/bola-fim2.mp3", "voz/bola-fim3.mp3", "voz/borboleta-abrir.mp3", "voz/borboleta-fim1.mp3", "voz/borboleta-fim2.mp3", "voz/borboleta-fim3.mp3", "voz/cachorro-abrir.mp3", "voz/cachorro-fim1.mp3", "voz/cachorro-fim2.mp3", "voz/cachorro-fim3.mp3", "voz/carro-abrir.mp3", "voz/carro-fim1.mp3", "voz/carro-fim2.mp3", "voz/carro-fim3.mp3", "voz/casa-abrir.mp3", "voz/casa-fim1.mp3", "voz/casa-fim2.mp3", "voz/casa-fim3.mp3", "voz/coelho-abrir.mp3", "voz/coelho-fim1.mp3", "voz/coelho-fim2.mp3", "voz/coelho-fim3.mp3", "voz/coracao-abrir.mp3", "voz/coracao-fim1.mp3", "voz/coracao-fim2.mp3", "voz/coracao-fim3.mp3", "voz/elefante-abrir.mp3", "voz/elefante-fim1.mp3", "voz/elefante-fim2.mp3", "voz/elefante-fim3.mp3", "voz/estrela-abrir.mp3", "voz/estrela-fim1.mp3", "voz/estrela-fim2.mp3", "voz/estrela-fim3.mp3", "voz/flor-abrir.mp3", "voz/flor-fim1.mp3", "voz/flor-fim2.mp3", "voz/flor-fim3.mp3", "voz/foguete-abrir.mp3", "voz/foguete-fim1.mp3", "voz/foguete-fim2.mp3", "voz/foguete-fim3.mp3", "voz/gato-abrir.mp3", "voz/gato-fim1.mp3", "voz/gato-fim2.mp3", "voz/gato-fim3.mp3", "voz/geral-abrir.mp3", "voz/geral-fim1.mp3", "voz/geral-fim2.mp3", "voz/geral-fim3.mp3", "voz/joaninha-abrir.mp3", "voz/joaninha-fim1.mp3", "voz/joaninha-fim2.mp3", "voz/joaninha-fim3.mp3", "voz/maca-abrir.mp3", "voz/maca-fim1.mp3", "voz/maca-fim2.mp3", "voz/maca-fim3.mp3", "voz/passarinho-abrir.mp3", "voz/passarinho-fim1.mp3", "voz/passarinho-fim2.mp3", "voz/passarinho-fim3.mp3", "voz/pato-abrir.mp3", "voz/pato-fim1.mp3", "voz/pato-fim2.mp3", "voz/pato-fim3.mp3", "voz/peixe-abrir.mp3", "voz/peixe-fim1.mp3", "voz/peixe-fim2.mp3", "voz/peixe-fim3.mp3", "voz/sol-abrir.mp3", "voz/sol-fim1.mp3", "voz/sol-fim2.mp3", "voz/sol-fim3.mp3", "voz/sorvete-abrir.mp3", "voz/sorvete-fim1.mp3", "voz/sorvete-fim2.mp3", "voz/sorvete-fim3.mp3", "voz/tartaruga-abrir.mp3", "voz/tartaruga-fim1.mp3", "voz/tartaruga-fim2.mp3", "voz/tartaruga-fim3.mp3"];        // falas gravadas: guardadas em segundo plano, depois que o jogo abre
const CACHE = 'brincar-' + VERSAO;
// Arquivos grandes que nunca mudam (biblioteca de rastreio de rosto): guardados à parte,
// para não serem baixados de novo a cada atualização do jogo.
const CACHE_FIXO = 'brincar-fixo-e3b0c44298fc';
const ehFixo = url => url.pathname.includes('/vendor/');
const ehImutavel = url => /\/(voz|icones)\//.test(url.pathname);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const c = await caches.open(CACHE);
    // 'reload' ignora o cache HTTP do navegador: a instalação sempre pega os arquivos novos
    await c.addAll(NUCLEO.map(u => new Request(u, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const k of await caches.keys()) {
      if (k.startsWith('brincar-') && k !== CACHE && k !== CACHE_FIXO) await caches.delete(k);
    }
    await self.clients.claim();
  })());
});

// A página avisa quando abriu; aí guardamos as falas sem atrasar nada.
self.addEventListener('message', event => {
  if (!event.data || event.data.tipo !== 'aquecer') return;
  event.waitUntil((async () => {
    const c = await caches.open(CACHE);
    for (const u of DEPOIS) {
      try { if (!(await c.match(u))) await c.add(u); } catch (e) { /* sem rede agora: tenta na próxima vez */ }
    }
  })());
});

async function daRede(req, cache) {
  const resp = await fetch(req);
  // só guarda respostas completas do próprio site (206 = pedaço de arquivo, não serve)
  if (resp.status === 200 && resp.type === 'basic') {
    try { await cache.put(req, resp.clone()); } catch (e) { /* sem espaço: segue sem guardar */ }
  }
  return resp;
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    const fixo = ehFixo(url);
    const cache = await caches.open(fixo ? CACHE_FIXO : CACHE);
    const guardado = await cache.match(req, { ignoreSearch: true });
    if (guardado && (fixo || ehImutavel(url))) return guardado;          // nunca muda: nem consulta a rede
    if (guardado) {                                                      // responde na hora e atualiza por trás
      event.waitUntil(daRede(req, cache).catch(() => {}));
      return guardado;
    }
    try {
      return await daRede(req, cache);
    } catch (e) {
      if (req.mode === 'navigate') {                                     // sem rede: abre a tela inicial guardada
        const inicio = await cache.match('./index.html') || await cache.match('./');
        if (inicio) return inicio;
      }
      return Response.error();
    }
  })());
});
