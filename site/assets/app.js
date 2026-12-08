/* Central de IA Trip Angle — site do catálogo (sem framework, roteamento por hash) */
(() => {
  'use strict';

  const S = { cat: null, items: [], byId: new Map(), types: {}, cats: {}, stack: [], origin: '', limite: 60 };
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const dec = (s) => { try { return decodeURIComponent(s); } catch (e) { return s; } };
  const urlSegura = (u) => (/^https?:\/\//i.test(String(u || '')) ? String(u) : '');
  const norm = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const store = {
    get(k, d) {
      try {
        const v = localStorage.getItem(k);
        if (!v) return d;
        const x = JSON.parse(v);
        // valor de outro formato (outro site no mesmo domínio, versão antiga) volta ao padrão
        if (Array.isArray(d)) return Array.isArray(x) ? x : d;
        if (d && typeof d === 'object') return x && typeof x === 'object' && !Array.isArray(x) ? x : d;
        return x;
      } catch (e) { return d; }
    },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sem armazenamento */ } },
  };

  const I = {
    copiar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="11" height="11" rx="1"/><path d="M5 15V5a1 1 0 0 1 1-1h10"/></svg>',
    ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m5 12 5 5 9-10"/></svg>',
    mais: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>',
    lixo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
    baixar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"/></svg>',
    busca: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 5h5v5M19 5l-8 8M18 14v5H5V6h5"/></svg>',
    estrela: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9L12 3Z"/></svg>',
    estrelaCheia: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9L12 3Z"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    cadeado: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    pasta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/></svg>',
  };
  const TRI = '<svg class="tri" viewBox="190 190 710 612" aria-hidden="true"><g fill="none" stroke="#CE0103" stroke-width="3"><polygon points="543,211 736,548 673,664 478,325"/><polygon points="406,434 532,434 334,782 210,782"/><polygon points="411,671 815,671 880,783 474,783"/></g></svg>';

  // ---------------------------------------------------------------- dados
  async function carregar() {
    const r = await fetch('api/catalog.json', { cache: 'no-cache' });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    S.cat = await r.json();
    S.items = S.cat.items || [];
    S.items.forEach((it) => {
      S.byId.set(it.id, it);
      it._busca = norm([it.title, it.name, it.description, (it.tags || []).join(' '), it.category, it.author,
        it.source && it.source.repo].join(' '));
      it._titulo = norm(it.title + ' ' + it.name);
    });
    (S.cat.types || []).forEach((t) => { S.types[t.id] = t; });
    (S.cat.categories || []).forEach((c) => { S.cats[c.id] = c; });
    const hub = S.cat.hub || {};
    S.origin = (hub.siteUrl || (location.origin + location.pathname.replace(/[^/]*$/, ''))).replace(/\/+$/, '');
    S.stack = store.get('ta-stack', []).filter((id) => S.byId.has(id));
  }

  const tipo = (id) => S.types[id] || { label: id, singular: id, flag: '--' + id };
  const catInfo = (id) => S.cats[id] || { id, label: id, icon: '•' };
  const ref = (it) => `${it.category}/${it.name}`;
  // macOS/Linux: process substitution do bash/zsh. Windows (PowerShell e cmd) não tem <(...): usa o py.
  const ehWindows = /Windows/i.test(navigator.userAgent || '');
  const pyUnix = () => `python3 <(curl -fsSL ${S.origin}/tahub.py)`;
  const pyWin = () => `py -c "import urllib.request as u;exec(u.urlopen('${S.origin}/tahub.py').read())"`;
  const pyCmd = () => (ehWindows ? pyWin() : pyUnix());
  const cmdItem = (it) => (it.type === 'sites' ? urlSegura((it.site || {}).url) : `${pyCmd()} ${tipo(it.type).flag} ${ref(it)}`);
  const instalavel = (it) => it.type !== 'sites';
  function seloStatus(it) {
    const st = it.status;
    if (!st) return '';
    const cfg = { testado: ['Testado', 'status-testado'], controle: ['Controle', 'cheio brilho'], rascunho: ['Rascunho', 'cinza'] }[st];
    return cfg ? `<span class="selo ${cfg[1]}" title="${esc(it.testedAt ? 'Testado em ' + it.testedAt : '')}"><span>${cfg[0]}</span></span>` : '';
  }
  const urlItem = (it) => `#/item/${it.id}`;
  const hub = () => (S.cat && S.cat.hub) || {};
  const mpNome = () => hub().marketplaceName || 'trip-angle';
  const mpAdd = () => (hub().githubRepo ? `/plugin marketplace add ${hub().githubRepo}` : null);
  const fmtBytes = (n) => (n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : n > 1024 ? Math.round(n / 1024) + ' KB' : (n || 0) + ' B');
  const fmtData = (d) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(d || '')); return m ? `${m[3]}/${m[2]}/${m[1]}` : '—'; };

  function origemTexto(it) {
    const s = it.source || {};
    if (s.kind === 'github' && s.repo) return s.repo;
    if (s.kind === 'aitmpl') return 'via aitmpl.com';
    return it.author || 'Trip Angle';
  }
  function origemUrl(it) {
    const s = it.source || {};
    if (urlSegura(s.url)) return s.url;
    if (s.repo && /^[\w.-]+\/[\w.-]+$/.test(s.repo)) return `https://github.com/${s.repo}`;
    return null;
  }

  // ---------------------------------------------------------------- busca
  function buscar(q, base) {
    const termos = norm(q).split(/\s+/).filter(Boolean);
    const lista = base || S.items;
    if (!termos.length) return lista.slice();
    const out = [];
    for (const it of lista) {
      let pts = 0;
      let ok = true;
      for (const t of termos) {
        if (!it._busca.includes(t)) { ok = false; break; }
        if (it._titulo.includes(t)) pts += 10;
        if (norm(it.name) === t) pts += 20;
        if ((it.tags || []).some((g) => norm(g).includes(t))) pts += 4;
      }
      if (ok) { if (it.featured) pts += 2; out.push([pts, it]); }
    }
    out.sort((a, b) => b[0] - a[0] || a[1].title.localeCompare(b[1].title));
    return out.map((x) => x[1]);
  }

  function ordenar(lista, ordem) {
    const l = lista.slice();
    if (ordem === 'az') l.sort((a, b) => a.title.localeCompare(b.title, 'pt'));
    else if (ordem === 'recentes') l.sort((a, b) => String(b.addedAt).localeCompare(String(a.addedAt)) || a.title.localeCompare(b.title));
    else l.sort((a, b) => ((b.level === 'mestre') - (a.level === 'mestre')) || (b.featured - a.featured) || (a.partOf ? 1 : 0) - (b.partOf ? 1 : 0) || a.title.localeCompare(b.title, 'pt'));
    return l;
  }

  // ---------------------------------------------------------------- stack
  function salvarStack() {
    store.set('ta-stack', S.stack);
    const b = $('#stackBadge');
    b.dataset.n = S.stack.length;
    b.textContent = S.stack.length || '';
    $$('[data-stack]').forEach((el) => marcarBotao(el));
    if ($('#gaveta').classList.contains('aberta')) desenharStack();
  }
  function marcarBotao(el) {
    const on = S.stack.includes(el.dataset.stack);
    el.classList.toggle('na-stack', on);
    el.innerHTML = on ? I.ok : I.mais;
    el.setAttribute('aria-label', on ? 'Remover da stack' : 'Adicionar à stack');
    el.title = on ? 'Na sua stack (clique para remover)' : 'Adicionar à stack';
  }
  function alternarStack(id) {
    const trava = bloqueio(S.byId.get(id));
    if (trava && !S.stack.includes(id)) { toast(trava === 'completo' ? 'Bloqueado: faz parte do acesso completo' : 'Entre para usar a stack'); location.hash = trava === 'completo' ? '#/planos' : '#/entrar'; return; }
    const i = S.stack.indexOf(id);
    if (i >= 0) { S.stack.splice(i, 1); toast('Removido da stack'); } else { S.stack.push(id); toast('Adicionado à stack'); }
    salvarStack();
  }
  function cmdStack(ids) {
    const porFlag = {};
    ids.map((id) => S.byId.get(id)).filter((it) => it && instalavel(it)).forEach((it) => {
      const f = tipo(it.type).flag;
      (porFlag[f] = porFlag[f] || []).push(ref(it));
    });
    const partes = Object.entries(porFlag).map(([f, v]) => `  ${f} ${v.join(',')}`);
    if (!partes.length) return '';
    return ehWindows ? `${pyCmd()} ${partes.map((s) => s.trim()).join(' ')}` : `${pyCmd()} \\\n${partes.join(' \\\n')}`;
  }
  function desenharStack() {
    const lista = $('#stackLista');
    const rod = $('#stackRodape');
    if (!S.stack.length) {
      lista.innerHTML = `<div class="vazio" style="margin-top:12px"><p class="h3">Stack vazia</p><p>Clique no <b>+</b> dos componentes para juntar tudo num comando só.</p></div>`;
      rod.innerHTML = `<a class="btn" href="#/explorar">Explorar componentes</a>`;
      return;
    }
    lista.innerHTML = S.stack.map((id) => {
      const it = S.byId.get(id);
      return `<div class="linha-stack">
        <span class="selo cinza"><span>${esc(tipo(it.type).singular)}</span></span>
        <div><b><a href="${urlItem(it)}">${esc(it.title)}</a></b><small>${esc(ref(it))}</small></div>
        <button class="btn fantasma peq icone" data-remover="${esc(id)}" aria-label="Remover ${esc(it.title)}">${I.lixo}</button>
      </div>`;
    }).join('');
    const cmd = cmdStack(S.stack);
    rod.innerHTML = `
      <span class="colchete">${S.stack.length} componente${S.stack.length > 1 ? 's' : ''}</span>
      ${blocoCmd(cmd)}
      <p class="nota">Rode na pasta do projeto. O instalador mostra o que vai gravar e pede confirmação.</p>
      <div class="linha-btns">
        <button class="btn vermelho" data-copiar="${esc(cmd)}">${I.copiar} Copiar comando</button>
        <button class="btn" id="compartilharStack">${I.link} Link</button>
        <button class="btn fantasma" id="limparStack">Limpar</button>
      </div>`;
  }
  function abrirGaveta(abrir) {
    const g = $('#gaveta');
    g.classList.toggle('aberta', abrir);
    g.setAttribute('aria-hidden', String(!abrir));
    g.inert = !abrir; // fechada, os botões dela saem da navegação pelo Tab
    $('#veu').classList.toggle('aberto', abrir);
    if (abrir) desenharStack();
  }

  // ---------------------------------------------------------------- componentes de UI
  function blocoCmd(texto, prompt = true) {
    const linhas = esc(texto).replace(/(^|\s)(--?[a-z][a-z-]*)/g, '$1<span class="fl">$2</span>');
    return `<div class="cmd"><code>${prompt && !texto.startsWith('/') ? '<span class="p">$ </span>' : ''}${linhas}</code>
      <button class="btn fantasma peq icone" data-copiar="${esc(texto)}" aria-label="Copiar comando">${I.copiar}</button></div>`;
  }
  function selo(texto, extra = '') { return `<span class="selo ${extra}"><span>${esc(texto)}</span></span>`; }

  function faixaPreco(it) {
    const pr = norm((it.site || {}).pricing || '');
    if (!pr || /descontinuad/.test(pr)) return '';
    if (/freemium|plano gratis|gratis \+|tem gratis|free tier|teste gratis/.test(pr)) return /^teste gratis/.test(pr) ? 'pago' : 'freemium';
    if (/^gratis|^gratuito|^free\b|open source|codigo aberto/.test(pr)) return 'gratis';
    return 'pago';
  }
  function card(it) {
    const c = catInfo(it.category);
    const tags = (it.tags || []).slice(0, 3).map((t) => `<span class="tag-x">${esc(t)}</span>`).join('');
    return `<article class="card ${it.featured ? 'destaque' : ''}">
      <div class="topo-card">${it.level === 'mestre' ? selo('Prompt mestre', 'cheio brilho') : selo(tipo(it.type).singular, it.featured ? 'cheio' : 'cinza')}${chipPlano(it)}${seloStatus(it)}${it.type === 'sites' && faixaPreco(it) === 'gratis' ? selo('Grátis', 'status-testado') : ''}<span class="cat">${esc(c.label)}</span></div>
      ${it.level === 'mestre' && (it.etapas || it.tempo) ? `<div class="meta-mestre">${it.etapas ? `<span><b>${it.etapas}</b> etapas</span>` : ''}${it.tempo ? `<span>${esc(it.tempo)}</span>` : ''}${(it.variables || []).length ? `<span><b>${it.variables.length}</b> insumos</span>` : ''}</div>` : ''}
      <h3 class="card-t"><a href="${urlItem(it)}">${esc(it.title)}</a></h3>
      <p class="desc">${esc(it.description || 'Sem descrição.')}</p>
      ${it.type === 'prompts' && it.preview && !bloqueio(it) ? `<p class="previa">${esc(it.preview)}</p>` : ''}
      ${it.type === 'prompts' ? `<div class="tags">${(it.variables || []).slice(0, 4).map((v) => `<span class="tag-x var">{{${esc(v.name)}}}</span>`).join('')}${(it.tools || []).slice(0, 3).map((t) => `<span class="tag-x ferr">${esc(nomeFerr(t))}</span>`).join('')}</div>`
        : it.type === 'repos' && it.detalhes ? `<div class="tags">${chipsRepo(it)}</div>` : tags ? `<div class="tags">${tags}</div>` : ''}
      <div class="rodape-card">
        <span class="orig">${it.partOf ? '<span class="ponto off"></span>parte de ' + esc(S.byId.get(it.partOf)?.title || 'plugin') : esc(origemTexto(it))}</span>
        <span class="btns">${instalavel(it) && !bloqueio(it) ? `
          <button class="btn peq icone" data-copiar="${esc(cmdItem(it))}" aria-label="Copiar comando de instalação" title="Copiar comando de instalação">${I.copiar}</button>
          <button class="btn peq icone" data-stack="${esc(it.id)}"></button>` : `
          <a class="btn peq" href="${esc(cmdItem(it))}" target="_blank" rel="noopener" style="position:relative;z-index:1">Abrir ${I.ext}</a>`}
          <button class="btn peq icone" data-fav="${esc(it.id)}"></button>
        </span>
      </div>
    </article>`;
  }

  function contar(tipoId) { return (S.cat.counts || {})[tipoId] || 0; }

  // ---------------------------------------------------------------- prompts
  const FERRAMENTAS = { claude: 'Claude', chatgpt: 'ChatGPT', gemini: 'Gemini', midjourney: 'Midjourney', ideogram: 'Ideogram',
    'gpt-image': 'GPT Image', veo: 'Veo', kling: 'Kling', runway: 'Runway', suno: 'Suno', elevenlabs: 'ElevenLabs', perplexity: 'Perplexity',
    manus: 'Manus', lovable: 'Lovable', codex: 'Codex', notion: 'Notion', heygen: 'HeyGen', capcut: 'CapCut',
    'claude-code': 'Claude Code', bolt: 'Bolt', v0: 'v0', replit: 'Replit', cursor: 'Cursor', seedance: 'Seedance', higgsfield: 'Higgsfield',
    flow: 'Google Flow', 'nano-banana': 'Nano Banana', descript: 'Descript', 'n8n': 'n8n', framer: 'Framer', supabase: 'Supabase' };
  const nomeFerr = (t) => FERRAMENTAS[String(t).toLowerCase()] || t;
  const LONGO = /transcri|texto|copy|coment|review|pagina|página|conteudo|conteúdo|roteiro|descri|lista|anuncio|anúncio|dados|metricas|métricas|historia|história|briefing|swipe|exemplo/i;
  const promptCache = new Map();
  async function textoPrompt(it) {
    if (promptCache.has(it.id)) return promptCache.get(it.id);
    const r = await fetch(it.base);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const bruto = await r.text();
    const m = bruto.match(/^---\s*\n[\s\S]*?\n---\s*\n?/);
    const corpo = (m ? bruto.slice(m[0].length) : bruto).trim();
    promptCache.set(it.id, corpo);
    return corpo;
  }
  function preencher(corpo, valores, vars) {
    const info = {};
    (vars || []).forEach((v) => { info[v.name] = v; });
    return corpo.replace(/\{\{\s*([A-Za-z0-9_]+)\s*\}\}/g, (todo, nome) => {
      const val = valores[nome] && valores[nome].trim();
      if (val) return val;
      const v = info[nome];
      if (v && v.default) return `${v.default} (padrão)`;
      if (v && v.required === false) return '(não informado)';
      return todo;
    });
  }
  function painelPrompt(it) {
    const vars = it.variables || [];
    const salvo = store.get('ta-vars-' + it.id, {});
    return `<div class="painel usar-prompt" style="margin-top:18px">
      <header><span class="ponto"></span><span class="colchete">Usar este prompt</span><a class="btn fantasma peq" href="#/perfil" title="Campos como produto, nicho e avatar vêm do seu perfil">Meu perfil</a>
        <span class="direita">${(it.tools || []).map((t) => `<span class="tag-x ferr">${esc(nomeFerr(t))}</span>`).join(' ')}</span></header>
      <div class="corpo">
        ${vars.length ? `<form class="form" id="formVars">${vars.map((v) => {
          const longo = LONGO.test(v.name + ' ' + v.label) || v.name === 'sua_oferta';
          const doPerfil = !salvo[v.name] && perfilValor(v.name);
          const val = esc(salvo[v.name] || perfilValor(v.name) || '');
          return `<label>${v.required ? '<span class="obrig" title="Obrigatório">●</span> ' : ''}${esc(v.label)}${v.required === false ? ` <span class="dica">(${v.default ? 'padrão: ' + esc(v.default) : 'opcional'})</span>` : ''} <span class="dica mono">{{${esc(v.name)}}}${doPerfil ? ' · <span style="color:var(--verde)">do seu perfil</span>' : ''}</span>${longo
            ? `<textarea name="${esc(v.name)}" rows="4" style="min-height:96px;font-family:var(--f-texto)">${val}</textarea>`
            : `<input name="${esc(v.name)}" value="${val}" autocomplete="off">`}</label>`;
        }).join('')}</form>` : '<p class="nota" style="margin-top:0">Este prompt não tem variáveis: é só copiar e usar.</p>'}
        ${it.output ? `<p class="nota"><b>Entrega:</b> ${esc(it.output)}</p>` : ''}
        <div class="previa-prompt"><pre id="promptFinal" class="cru">Carregando o prompt…</pre></div>
        <div class="acoes-prompt">
          <button class="btn vermelho" id="copiarPrompt">${I.copiar} Copiar prompt</button>
          <a class="btn" id="abrirClaude" href="https://claude.ai/new" target="_blank" rel="noopener" title="Copia o prompt e abre o Claude: é só colar">Copiar e abrir o Claude ${I.ext}</a>
          <a class="btn" id="abrirChatgpt" href="https://chatgpt.com/" target="_blank" rel="noopener" title="Copia o prompt e abre o ChatGPT: é só colar">Copiar e abrir o ChatGPT ${I.ext}</a>
          <a class="btn" id="abrirGemini" href="https://gemini.google.com/app" target="_blank" rel="noopener" title="Copia o prompt e abre o Gemini: é só colar">Copiar e abrir o Gemini ${I.ext}</a>
          ${vars.length ? '<button class="btn fantasma" id="limparVars" type="button">Limpar campos</button>' : ''}
        </div>
        <p class="nota" id="notaFaltando"></p>
        ${ctaLinha()}
      </div>
    </div>`;
  }
  async function ligarPrompt(it) {
    const pre = $('#promptFinal');
    if (!pre) return;
    const painel = pre.closest('.usar-prompt');
    const no = (sel) => $(sel, painel);
    let corpo;
    try { corpo = await textoPrompt(it); } catch (e) {
      if (!pre.isConnected) return;
      pre.textContent = 'Não consegui carregar o prompt (' + e.message + '). Confira a internet e recarregue a página.';
      ['#copiarPrompt', '#abrirClaude', '#abrirChatgpt', '#abrirGemini'].forEach((s) => { const b = no(s); if (b) { b.classList.add('desab'); b.setAttribute('aria-disabled', 'true'); b.removeAttribute('href'); b.addEventListener('click', (ev) => { ev.preventDefault(); toast('O prompt não carregou: recarregue a página'); }); } });
      return;
    }
    // a pessoa pode ter mudado de página enquanto o arquivo chegava: não liga nada na página nova
    if (!pre.isConnected) return;
    const form = no('#formVars');
    const valores = () => { const v = {}; if (form) $$('input, textarea', form).forEach((el) => { v[el.name] = el.value; }); return v; };
    const atualizar = () => {
      const v = valores();
      const final = preencher(corpo, v, it.variables);
      pre.textContent = final;
      const faltam = (it.variables || []).filter((x) => x.required !== false && !(v[x.name] || '').trim()).map((x) => x.label);
      no('#notaFaltando').innerHTML = faltam.length ? `Faltam ${faltam.length} obrigatório(s): ${faltam.map(esc).join(', ')}. Você pode copiar assim mesmo: o modelo pede o que faltar numa única pergunta. Campos opcionais vazios usam o padrão.` : '<span style="color:var(--verde)">● Obrigatórios preenchidos. Opcionais vazios usam o padrão.</span>';
      store.set('ta-vars-' + it.id, v);
      return final;
    };
    if (form) form.addEventListener('input', atualizar);
    no('#copiarPrompt').addEventListener('click', (e) => copiar(atualizar(), e.currentTarget));
    // o prompt mestre é longo demais para ir no link: copia antes e o link só abre o chat
    ['#abrirClaude', '#abrirChatgpt', '#abrirGemini'].forEach((s) => no(s).addEventListener('click', () => copiar(atualizar(), null, 'Prompt copiado. No chat, cole com Ctrl+V (⌘V no Mac) e envie.')));
    const lv = no('#limparVars');
    if (lv) lv.addEventListener('click', () => { $$('input, textarea', form).forEach((el) => { el.value = ''; }); atualizar(); });
    atualizar();
  }

  function paginaPrompts(p) {
    const etapa = p.get('cat') || '';
    const ferr = p.get('ferramenta') || '';
    const q = p.get('q') || '';
    const todos = S.items.filter((i) => i.type === 'prompts');
    const porCat = {};
    todos.forEach((i) => { porCat[i.category] = (porCat[i.category] || 0) + 1; });
    const ferrs = {};
    todos.forEach((i) => (i.tools || []).forEach((t) => { ferrs[t] = (ferrs[t] || 0) + 1; }));
    let lista = todos.filter((i) => (!etapa || i.category === etapa) && (!ferr || (i.tools || []).includes(ferr)));
    lista = q ? buscar(q, lista) : ordenar(lista, 'destaque');
    const link = (o) => {
      const n = new URLSearchParams();
      Object.entries(Object.assign({ cat: etapa, ferramenta: ferr, q }, o)).forEach(([k, v]) => { if (v) n.set(k, v); });
      return '#/prompts' + (n.toString() ? '?' + n : '');
    };
    const ordemCats = (S.cat.categories || []).filter((c) => porCat[c.id]);
    const frameworks = S.items.filter((i) => i.type === 'frameworks');
    return `<section class="hero" style="padding-bottom:10px">${TRI}<div class="wrap">
        <span class="colchete">Biblioteca de prompts</span>
        <h1 class="titulo" style="font-size:clamp(40px,6vw,76px)">Prompts prontos<br>para <em>o digital</em></h1>
        <p class="lead">Espionagem, extração de copy, avatar, oferta, criativos e formatos. Preencha os campos, copie ou abra direto no Claude ou no ChatGPT. No Claude Code, cada prompt vira um <b>/comando</b>.</p>
      </div></section>
      <div class="wrap" style="position:relative;z-index:1;padding-bottom:60px">
        <div class="chips-cat" style="display:flex;flex-wrap:wrap">
          <a href="${link({ cat: '' })}" class="${!etapa ? 'ativo' : ''}">Todas as etapas · ${todos.length}</a>
          ${ordemCats.map((c) => `<a href="${link({ cat: c.id })}" class="${etapa === c.id ? 'ativo' : ''}">${esc(c.icon || '')} ${esc(c.label)} · ${porCat[c.id]}</a>`).join('')}
        </div>
        <div class="filtros">
          <label class="campo">${I.busca}<input id="filtroPrompts" type="search" value="${esc(q)}" placeholder="Buscar prompt: VSL, avatar, UGC, Biblioteca de Anúncios…" aria-label="Buscar prompt"></label>
          <select id="filtroFerr" aria-label="Ferramenta"><option value="">Qualquer ferramenta</option>${Object.keys(ferrs).sort().map((t) => `<option value="${esc(t)}" ${t === ferr ? 'selected' : ''}>${esc(nomeFerr(t))} (${ferrs[t]})</option>`).join('')}</select>
        </div>
        <div class="resultados"><p class="resumo">${lista.length} prompt${lista.length === 1 ? '' : 's'}${q ? ` para “${esc(q)}”` : ''}</p>
        ${(() => {
          const mestres = lista.filter((i) => i.level === 'mestre');
          const modulos = lista.filter((i) => i.level !== 'mestre');
          if (!lista.length) return `<div class="vazio"><p class="h3">Nenhum prompt aqui ainda</p><p>Cadastre pelo painel admin em <b>Criar prompt</b>.</p></div>`;
          return (mestres.length ? `<div class="cab" style="margin-top:8px"><div><span class="colchete">Prompts mestres</span><h2 class="h2">Uma missão <em>inteira</em> por prompt</h2>
              <p>Pedem todos os insumos de uma vez, executam as etapas em sequência, se revisam e entregam o resultado final. Menos idas e vindas, menos créditos gastos.</p></div></div>
              <div class="grid">${mestres.map(card).join('')}</div>` : '')
            + (modulos.length ? `${mestres.length ? '<div class="cab" style="margin-top:36px"><div><span class="colchete">Módulos</span><h2 class="h2">Partes da missão <em>sob medida</em></h2><p>Para quando você precisa de uma etapa específica.</p></div></div>' : ''}
              <div class="grid">${modulos.map(card).join('')}</div>` : '');
        })()}</div>
        ${frameworks.length ? `<div class="cab" style="margin-top:44px"><div><span class="colchete">Frameworks</span><h2 class="h2">Os métodos <em>por trás</em></h2>
          <p>Estruturas de copy, oferta e criativos explicadas com exemplo e prompt para aplicar. No Claude Code, cada framework vira uma skill.</p></div>
          <a class="btn" href="#/explorar?tipo=frameworks">Ver todos</a></div>
          <div class="grid">${ordenar(frameworks, 'destaque').slice(0, 6).map(card).join('')}</div>` : ''}
      </div>`;
  }

  // ---------------------------------------------------------------- perfil da oferta
  const PERFIL = [
    ['produto', 'Produto ou oferta', 'Ex.: Curso Seca Barriga 30D', ['produto', 'produto_ou_oferta', 'nome_do_produto', 'oferta', 'nome_da_oferta']],
    ['nicho', 'Nicho e subnicho', 'Ex.: emagrecimento para mulheres 35+', ['nicho', 'seu_nicho', 'produto_ou_nicho', 'subnicho']],
    ['avatar', 'Avatar: quem compra', 'Idade, momento de vida, o que já tentou, nível de consciência', ['avatar', 'publico', 'publico_alvo', 'persona']],
    ['promessa', 'Promessa principal', 'Ex.: perder a barriga em 30 dias sem academia', ['promessa', 'promessa_principal']],
    ['mecanismo', 'Mecanismo único', 'O porquê de funcionar: o problema real e a solução', ['mecanismo', 'mecanismo_unico', 'como_funciona']],
    ['preco', 'Preço e condições', 'Ex.: R$ 197 ou 12x de R$ 19,70, Pix e boleto', ['preco', 'preco_e_condicoes']],
    ['provas', 'Provas disponíveis', 'Depoimentos autorizados, números, estudos, autoridade', ['provas']],
    ['objecoes', 'Objeções principais', 'Ex.: falta de tempo, já tentei de tudo, é caro', ['objecoes']],
    ['mercado', 'Mercado', 'Brasil, EUA, LATAM…', ['mercado', 'pais']],
    ['tom', 'Tom de voz', 'Ex.: próximo, direto, sem jargão', ['tom', 'tom_de_voz']],
    ['plataformas', 'Canais e plataformas', 'Ex.: Meta Ads, Instagram, TikTok, WhatsApp', ['plataformas', 'plataforma', 'canais']],
  ];
  const perfil = () => { const pa = projetoAtivo(); return pa ? (pa.dados || {}) : store.get('ta-perfil', {}); };
  function perfilValor(nome) {
    const pf = perfil();
    if (nome === 'sua_oferta' || nome === 'contexto_da_oferta') {
      const partes = [['Produto', pf.produto], ['Nicho', pf.nicho], ['Público', pf.avatar], ['Promessa', pf.promessa], ['Mecanismo', pf.mecanismo], ['Preço', pf.preco]]
        .filter(([, v]) => v && v.trim()).map(([k, v]) => `${k}: ${v.trim()}`);
      return partes.join('\n');
    }
    const campo = PERFIL.find(([, , , al]) => al.includes(nome));
    return campo ? (pf[campo[0]] || '') : '';
  }
  function perfilMd() {
    const pf = perfil();
    return '# Perfil da oferta\n\n' + PERFIL.map(([k, l]) => `- **${l}:** ${(pf[k] || '').trim() || '—'}`).join('\n')
      + '\n\nGerado na Central de IA Trip Angle. Coloque em `.claude/oferta.md` no projeto e peça ao Claude para ler antes de cada tarefa.\n';
  }
  function paginaPerfil() {
    const pf = perfil();
    const n = PERFIL.filter(([k]) => (pf[k] || '').trim()).length;
    return `<section class="bloco"><div class="wrap" style="max-width:860px">
      <span class="colchete">${projetoAtivo() ? 'Projeto ativo' : 'Meu perfil'}</span>
      <h1 class="titulo" style="font-size:clamp(36px,5vw,64px);margin:10px 0 12px">${projetoAtivo() ? `${esc(projetoAtivo().nome)}` : 'Sua oferta <em>uma vez só</em>'}</h1>
      <p class="muted" style="margin:0 0 22px">Preencha os dados da oferta que você está trabalhando. Todo prompt da biblioteca que pedir esses campos já vem preenchido. Fica salvo só neste navegador; nada é enviado.</p>
      <form class="form" id="formPerfil">
        ${PERFIL.map(([k, l, ph]) => {
          const longo = ['avatar', 'mecanismo', 'provas', 'objecoes'].includes(k);
          return `<label>${esc(l)}${longo ? `<textarea name="${k}" rows="3" style="min-height:84px;font-family:var(--f-texto)" placeholder="${esc(ph)}">${esc(pf[k] || '')}</textarea>`
            : `<input name="${k}" value="${esc(pf[k] || '')}" placeholder="${esc(ph)}" autocomplete="off">`}</label>`;
        }).join('')}
        <div class="acoes-form">
          <button class="btn vermelho" type="button" id="baixarPerfil">${I.baixar} Baixar oferta.md</button>
          <button class="btn" type="button" id="copiarPerfil">${I.copiar} Copiar como texto</button>
          <button class="btn fantasma" type="button" id="limparPerfil">Limpar perfil</button>
          <span class="muted" id="perfilStatus">${n} de ${PERFIL.length} campos preenchidos</span>
        </div>
      </form>
      <div class="painel" style="margin-top:24px"><header><span class="colchete">Usar no Claude Code</span></header><div class="corpo">
        <p class="nota" style="margin-top:0">Baixe o <b>oferta.md</b>, coloque em <b class="mono">.claude/oferta.md</b> no projeto e acrescente no <b class="mono">CLAUDE.md</b>: “Antes de qualquer tarefa de marketing, leia .claude/oferta.md”. Os prompts instalados como comandos e as skills passam a usar esse contexto.</p>
      </div></div>
    </div></section>`;
  }
  function ligarPerfil() {
    const f = $('#formPerfil');
    if (!f) return;
    f.addEventListener('input', () => {
      const v = {};
      PERFIL.forEach(([k]) => { v[k] = f[k].value; });
      const pa = projetoAtivo();
      if (pa) atualizarProjeto(pa.id, (pr) => { pr.dados = v; }); else store.set('ta-perfil', v);
      $('#perfilStatus').textContent = `${PERFIL.filter(([k]) => (v[k] || '').trim()).length} de ${PERFIL.length} campos preenchidos · salvo`;
    });
    $('#baixarPerfil').addEventListener('click', () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([perfilMd()], { type: 'text/markdown' }));
      a.download = 'oferta.md'; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    });
    $('#copiarPerfil').addEventListener('click', (e) => copiar(perfilMd(), e.currentTarget));
    $('#limparPerfil').addEventListener('click', () => { if (confirm('Apagar estes dados salvos neste navegador?')) { const pa = projetoAtivo(); if (pa) atualizarProjeto(pa.id, (pr) => { pr.dados = {}; }); else store.set('ta-perfil', {}); rota(); } });
  }

  // ---------------------------------------------------------------- trilha DR
  const TRILHA = [
    ['Pesquisa e espionagem', ['pesquisa'], 'Minere ofertas, mapeie funis e anúncios dos concorrentes e colete a linguagem do público.'],
    ['Avatar e oferta', ['estrategia'], 'Defina quem compra, a promessa, o mecanismo e a oferta.'],
    ['Copy', ['copy'], 'Leads, VSL, página de vendas e revisão.'],
    ['Criativos', ['criativos'], 'Hooks, ângulos, roteiros, storyboards e prompts de imagem e vídeo.'],
    ['Formatos e conteúdo', ['conteudo', 'seo'], 'Formatos virais, calendário, orgânico e busca.'],
    ['Funil e páginas', ['funil', 'cro', 'design', 'dev'], 'Quiz, páginas, checkout e conversão.'],
    ['Tráfego e tracking', ['trafego', 'analytics'], 'Campanhas, métricas, atribuição e escala.'],
    ['Pós-venda', ['vendas', 'email-whatsapp'], 'Recuperação, upsell, retenção e relacionamento.'],
    ['Produto', ['produto', 'documentos'], 'Entregáveis, bônus e materiais.'],
  ];
  const ORDEM_TIPO = ['prompts', 'frameworks', 'skills', 'agents', 'commands', 'mcps', 'templates', 'sites'];
  function paginaTrilha() {
    return `<section class="hero" style="padding-bottom:10px">${TRI}<div class="wrap">
        <span class="colchete">Trilha DR</span>
        <h1 class="titulo" style="font-size:clamp(40px,6vw,76px)">Da pesquisa<br>à <em>escala</em></h1>
        <p class="lead">A ordem do trabalho de resposta direta, com os prompts, frameworks, skills e agentes de cada etapa.</p>
      </div></section>
      <div class="wrap trilha-dr" style="position:relative;z-index:1;padding-bottom:60px">
      ${TRILHA.map(([titulo, cats, desc], n) => {
        const itens = S.items.filter((i) => cats.includes(i.category) && !i.partOf && i.type !== 'repos');
        const porTipo = {};
        itens.forEach((i) => { porTipo[i.type] = (porTipo[i.type] || 0) + 1; });
        const top = itens.slice().sort((a, b) => ((b.level === 'mestre') - (a.level === 'mestre')) || (ORDEM_TIPO.indexOf(a.type) - ORDEM_TIPO.indexOf(b.type)) || (b.featured - a.featured) || a.title.localeCompare(b.title, 'pt')).slice(0, 8);
        return `<article class="etapa">
          <div class="num">${String(n + 1).padStart(2, '0')}</div>
          <div class="conteudo-etapa">
            <h2 class="h3" style="font-size:28px">${esc(titulo)}</h2>
            <p class="muted" style="margin:4px 0 10px">${esc(desc)}</p>
            <div class="tags" style="margin-bottom:12px">${ORDEM_TIPO.filter((t) => porTipo[t]).map((t) => `<a class="tag-x" href="#/explorar?cat=${cats[0]}&tipo=${t}">${porTipo[t]} ${esc(tipo(t).label.toLowerCase())}</a>`).join('')}</div>
            ${top.length ? `<div class="filhos">${top.map((f) => `<a href="${urlItem(f)}">${f.level === 'mestre' ? selo('Mestre', 'cheio') : selo(tipo(f.type).singular, 'cinza')}<span>${esc(f.title)}</span></a>`).join('')}</div>` : '<p class="muted">Nada nesta etapa ainda.</p>'}
            ${itens.length > top.length ? `<p class="nota"><a href="#/explorar?cat=${cats[0]}" style="color:var(--neon)">Ver os ${itens.length} itens da etapa →</a></p>` : ''}
          </div>
        </article>`;
      }).join('')}
      </div>`;
  }

  // ---------------------------------------------------------------- kits curados
  function colecaoCard(col) {
    const itens = col.items.map((id) => S.byId.get(id)).filter(Boolean);
    return `<article class="kit">
      <div class="topo-card" style="display:flex;gap:8px;align-items:center">${selo('Kit curado', 'cheio brilho')}<span class="mono muted" style="font-size:12px">${itens.length} itens</span></div>
      <h3 class="h3">${esc(col.title)}</h3>
      <p>${esc(col.description || '')}</p>
      <div class="filhos" style="grid-template-columns:1fr">${itens.slice(0, 7).map((f) => `<a href="${urlItem(f)}">${selo(tipo(f.type).singular, 'cinza')}<span>${esc(f.title)}</span></a>`).join('')}</div>
      ${itens.length > 7 ? `<p class="nota" style="margin:0">+ ${itens.length - 7} itens</p>` : ''}
      <button class="btn vermelho" data-kit="${esc(col.id)}">${I.mais} Adicionar kit à stack</button>
    </article>`;
  }

  // ---------------------------------------------------------------- favoritos
  const favs = () => store.get('ta-favs', []);
  function alternarFav(id) {
    let f = favs();
    const tinha = f.includes(id);
    f = tinha ? f.filter((x) => x !== id) : f.concat(id);
    store.set('ta-favs', f);
    atualizarFavs();
    toast(tinha ? 'Removido dos favoritos' : 'Salvo nos favoritos');
  }
  function marcarFav(el, lista) {
    const on = (lista || favs()).includes(el.dataset.fav);
    el.classList.toggle('fav-on', on);
    el.innerHTML = on ? I.estrelaCheia : I.estrela;
    el.title = on ? 'Nos seus favoritos (clique para tirar)' : 'Salvar nos favoritos';
    el.setAttribute('aria-label', el.title);
  }
  function atualizarFavs() {
    const lista = favs();
    const n = lista.filter((id) => S.byId.has(id)).length;
    const b = $('#favBadge');
    if (b) { b.dataset.n = n; b.textContent = n || ''; }
    $$('[data-fav]').forEach((el) => marcarFav(el, lista));
  }
  function paginaFavoritos() {
    const lista = favs().map((id) => S.byId.get(id)).filter(Boolean);
    const instalaveis = lista.filter(instalavel);
    return `<section class="bloco"><div class="wrap">
      <div class="cab"><div><span class="colchete">Meus favoritos</span><h1 class="titulo" style="font-size:clamp(36px,5vw,64px);margin:10px 0 8px">O seu <em>arsenal</em></h1>
        <p>Salvos só neste navegador. Clique na estrela de qualquer item para guardar aqui.</p></div>
        ${instalaveis.length ? `<button class="btn vermelho" data-favs-stack>${I.mais} Pôr os ${instalaveis.length} na stack</button>` : ''}</div>
      ${lista.length ? `<div class="grid">${lista.map(card).join('')}</div>` : '<div class="vazio"><p class="h3">Nenhum favorito ainda</p><p>Explore os <a href="#/prompts" style="color:var(--neon)">prompts</a> e as <a href="#/jornadas" style="color:var(--neon)">jornadas</a> e salve o que for usar.</p></div>'}
    </div></section>`;
  }

  // ---------------------------------------------------------------- repositórios: ficha técnica
  function fichaTecnica(it) {
    const d = it.detalhes || {};
    const fontes = (it.fontes || []).map(urlSegura).filter(Boolean);
    return `<div class="painel" style="margin-top:18px"><header><span class="colchete">Ficha técnica</span>${it.subcategoria ? `<span class="direita"><span class="tag-x">${esc(it.subcategoria)}</span></span>` : ''}</header>
      <div class="corpo"><dl class="meta ficha">${Object.entries(d).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
      ${fontes.length ? `<p class="nota">Fontes conferidas: ${fontes.map((u) => `<a href="${esc(u)}" target="_blank" rel="noopener" style="color:var(--neon)">${esc(u.replace(/^https?:\/\//, '').slice(0, 54))}</a>`).join(' · ')}</p>` : ''}
      <p class="nota">Estrelas, datas e licenças mudam. Confira o README e o LICENSE antes de usar em projeto comercial.</p></div></div>`;
  }
  const chipsRepo = (it) => {
    const d = it.detalhes || {};
    const mac = d['Roda no Mac'];
    const com = d['Uso comercial'];
    const cor = (v) => (/^sim/i.test(v || '') ? 'ok' : /^n[ãa]o/i.test(v || '') ? 'nao' : 'talvez');
    return `${it.subcategoria ? `<span class="tag-x">${esc(it.subcategoria)}</span>` : ''}${mac ? `<span class="tag-x chip-${cor(mac)}">Mac: ${esc(mac)}</span>` : ''}${com ? `<span class="tag-x chip-${cor(com)}">Comercial: ${esc(com)}</span>` : ''}`;
  };

  // ---------------------------------------------------------------- CTAs
  function ctaCfg() { return hub().cta || {}; }
  function ctaBloco(titulo) {
    const c = ctaCfg();
    const yt = c.youtube && urlSegura(c.youtube.url) ? c.youtube : null;
    const site = c.site && urlSegura(c.site.url) ? c.site : null;
    const prods = (c.produtos || []).filter((p) => urlSegura(p.url));
    if (!yt && !site && !prods.length) return '';
    return `<section class="bloco cta-bloco"><div class="wrap">
      <div class="cta">
        <div><span class="colchete">Vá além</span><h2 class="h2">${titulo || 'Aprenda com quem <em>testa na prática</em>'}</h2>
          <p>${esc((yt && yt.texto) || 'Conteúdo novo toda semana sobre IA aplicada ao digital.')}</p></div>
        <div class="cta-acoes">
          ${yt ? `<a class="btn vermelho" href="${esc(yt.url)}" target="_blank" rel="noopener">${I.play} ${esc(yt.titulo || 'YouTube')}</a>` : ''}
          ${site ? `<a class="btn" href="${esc(site.url)}" target="_blank" rel="noopener">${esc(site.titulo || 'Site')} ${I.ext}</a>` : ''}
        </div>
      </div>
      ${prods.length ? `<div class="grid kits" style="margin-top:16px">${prods.map((p) => `<a class="kit produto" href="${esc(p.url)}" target="_blank" rel="noopener">
          ${p.selo ? `<div>${selo(p.selo, 'cheio brilho')}</div>` : ''}<h3 class="h3">${esc(p.titulo)}</h3><p>${esc(p.descricao || '')}</p>
          <span class="btn vermelho peq" style="align-self:flex-start">Conhecer ${I.ext}</span></a>`).join('')}</div>` : ''}
    </div></section>`;
  }
  function ctaLinha() {
    const c = ctaCfg();
    const yt = c.youtube && urlSegura(c.youtube.url) ? c.youtube : null;
    const p = (c.produtos || []).find((x) => urlSegura(x.url));
    if (!yt && !p) return '';
    return `<p class="nota cta-linha"><span style="color:var(--neon)">▲</span> Gostou? ${yt ? `<a href="${esc(yt.url)}" target="_blank" rel="noopener">${esc(yt.titulo || 'YouTube da Trip Angle')}</a>` : ''}${yt && p ? ' · ' : ''}${p ? `<a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.titulo)}</a>` : ''}</p>`;
  }

  // ---------------------------------------------------------------- jornadas
  const jornadas = () => S.cat.journeys || [];
  // só conta passos que ainda existem (se a jornada encolher, o progresso não passa de 100%)
  const progresso = (id, n = Infinity) => store.get('ta-jornada-' + id, []).filter((i) => Number.isInteger(i) && i >= 0 && i < n);
  function jornadaCard(j) {
    const n = (j.passos || []).length;
    const feitos = progresso(j.id, n).length;
    return `<a class="kit jornada-card" href="#/jornada/${esc(j.id)}">
      <div style="display:flex;gap:8px;align-items:center">${selo(`${n} passos`, feitos ? 'cheio' : '')}${feitos ? `<span class="mono muted" style="font-size:12px">${feitos}/${n} feitos</span>` : ''}</div>
      <span class="ic-grande" aria-hidden="true">${esc(j.icone || '▲')}</span>
      <h3 class="h3">${esc(j.titulo)}</h3>
      <p style="color:var(--gelo);font-weight:600">${esc(j.subtitulo || '')}</p>
      <p>${esc(j.para || '')}</p>
    </a>`;
  }
  function paginaJornadas() {
    return `<section class="hero" style="padding-bottom:10px">${TRI}<div class="wrap">
        <span class="colchete">Comece aqui</span>
        <h1 class="titulo" style="font-size:clamp(40px,6vw,76px)">Qual é o seu<br><em>objetivo</em>?</h1>
        <p class="lead">Escolha a jornada e siga os passos na ordem. Cada passo diz qual prompt usar, o que dá apoio (frameworks, skills, MCPs e repositórios), o que você entrega e o que levar para o passo seguinte.</p>
      </div></section>
      <div class="wrap" style="position:relative;z-index:1;padding-bottom:30px">
        <div class="grid kits">${jornadas().map(jornadaCard).join('')}</div>
        <p class="nota" style="margin-top:18px">Prefere ver por etapa do trabalho? Abra a <a href="#/trilha" style="color:var(--neon)">Trilha DR</a>. Quer criar o seu próprio prompt? Use o <a href="#/montador" style="color:var(--neon)">montador</a>.</p>
      </div>${ctaBloco()}`;
  }
  function paginaJornada(id) {
    const j = jornadas().find((x) => x.id === id);
    if (!j) return '<div class="wrap" style="padding:60px 0"><div class="vazio"><p class="h3">Jornada não encontrada</p><p><a href="#/jornadas" style="color:var(--neon)">Ver todas</a></p></div></div>';
    const n = j.passos.length;
    const feitos = progresso(j.id, n);
    const pct = Math.round((feitos.length / Math.max(n, 1)) * 100);
    const mini = (it) => `<a class="principal" href="${urlItem(it)}">${it.level === 'mestre' ? selo('Prompt mestre', 'cheio') : selo(tipo(it.type).singular, 'cinza')}<span><b>${esc(it.title)}</b><small>${esc(it.description || '')}</small></span><span class="abrir">Abrir →</span></a>`;
    return `<section class="hero" style="padding-bottom:16px">${TRI}<div class="wrap">
        <nav class="trilha" aria-label="Trilha"><a href="#/jornadas">Jornadas</a><i>/</i><span>${esc(j.titulo)}</span></nav>
        <span class="colchete">Jornada · ${n} passos</span>
        <h1 class="titulo" style="font-size:clamp(38px,6vw,72px);margin:12px 0 12px">${esc(j.titulo)}</h1>
        <div class="jornada-info"><div><b>Para quem</b><p>${esc(j.para || '')}</p></div><div><b>Resultado</b><p>${esc(j.resultado || '')}</p></div></div>
        <div class="barra-progresso" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><span style="width:${pct}%"></span></div>
        <p class="nota">${feitos.length} de ${n} passos concluídos · salvo neste navegador</p>
        <div class="acoes-prompt"><button class="btn vermelho" data-jornada-stack="${esc(j.id)}">${I.mais} Pôr a jornada inteira na stack</button>
          ${feitos.length ? `<button class="btn fantasma" data-jornada-reset="${esc(j.id)}">Recomeçar</button>` : ''}</div>
      </div></section>
      <div class="wrap jornada" style="position:relative;z-index:1">
      ${j.passos.map((ps, i) => {
        const it = ps.principal ? S.byId.get(ps.principal) : null;
        const apoio = (ps.apoio || []).map((x) => S.byId.get(x)).filter(Boolean);
        const ok = feitos.includes(i);
        return `<article class="passo ${ok ? 'feito' : ''}">
          <div class="num">${String(i + 1).padStart(2, '0')}</div>
          <div class="conteudo-passo">
            <div class="passo-topo"><h2 class="h3">${esc(ps.titulo)}</h2>
              <label class="check"><input type="checkbox" data-passo="${i}" data-jornada="${esc(j.id)}" ${ok ? 'checked' : ''}> Concluído</label></div>
            <p class="muted" style="margin:4px 0 12px">${esc(ps.objetivo || '')}</p>
            ${it ? mini(it) : '<p class="nota">Item em preparação.</p>'}
            ${apoio.length ? `<div class="apoio"><span class="rotulo">Apoio</span>${apoio.map((a) => `<a class="tag-x" href="${urlItem(a)}">${esc(tipo(a.type).singular)} · ${esc(a.title)}</a>`).join('')}</div>` : ''}
            <dl class="meta" style="margin-top:12px"><dt>Entrega</dt><dd>${esc(ps.entrega || '')}</dd><dt>Leve adiante</dt><dd>${esc(ps.leve || '')}</dd></dl>
          </div>
        </article>`;
      }).join('')}
      </div>${ctaBloco('Quer acelerar essa jornada?')}`;
  }

  // ---------------------------------------------------------------- montador de prompt mestre
  const MONTADOR_PADRAO = {
    titulo: '', resultado: '', papel: '', nivel: 'mestre', etapaTrilha: '', tempo: '15-30 min', criterios: '',
    insumos: [{ nome: 'produto', rotulo: 'Produto ou oferta', tipo: 'obrigatorio', padrao: '' }, { nome: 'publico', rotulo: 'Público-alvo', tipo: 'obrigatorio', padrao: '' }, { nome: 'destino', rotulo: 'Onde entregar', tipo: 'padrao', padrao: 'aqui no chat' }],
    etapas: [{ nome: '', objetivo: '', passos: '', saida: '' }],
    entregavel: '', naoEntregar: '', checklist: '', limites: '',
  };
  const montador = () => Object.assign({}, MONTADOR_PADRAO, store.get('ta-montador', {}));
  const snake = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 40);
  const linhas = (s) => String(s || '').split('\n').map((x) => x.trim()).filter(Boolean);
  function gerarPrompt(d) {
    const ins = d.insumos.filter((x) => x.nome || x.rotulo).map((x) => Object.assign({}, x, { nome: snake(x.nome || x.rotulo) }));
    const rot = (x) => (x.tipo === 'obrigatorio' ? '[obrigatório] ' : x.tipo === 'padrao' && x.padrao ? `[padrão = ${x.padrao}] ` : '[opcional] ') + (x.rotulo || x.nome);
    const etapas = d.etapas.filter((e) => e.nome || e.objetivo || e.passos);
    const titulo = d.titulo || 'Meu prompt';
    const fm = ['---', `title: ${titulo}`, `description: ${(d.resultado || '').replace(/\n/g, ' ')}`, `level: ${d.nivel}`, `stage: ${d.etapaTrilha || 'geral'}`,
      `etapas: ${etapas.length}`, `tempo: ${d.tempo}`, 'variables:', ...ins.map((x) => `  ${x.nome}: "${rot(x).replace(/"/g, "'")}"`),
      'tools: [claude, chatgpt, gemini]', `output: ${(d.entregavel || '').split('\n')[0]}`, 'tags: []', 'author: Trip Angle', '---', ''];
    const crit = linhas(d.criterios);
    const corpo = [
      `# ${titulo} · ${d.nivel === 'mestre' ? 'Prompt mestre' : 'Módulo'}`, '',
      '## 1. Papel e missão', `Você é ${d.papel || '[papel sênior]'}. Sua missão é entregar, nesta execução, ${d.resultado || '[resultado]'}.`, '',
      ...(crit.length ? ['O que separa a entrega profissional da amadora nesta missão:', ...crit.map((c) => `- ${c}`), ''] : []),
      '## 2. Modo de execução',
      '- Execução única: ler → pesquisar → construir → revisar → entregar. Dúvidas só na pré-checagem (seção 4), num bloco único. Depois de começar, nenhuma pergunta: lacuna vira premissa marcada [PREMISSA].',
      '- Sem planejamento extra, sem rascunhos intermediários e sem notas de processo. A entrega começa pelo contrato.',
      `- Entregar: ${d.entregavel ? d.entregavel.split('\n')[0] : '[o artefato exato]'}.${d.naoEntregar ? ` Não entregar: ${d.naoEntregar}.` : ''}`,
      '- Economia: não repita nem resuma os insumos; tabelas em vez de prosa; alternativas só onde decidem resultado.',
      '- Se a resposta acabar, pare no fim de uma etapa, escreva ESTADO ATUAL / PRÓXIMA AÇÃO e retome quando o usuário escrever CONTINUAR.',
      '- Evidência rotulada: FATO (com fonte), ALEGAÇÃO, HIPÓTESE, NÃO MAPEADO. Nunca invente URL, número ou depoimento.', '',
      '## 3. Insumos', ...ins.map((x) => `- ${x.rotulo || x.nome}: {{${x.nome}}}${x.tipo === 'padrao' && x.padrao ? ` (padrão: ${x.padrao})` : ''}`),
      'Campo vazio ou ainda entre chaves duplas usa o padrão; opcional vazio fica de fora.', '',
      '## 4. Contrato de entrega e pré-checagem',
      '### Etapa 0 · Inventário', '1. Liste o que recebeu ("RECEBIDO X/N"): anexos, links, transcrições.', '2. Se faltar insumo obrigatório, peça TODOS os que faltam numa única pergunta e pare.', '3. Abra a resposta com a tabela:', '',
      '| Critério | Meta | Como vou medir |', '|---|---|---|', ...(crit.length ? crit.map((c) => `| ${c} | | |`) : ['| | | |']), '',
      '## 5. Etapas',
      ...etapas.flatMap((e, i) => [`### Etapa ${i + 1} · ${e.nome || 'Etapa'}`, `**Objetivo:** ${e.objetivo || ''}`, ...linhas(e.passos).map((p, k) => `${k + 1}. ${p.replace(/^\d+[.)]\s*/, '')}`),
        `**Saída:** ${e.saida || ''}`, '**Checkpoint:** confira a saída contra o critério desta etapa antes de seguir; não pergunte, corrija.', '']),
      '## 6. Entregável final', ...linhas(d.entregavel).map((l) => `- ${l}`),
      '- Resumo de até 5 linhas com o status do contrato.', '- Handoff: os dados mínimos para a próxima missão e a próxima ação única.', '',
      '## 7. Autoverificação final', ...(linhas(d.checklist).length ? linhas(d.checklist) : ['Todos os insumos obrigatórios foram usados', 'Cada etapa entregou a saída no formato pedido']).map((c) => `- [ ] ${c}`),
      '- [ ] Varredura: nenhum resíduo de processo ("status", "versão", "placeholder", "a confirmar").',
      'Status por requisito: CONCLUÍDO, PARCIAL (com o número real) ou BLOQUEADO (com o que destrava). Corrija o que falhar antes de entregar.', '',
      '## 8. Limites e riscos', ...(linhas(d.limites).length ? linhas(d.limites).map((l) => `- ${l}`) : []),
      '- Não invente depoimento, prova, número ou resultado: o que precisa de prova fica [PROVA A INSERIR].',
      '- Sem avisos legais dentro das peças; riscos numa seção separada de até 5 linhas.',
    ];
    return fm.join('\n') + corpo.join('\n') + '\n';
  }
  function linhaInsumo(x, i) {
    return `<div class="linha-montador" data-insumo="${i}">
      <input data-campo="rotulo" value="${esc(x.rotulo)}" placeholder="Rótulo (ex.: Produto ou oferta)" aria-label="Rótulo do insumo">
      <select data-campo="tipo" aria-label="Tipo"><option value="obrigatorio" ${x.tipo === 'obrigatorio' ? 'selected' : ''}>Obrigatório</option><option value="opcional" ${x.tipo === 'opcional' ? 'selected' : ''}>Opcional</option><option value="padrao" ${x.tipo === 'padrao' ? 'selected' : ''}>Com padrão</option></select>
      <input data-campo="padrao" value="${esc(x.padrao)}" placeholder="Valor padrão" aria-label="Valor padrão" ${x.tipo === 'padrao' ? '' : 'hidden'}>
      <button type="button" class="btn fantasma peq icone" data-remover-insumo="${i}" aria-label="Remover insumo">${I.lixo}</button></div>`;
  }
  function blocoEtapa(e, i) {
    return `<div class="painel etapa-montador" data-etapa="${i}"><header><span class="colchete">Etapa ${i + 1}</span><span class="direita"><button type="button" class="btn fantasma peq" data-remover-etapa="${i}">Remover</button></span></header>
      <div class="corpo form"><div class="linha"><label>Nome<input data-campo="nome" value="${esc(e.nome)}" placeholder="Ex.: Diagnóstico"></label><label>Objetivo<input data-campo="objetivo" value="${esc(e.objetivo)}" placeholder="Uma linha"></label></div>
      <label>Passos (um por linha)<textarea data-campo="passos" style="min-height:96px;font-family:var(--f-texto)">${esc(e.passos)}</textarea></label>
      <label>Saída (formato exato)<input data-campo="saida" value="${esc(e.saida)}" placeholder="Ex.: tabela Dor | Frase real | Fonte"></label></div></div>`;
  }
  function paginaMontador() {
    const d = montador();
    const regras = [
      ['Execução única', 'Peça todos os insumos de uma vez e execute tudo numa resposta: ler, pesquisar, construir, revisar, entregar.'],
      ['Meta é meta', 'Números claros (quantidade, corte, duração). O modelo não pode reduzir nem trocar o recorte para bater a meta.'],
      ['Entregar X, não Y', 'Diga o artefato exato e o que é proibido entregar no lugar (ex.: o prompt, não a imagem).'],
      ['Etapas com checkpoint', 'Cada etapa tem objetivo, passos, saída em formato fechado e uma autoavaliação, nunca uma pergunta.'],
      ['Evidência rotulada', 'FATO, ALEGAÇÃO, HIPÓTESE. Nada de link, número ou depoimento inventado.'],
      ['Contrato e status', 'Abra com Critério | Meta | Como vou medir e feche com CONCLUÍDO, PARCIAL ou BLOQUEADO.'],
      ['Economia de tokens', 'Sem introdução, sem repetir insumos, tabelas em vez de prosa, alternativas só onde decidem.'],
      ['Handoff', 'Termine com o que a próxima etapa precisa, para não refazer pesquisa.'],
    ];
    return `<div class="wrap montador">
      <div>
        <span class="colchete">Montador de prompt</span>
        <h1 class="titulo" style="font-size:clamp(34px,5vw,60px);margin:10px 0 12px">Crie o seu <em>prompt mestre</em></h1>
        <p class="muted" style="margin:0 0 20px">Preencha os campos e o prompt sai no padrão da Central, com as 8 seções. O rascunho fica salvo neste navegador.</p>
        <form class="form" id="formMontador">
          <div class="linha"><label>Nome do prompt<input name="titulo" value="${esc(d.titulo)}" placeholder="Ex.: Roteiro de anúncio para nutra"></label>
            <label>Nível<select name="nivel"><option value="mestre" ${d.nivel === 'mestre' ? 'selected' : ''}>Prompt mestre (missão inteira)</option><option value="modulo" ${d.nivel === 'modulo' ? 'selected' : ''}>Módulo (uma parte)</option></select></label></div>
          <label>Resultado que ele entrega<textarea name="resultado" style="min-height:70px;font-family:var(--f-texto)" placeholder="Ex.: 10 roteiros de anúncio prontos para gravar, com hook, corpo e CTA, testáveis por ângulo">${esc(d.resultado)}</textarea></label>
          <div class="linha"><label>Papel do modelo<input name="papel" value="${esc(d.papel)}" placeholder="Ex.: estrategista sênior de criativos de direct response"></label>
            <label>Etapa da trilha<input name="etapaTrilha" value="${esc(d.etapaTrilha)}" placeholder="Ex.: criativos"></label>
            <label>Tempo típico<input name="tempo" value="${esc(d.tempo)}"></label></div>
          <label>O que separa o profissional do amador (um por linha)<textarea name="criterios" style="min-height:84px;font-family:var(--f-texto)" placeholder="Ex.: 30 hooks pontuados, só os 18+ entram">${esc(d.criterios)}</textarea></label>
          <div class="painel"><header><span class="colchete">Insumos</span><span class="direita"><button type="button" class="btn peq" id="addInsumo">+ Insumo</button></span></header>
            <div class="corpo" id="insumos">${d.insumos.map(linhaInsumo).join('')}</div></div>
          <div id="etapas">${d.etapas.map(blocoEtapa).join('')}</div>
          <button type="button" class="btn" id="addEtapa">+ Etapa</button>
          <label>Entregável final (um item por linha)<textarea name="entregavel" style="min-height:84px;font-family:var(--f-texto)">${esc(d.entregavel)}</textarea></label>
          <div class="linha"><label>Não entregar no lugar<input name="naoEntregar" value="${esc(d.naoEntregar)}" placeholder="Ex.: esqueleto vazio, resumo, exemplos genéricos"></label></div>
          <label>Checklist de qualidade (um por linha)<textarea name="checklist" style="min-height:84px;font-family:var(--f-texto)">${esc(d.checklist)}</textarea></label>
          <label>Limites e riscos (um por linha)<textarea name="limites" style="min-height:70px;font-family:var(--f-texto)">${esc(d.limites)}</textarea></label>
        </form>
      </div>
      <aside class="lado">
        <div class="painel"><header><span class="ponto"></span><span class="colchete">Seu prompt</span></header><div class="corpo">
          <div class="acoes-prompt" style="margin-top:0"><button class="btn vermelho" id="copiarMontado">${I.copiar} Copiar</button><button class="btn" id="baixarMontado">${I.baixar} Baixar .md</button><button class="btn fantasma" id="limparMontador">Limpar</button></div>
          <div class="previa-prompt"><pre class="cru" id="previaMontador" style="max-height:52vh"></pre></div>
          <p class="nota">Quer publicar na Central? Leve o .md para o painel admin, em <b>Criar prompt</b>.</p></div></div>
        <div class="painel"><header><span class="colchete">Como formular prompts</span></header><div class="corpo">
          <dl class="meta">${regras.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>
          <p class="nota">O padrão completo está em <a href="#/como-usar" style="color:var(--neon)">Como usar</a>. Veja um exemplo pronto: <a href="#/item/prompts/copy/vsl-do-zero" style="color:var(--neon)">VSL do zero</a>.</p></div></div>
      </aside>
    </div>`;
  }
  function ligarMontador() {
    const f = $('#formMontador');
    if (!f) return;
    const ler = () => {
      const d = montador();
      ['titulo', 'resultado', 'papel', 'nivel', 'etapaTrilha', 'tempo', 'criterios', 'entregavel', 'naoEntregar', 'checklist', 'limites'].forEach((k) => { d[k] = f[k].value; });
      d.insumos = $$('[data-insumo]').map((r) => ({ rotulo: r.querySelector('[data-campo=rotulo]').value, nome: r.querySelector('[data-campo=rotulo]').value, tipo: r.querySelector('[data-campo=tipo]').value, padrao: r.querySelector('[data-campo=padrao]').value }));
      d.etapas = $$('[data-etapa]').map((r) => ({ nome: r.querySelector('[data-campo=nome]').value, objetivo: r.querySelector('[data-campo=objetivo]').value, passos: r.querySelector('[data-campo=passos]').value, saida: r.querySelector('[data-campo=saida]').value }));
      return d;
    };
    const atualizar = () => { const d = ler(); store.set('ta-montador', d); $('#previaMontador').textContent = gerarPrompt(d); };
    const redesenhar = (d) => { store.set('ta-montador', d); const y = window.scrollY; rota(); window.scrollTo(0, y); };
    f.addEventListener('input', (e) => {
      if (e.target.matches('[data-campo=tipo]')) { const pd = e.target.parentElement.querySelector('[data-campo=padrao]'); pd.hidden = e.target.value !== 'padrao'; }
      atualizar();
    });
    f.addEventListener('change', atualizar);
    $('#addInsumo').addEventListener('click', () => { const d = ler(); d.insumos.push({ nome: '', rotulo: '', tipo: 'opcional', padrao: '' }); redesenhar(d); });
    $('#addEtapa').addEventListener('click', () => { const d = ler(); d.etapas.push({ nome: '', objetivo: '', passos: '', saida: '' }); redesenhar(d); });
    f.addEventListener('click', (e) => {
      const ri = e.target.closest('[data-remover-insumo]');
      const re = e.target.closest('[data-remover-etapa]');
      if (ri) { const d = ler(); d.insumos.splice(+ri.dataset.removerInsumo, 1); redesenhar(d); }
      if (re) { const d = ler(); d.etapas.splice(+re.dataset.removerEtapa, 1); if (!d.etapas.length) d.etapas.push({ nome: '', objetivo: '', passos: '', saida: '' }); redesenhar(d); }
    });
    $('#copiarMontado').addEventListener('click', (e) => copiar(gerarPrompt(ler()), e.currentTarget));
    $('#baixarMontado').addEventListener('click', () => {
      const d = ler();
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([gerarPrompt(d)], { type: 'text/markdown' }));
      a.download = (snake(d.titulo).replace(/_/g, '-') || 'meu-prompt') + '.md';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    });
    $('#limparMontador').addEventListener('click', () => { if (confirm('Apagar o rascunho do montador?')) { store.set('ta-montador', {}); rota(); } });
    atualizar();
  }

  // ---------------------------------------------------------------- páginas
  // ---------------------------------------------------------------- planos (grátis × acesso completo) e sessão
  // Sem login configurado (hub.auth vazio) tudo fica aberto, como sempre. Para visualizar os planos
  // antes de ligar o login, abra o site com ?simular=visitante | gratis | completo.
  const authCfg = () => hub().auth || {};
  // pré-visualização dos planos só enquanto o login real não está ligado
  const simulado = () => { if (authCfg().provider && authCfg().bloqueio) return ''; try { const v = new URLSearchParams(location.search).get('simular') || ''; return ['visitante', 'gratis', 'completo'].includes(v) ? v : ''; } catch (e) { return ''; } };
  const planosAtivos = () => !!((authCfg().provider && authCfg().bloqueio) || simulado());
  function sessao() {
    const sim = simulado();
    if (sim) return { logado: sim !== 'visitante', plano: sim, email: sim === 'visitante' ? '' : 'aluno@exemplo.com', simulado: true };
    return S.sessao || { logado: false, plano: 'visitante', email: '' };
  }
  const temCompleto = () => sessao().plano === 'completo';
  const acessoItem = (it) => (it && it.acesso) || 'gratis';
  function bloqueio(it) {
    if (!planosAtivos() || !it) return '';
    const s = sessao();
    if (acessoItem(it) === 'completo' && s.plano !== 'completo') return 'completo';
    if (!s.logado) return 'login';
    return '';
  }
  const planosCfg = () => (S.cat && S.cat.planos) || {};
  const planosAssinatura = () => ((planosCfg().assinatura || {}).planos || []).filter((x) => x && x.preco > 0 && x.meses >= 1);
  const inteiro = (v) => Math.round(v).toLocaleString('pt-BR');
  const brl = (v) => { const c = Math.round(v * 100) / 100; return 'R$ ' + c.toLocaleString('pt-BR', { minimumFractionDigits: Number.isInteger(c) ? 0 : 2, maximumFractionDigits: 2 }); };
  const menorMensal = () => { const ps = planosAssinatura(); return ps.length ? Math.min(...ps.map((x) => x.preco / x.meses)) : 0; };
  function resumoArsenal() {
    const nm = (tp) => S.items.filter((i) => i.type === tp).length;
    return [
      [S.items.filter((i) => i.level === 'mestre').length, 'prompts mestres'], [nm('skills'), 'skills'], [nm('agents'), 'agentes'],
      [nm('mcps'), 'MCPs'], [(S.cat.bundles || []).length + (S.cat.collections || []).length, 'kits e plugins'], [nm('repos'), 'repositórios'],
    ].filter(([x]) => x);
  }
  const chipsArsenal = () => `<div class="arsenal">${resumoArsenal().map(([x, l]) => `<span><b>${Number(x).toLocaleString('pt-BR')}</b> ${esc(l)}</span>`).join('')}</div>`;
  function chipPlano(it) {
    if (!planosAtivos() || temCompleto()) return '';
    return acessoItem(it) === 'completo' ? `<span class="chip-plano bloqueado">${I.cadeado}Bloqueado</span>` : '<span class="chip-plano gratis">Grátis</span>';
  }
  function painelTrava(it, trava) {
    const s = sessao();
    const detalhes = [
      it.etapas ? `${it.etapas} etapas em sequência` : '',
      (it.variables || []).length ? `${it.variables.length} campos para preencher com o seu projeto` : '',
      it.tempo ? `execução de ${esc(it.tempo)}` : '',
      (it.files || []).length ? `${it.files.length} arquivo(s) para instalar no Claude Code` : '',
      it.output ? `Entrega: ${esc(it.output)}` : '',
    ].filter(Boolean);
    const completo = trava === 'completo';
    const mm = menorMensal();
    const texto = completo
      ? `${it.level === 'mestre' ? 'Este prompt mestre' : 'Este componente'} faz parte do acesso completo da Central de IA Trip Angle.${mm ? ` Libere o sistema inteiro a partir de ${brl(mm)}/mês.` : ''}`
      : 'Este item é grátis: crie a sua conta ou entre para abrir o conteúdo, copiar e instalar.';
    return `<div class="painel trava" style="margin-top:18px"><div class="corpo">
      <div class="trava-topo"><span class="trava-ic">${I.cadeado}</span><div><h2 class="h3">${completo ? 'Bloqueado' : 'Entre para acessar'}</h2><p class="muted" style="margin:6px 0 0">${texto}</p></div></div>
      ${detalhes.length ? `<ul class="trava-lista">${detalhes.map((d) => `<li>${d}</li>`).join('')}</ul>` : ''}
      ${completo ? `<p class="trava-destrava">Ao liberar, você destrava o sistema inteiro:</p>${chipsArsenal()}` : ''}
      <div class="acoes-prompt">
        ${completo ? '<a class="btn vermelho grande" href="#/planos">Liberar acesso completo</a>' : `<a class="btn vermelho grande" href="#/entrar?criar=1">Criar conta grátis</a>`}
        ${!s.logado ? '<a class="btn contorno" href="#/entrar">Entrar</a>' : ''}
        ${completo ? '<a class="btn contorno" href="#/planos?ver=alunos">Já sou aluno</a>' : ''}
      </div></div></div>`;
  }
  function atualizarConta() {
    const b = $('#btnConta');
    const np = $('#navPlanos');
    if (np) np.hidden = !planosAtivos() || temCompleto();
    if (!b) return;
    const s = sessao();
    if (!planosAtivos() && !(SB() && s.logado)) { b.hidden = true; return; }
    b.hidden = false;
    b.href = s.logado ? '#/conta' : '#/entrar';
    b.innerHTML = s.logado ? `${s.admin ? '<span class="chip-plano completo">Admin</span>' : (s.plano === 'completo' ? '<span class="chip-plano completo">Completo</span>' : '<span class="chip-plano gratis">Grátis</span>')}<span class="txt-conta">Minha conta</span>` : 'Entrar';
  }
  // ícones da página de vendas (traço, 24×24)
  const IV = (() => {
    const s = (d) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    return {
      raio: s('<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/>'),
      radar: s('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12 19 5"/>'),
      alvo: s('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>'),
      robo: s('<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9 17h6"/>'),
      estrela: s('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),
      texto: s('<path d="M5 4h14v16H5z"/><path d="M8 8h8M8 12h8M8 16h5"/>'),
      terminal: s('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M13 15h4"/>'),
      plug: s('<path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4"/>'),
      pacote: s('<path d="m12 2 9 5v10l-9 5-9-5V7z"/><path d="m3 7 9 5 9-5M12 12v10"/>'),
      github: s('<path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6.2 0C6.6 2.8 5.6 3.1 5.6 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.2 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>'),
      ferramenta: s('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>'),
      camadas: s('<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>'),
      livro: s('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M9 7h6"/>'),
      mapa: s('<path d="m9 4-6 2v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>'),
      tendencia: s('<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>'),
      escudo: s('<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>'),
      x: s('<path d="M6 6l12 12M18 6 6 18"/>'),
      ok: s('<path d="m5 12 5 5L20 7"/>'),
    };
  })();
  function paginaPlanos(p) {
    const cfg = planosCfg();
    const ass = cfg.assinatura || {};
    const alunos = cfg.alunos || {};
    const v = cfg.venda || {};
    const lista = planosAssinatura();
    const base = lista.find((x) => x.meses === 1) || lista[0];
    const mensalBase = base ? base.preco / base.meses : 0;
    const s = sessao();
    const completo = temCompleto();
    const n = (tp) => S.items.filter((i) => i.type === tp && acessoItem(i) === 'gratis').length;
    const nm = (tp) => S.items.filter((i) => i.type === tp).length;
    const mestres = S.items.filter((i) => i.level === 'mestre').length;
    const mestresG = S.items.filter((i) => i.level === 'mestre' && acessoItem(i) === 'gratis').length;
    const nKits = (S.cat.bundles || []).length + (S.cat.collections || []).length;
    const nMod = (academia().modulos || []).length;
    const nTend = ((S.cat.emAlta || {}).tendencias || []).length;
    const gar = Number(cfg.garantia_dias) || 0;
    const mm = menorMensal();
    const anual = lista.find((x) => x.destaque) || lista[lista.length - 1];
    const porDia = anual ? Math.ceil((anual.preco / (anual.meses * 30.4)) * 10) / 10 : 0;
    const ext = (u) => (u.startsWith('http') ? ' target="_blank" rel="noopener"' : '');
    const linkPlano = (pl) => urlSegura(pl.checkout) || (s.logado ? '#/conta' : '#/entrar?criar=1');
    const tit = (o, padrao) => `${esc((o && o.titulo) || padrao || '')}${o && o.titulo_destaque ? ` <em class="neon-it">${esc(o.titulo_destaque)}</em>` : ''}`;
    const cabec = (o, padrao) => `<div class="cab-centro"><span class="colchete">${esc((o && o.colchete) || '')}</span><h2 class="h2">${tit(o, padrao)}</h2></div>`;
    const contagem = { mestres, prompts: nm('prompts'), skills: nm('skills'), agents: nm('agents'), mcps: nm('mcps'), kits: nKits, repos: nm('repos'), sites: nm('sites'), frameworks: nm('frameworks'), modulos: nMod, jornadas: jornadas().length, tendencias: nTend };
    const valorGrande = (x) => { const c = Math.round(x * 100) / 100; const [i, d] = c.toFixed(2).split('.'); return `<small>R$</small><b>${Number(i).toLocaleString('pt-BR')}</b>${d !== '00' ? `<sup>,${d}</sup>` : ''}<span>/mês</span>`; };
    const listaCard = [
      'Sistema completo liberado',
      `${mestres} prompts mestres e ${nm('prompts')} prompts`,
      `${nm('skills')} skills, ${nm('agents')} agentes e ${nm('mcps')} MCPs`,
      `${nKits} kits e plugins com instalador`,
      `${nm('repos')} repositórios e ${nm('sites')} ferramentas`,
      'Academia de IA e novidades toda semana',
    ];
    const cards = lista.map((pl) => {
      const cheio = mensalBase * pl.meses;
      const eco = pl.meses > 1 && cheio > pl.preco ? Math.round((1 - pl.preco / cheio) * 100) : 0;
      const url = linkPlano(pl);
      return `<article class="preco-card${pl.destaque ? ' destaque' : ''}">
        ${pl.selo ? `<span class="preco-selo">${esc(pl.selo)}</span>` : ''}
        <h3 class="preco-nome">${esc(pl.nome)}</h3>
        <p class="preco-de">${eco ? `<s>${brl(cheio)}</s><span class="muted">(${pl.meses}× ${brl(mensalBase)})</span><span class="preco-eco">-${eco}%</span>` : '<span class="muted">sem fidelidade</span>'}</p>
        <p class="preco-valor">${valorGrande(pl.preco / pl.meses)}</p>
        <p class="preco-mes">${pl.meses > 1 ? `<b>${brl(pl.preco)}</b> em um pagamento · ${pl.meses} meses` : 'cobrança mensal recorrente'}</p>
        <p class="preco-economia${eco ? '' : ' sem-eco'}">${eco ? `Você economiza ${brl(cheio - pl.preco)}${pl.destaque && porDia ? ` · menos de ${brl(porDia)} por dia` : ''}` : '&nbsp;'}</p>
        <ul class="preco-lista">${listaCard.map((x) => `<li>${IV.ok}<span>${esc(x)}</span></li>`).join('')}</ul>
        ${completo ? '<span class="btn contorno grande" aria-disabled="true">Você já tem acesso</span>' : `<a class="btn ${pl.destaque ? 'vermelho' : 'contorno'} grande" href="${esc(url)}"${ext(url)}>${esc(pl.botao || 'Assinar')}</a>`}
        ${pl.parcelamento ? `<p class="preco-parc">${esc(pl.parcelamento)}</p>` : ''}
        <p class="preco-cobranca">${esc(pl.cobranca || '')}</p>
      </article>`;
    }).join('');
    const ok = '<span class="ok">✓</span>';
    const nao = '<span class="nao">—</span>';
    const qt = (x, um, varios) => (x ? `${x} ${x === 1 ? um : varios}` : nao);
    const comp = [
      ['Academia de IA', `${nMod} módulos`, `${nMod} módulos`],
      ['Em alta, jornadas e Meus projetos', ok, ok],
      ['Prompts', qt(n('prompts'), 'de entrada', 'de entrada'), `todos os ${nm('prompts')}`],
      ['Prompts mestres (execução completa)', qt(mestresG, 'selecionado', 'selecionados'), `todos os ${mestres}`],
      ['Skills, agentes e comandos', qt(n('skills') + n('agents') + n('commands'), 'selecionado', 'selecionados'), `todos os ${nm('skills') + nm('agents') + nm('commands')}`],
      ['Integrações (MCP)', qt(n('mcps'), 'selecionada', 'selecionadas'), `todas as ${nm('mcps')}`],
      ['Kits e plugins do Claude Code', nao, `todos os ${nKits}`],
      ['Frameworks, ferramentas e repositórios', ok, ok],
      ['Novidades toda semana', nao, ok],
    ];
    const h = v.hero || {};
    const stats = [[S.cat.counts.total, 'componentes'], [mestres, 'prompts mestres'], [nm('skills'), 'skills'], [nm('agents'), 'agentes'], [nm('mcps'), 'MCPs'], [nKits, 'kits e plugins'], [nm('repos'), 'repositórios']];
    const eco = v.ecossistema || {};
    const ticker = (eco.itens || []).map((x) => `<span>${esc(x)}</span>`).join('');
    if (p && p.get('ver') === 'alunos') setTimeout(() => { const el = $('#alunos'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
    return `<section class="hero hero-premium planos-hero"><div class="hero-fundo" aria-hidden="true"><span class="hero-glow"></span>${TRI}</div><div class="wrap">
        <span class="colchete">${esc(h.colchete || 'Planos e acesso')}</span>
        <h1 class="titulo-premium">${completo ? 'Seu acesso está <em class="neon-it">completo.</em>' : `${esc(h.titulo || 'Desbloqueie o sistema')}<br><em class="neon-it">${esc(h.titulo_destaque || 'completo.')}</em>`}</h1>
        <p class="lead">${esc(h.texto || '')}</p>
        ${completo ? '' : `<div class="hero-ctas"><button class="btn vermelho grande" type="button" data-rolar="precos">${esc(h.botao || 'Ver os planos')}</button><button class="btn contorno grande" type="button" data-rolar="alunos">${esc(h.botao_aluno || 'Já sou aluno')}</button></div>`}
        <div class="confianca">
          ${mm ? `<span><span class="ok">✓</span> A partir de ${brl(mm)}/mês</span>` : ''}
          <span><span class="ok">✓</span> Novidades toda semana</span>
          ${gar ? `<span><span class="ok">✓</span> Garantia de ${gar} dias</span>` : ''}
          <span><span class="ok">✓</span> Liberação no seu e-mail</span>
        </div>
        <div class="stats-venda">${stats.map(([x, l]) => `<div><b>${Number(x).toLocaleString('pt-BR')}</b><small>${esc(l)}</small></div>`).join('')}</div>
      </div></section>
      ${ticker ? `<div class="ticker" aria-label="${esc(eco.titulo || '')}"><p class="ticker-titulo">${esc(eco.titulo || '')}</p><div class="ticker-trilho"><div class="ticker-faixa">${ticker}${ticker}</div></div></div>` : ''}
      <div class="wrap planos-pagina">
        ${v.porque ? `<section class="bloco-planos">${cabec(v.porque)}
          <div class="porque-grid">${(v.porque.cards || []).map((c) => `<article class="porque-card"><span class="ic-venda">${IV[c.icone] || IV.raio}</span><h3 class="h3">${esc(c.titulo)}</h3><p>${esc(c.texto)}</p></article>`).join('')}</div>
        </section>` : ''}

        ${v.stack ? `<section class="bloco-planos">${cabec(v.stack)}
          <div class="stack-grid">${(v.stack.itens || []).map((c) => { const q = contagem[c.tipo]; return `<article class="stack-card"><div class="stack-topo"><span class="ic-venda">${IV[c.icone] || IV.estrela}</span>${q ? `<b class="stack-n">${Number(q).toLocaleString('pt-BR')}</b>` : ''}</div><h3 class="h3">${esc(c.titulo)}</h3><p>${esc(c.texto)}</p></article>`; }).join('')}</div>
          ${mm ? `<div class="stack-total"><div><span>Tudo isso, organizado por projeto e atualizado toda semana</span><b>a partir de ${brl(mm)}/mês${porDia ? ` · menos de ${brl(porDia)} por dia` : ''}</b></div>${completo ? '' : '<button class="btn vermelho grande" type="button" data-rolar="precos">Quero o acesso completo</button>'}</div>` : ''}
        </section>` : ''}

        ${v.antes_depois ? `<section class="bloco-planos">${cabec(v.antes_depois)}
          <div class="antes-depois">
            <div class="ad-col sem"><h3 class="h3">Sem a Central</h3><ul>${(v.antes_depois.sem || []).map((x) => `<li>${IV.x}<span>${esc(x)}</span></li>`).join('')}</ul></div>
            <div class="ad-col com"><h3 class="h3">Com a Central</h3><ul>${(v.antes_depois.com || []).map((x) => `<li>${IV.ok}<span>${esc(x)}</span></li>`).join('')}</ul></div>
          </div>
        </section>` : ''}

        ${v.como ? `<section class="bloco-planos">${cabec(v.como)}
          <div class="como-grid">${(v.como.passos || []).map((c, i) => `<article class="como-card"><span class="como-n">${String(i + 1).padStart(2, '0')}</span><h3 class="h3">${esc(c.titulo)}</h3><p>${esc(c.texto)}</p></article>`).join('')}</div>
        </section>` : ''}

        <section class="bloco-planos" id="precos">
          <div class="cab-centro"><span class="colchete">${esc(ass.colchete || 'Assine o sistema')}</span><h2 class="h2">${esc(ass.titulo || 'Escolha o seu acesso')}</h2>${ass.texto ? `<p class="muted">${esc(ass.texto)}</p>` : ''}${ass.ancora ? `<p class="ancora">${esc(ass.ancora)}</p>` : ''}</div>
          <div class="preco-grid">${cards}</div>
          <div class="faixa-confianca">${gar ? `<span><span class="ok">✓</span> Garantia de ${gar} dias</span>` : ''}<span><span class="ok">✓</span> Cancele o mensal quando quiser</span><span><span class="ok">✓</span> Liberação no e-mail da compra</span><span><span class="ok">✓</span> Novidades toda semana</span></div>
          ${!s.logado ? '<p class="nota centro">Quer conhecer antes? <a href="#/entrar?criar=1" style="color:var(--neon)">Crie a sua conta grátis</a> e use a Academia, as jornadas e os prompts de entrada.</p>' : ''}
        </section>

        ${gar ? `<section class="garantia"><div class="selo-garantia" aria-hidden="true"><b>${gar}</b><small>dias</small></div><div><h3 class="h2">${esc(((v.garantia || {}).titulo || 'Garantia de {dias} dias').replace('{dias}', gar))}</h3><p>${esc((v.garantia || {}).texto || '')}</p></div></section>` : ''}

        <section class="bloco-planos" id="alunos">
          <div class="cab-centro"><span class="colchete">${esc(alunos.colchete || 'Já é aluno Trip Angle?')}</span><h2 class="h2">${esc(alunos.titulo || 'O sistema já pode estar incluído')}</h2>${alunos.texto ? `<p class="muted">${esc(alunos.texto)}</p>` : ''}</div>
          <div class="alunos-grid">${(alunos.produtos || []).map((pr) => { const u = urlSegura(pr.url); return `<article class="aluno-card">
            <div class="aluno-topo">${pr.selo ? `<span class="preco-selo inline">${esc(pr.selo)}</span>` : '<span class="preco-selo inline sem-selo">Aluno Trip Angle</span>'}</div>
            <h3 class="h3">${esc(pr.nome)}</h3>
            ${pr.preco_texto ? `<p class="aluno-preco">${esc(pr.preco_texto)}</p>` : ''}
            <p>${esc(pr.beneficio || '')}</p>
            ${u ? `<a class="btn contorno" href="${esc(u)}" target="_blank" rel="noopener">Saber mais</a>` : ''}
          </article>`; }).join('')}</div>
          <div class="painel passos-liberar"><div class="corpo">
            <h3 class="h3" style="margin-top:0">Como liberar o seu acesso de aluno</h3>
            <ol>${(alunos.passos || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
            ${s.logado && s.email ? `<p class="nota">E-mail da sua conta: <b class="mono">${esc(s.email)}</b></p>` : (!s.logado ? '<a class="btn vermelho" href="#/entrar?criar=1">Criar minha conta</a>' : '')}
          </div></div>
        </section>

        <section class="bloco-planos">
          <div class="cab-centro"><span class="colchete">Compare</span><h2 class="h2">Grátis × <em class="neon-it">acesso completo</em></h2></div>
          <div class="tabela-comp" role="table">
            <div class="linha cab" role="row"><span role="columnheader"></span><span role="columnheader">Grátis <small>com login</small></span><span role="columnheader" class="col-completo">Completo</span></div>
            ${comp.map(([a, g, c]) => `<div class="linha" role="row"><span role="rowheader">${esc(a)}</span><span role="cell">${g}</span><span role="cell" class="col-completo">${c}</span></div>`).join('')}
          </div>
        </section>

        ${(cfg.faq || []).length ? `<section class="bloco-planos">
          <div class="cab-centro"><span class="colchete">Perguntas frequentes</span><h2 class="h2">Antes de <em class="neon-it">assinar</em></h2></div>
          <div class="faq">${cfg.faq.map((f) => `<details><summary>${esc(f.p)}</summary><p>${esc(f.r)}</p></details>`).join('')}${gar ? `<details><summary>Tem garantia?</summary><p>Sim. Você tem ${gar} dias para testar o sistema. Se não fizer sentido para você, pede o reembolso dentro desse prazo.</p></details>` : ''}</div>
        </section>` : ''}

        ${!completo && anual ? `<section class="cta-planos">
          <h2 class="titulo-premium">${tit(v.cta_final, 'Comece hoje')}</h2>
          <p class="lead">${esc((v.cta_final || {}).texto || '')} ${anual.meses > 1 ? `No ${esc(anual.nome.toLowerCase())}, sai por ${brl(anual.preco / anual.meses)}/mês.` : ''}</p>
          <div class="hero-ctas" style="justify-content:center"><a class="btn vermelho grande" href="${esc(linkPlano(anual))}"${ext(linkPlano(anual))}>${esc(anual.botao || 'Assinar')}</a><button class="btn contorno grande" type="button" data-rolar="precos">Comparar os planos</button></div>
        </section>` : ''}
      </div>`;
  }
  function paginaEntrar(p) {
    if (!SB()) {
      return `<section class="bloco"><div class="wrap" style="max-width:560px">
        <span class="colchete">Entrar</span>
        <h1 class="titulo-premium" style="font-size:clamp(36px,5vw,60px);margin:12px 0">Login em <em class="neon-it">configuração</em></h1>
        <p class="muted">As contas da Central estão sendo ligadas. Enquanto isso, todo o conteúdo continua aberto: aproveite a Academia e os seus projetos.</p>
        <div class="acoes-prompt"><a class="btn vermelho" href="#/academia">Abrir a Academia</a><a class="btn contorno" href="#/projetos">Meus projetos</a></div>
      </div></section>`;
    }
    const s = sessao();
    if (s.logado && !s.simulado) { setTimeout(() => { location.hash = p.get('voltar') === 'painel' ? '#/painel' : '#/conta'; }, 0); return ''; }
    // mesma lógica do Swipe de Ofertas e do Radar: a conta nasce no plano grátis, o completo é
    // liberado pela equipe no painel e a senha esquecida é trocada pelo administrador.
    const modo = p.get('criar') === '1' ? 'criar' : 'entrar';
    const voltar = p.get('voltar') ? `voltar=${encodeURIComponent(p.get('voltar'))}` : '';
    const linkModo = (m) => `#/entrar?${[m === 'criar' ? 'criar=1' : '', voltar].filter(Boolean).join('&')}`.replace(/\?$/, '');
    const google = authCfg().google
      ? `<a class="btn contorno grande btn-google" href="${esc(SB().url)}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(voltaPara())}">${modo === 'criar' ? 'Criar conta com Google' : 'Entrar com Google'}</a><p class="ou-email"><span>ou com e-mail</span></p>`
      : '';
    return `<section class="bloco"><div class="wrap" style="max-width:520px">
      <div class="abas abas-login" role="tablist" aria-label="Acesso"><a href="${linkModo('entrar')}" role="tab" aria-selected="${modo === 'entrar'}" class="${modo === 'entrar' ? 'ativo' : ''}">Entrar</a><a href="${linkModo('criar')}" role="tab" aria-selected="${modo === 'criar'}" class="${modo === 'criar' ? 'ativo' : ''}">Criar conta</a></div>
      <span class="colchete" style="display:block;margin-top:22px">${modo === 'criar' ? 'Nova conta' : 'Área da Central'}</span>
      <h1 class="titulo-premium" style="font-size:clamp(36px,5vw,60px);margin:12px 0">${modo === 'criar' ? 'Crie a sua <em class="neon-it">conta</em>' : 'Bem-vindo <em class="neon-it">de volta</em>'}</h1>
      <p class="muted">${modo === 'criar' ? 'A conta começa no plano gratuito. O plano completo é liberado pela equipe da Trip Angle para os alunos.' : 'Entre com o e-mail e a senha da sua conta.'}</p>
      ${google}
      <form class="form form-login" id="formLogin" data-modo="${modo}" autocomplete="on" novalidate>
        ${modo === 'criar' ? '<label>Nome<input name="nome" type="text" required maxlength="80" autocomplete="name"></label>' : ''}
        <label>E-mail${modo === 'criar' ? ' <small class="muted">(use o mesmo Gmail que vai informar à equipe)</small>' : ''}<input name="email" type="email" required autocomplete="email" inputmode="email"></label>
        <label>Senha${modo === 'criar' ? ' <small class="muted">(mínimo 8 caracteres)</small>' : ''}<input name="senha" type="password" required minlength="${modo === 'criar' ? 8 : 6}" autocomplete="${modo === 'criar' ? 'new-password' : 'current-password'}"></label>
        ${modo === 'criar' ? '<label>Repita a senha<input name="senha2" type="password" required minlength="8" autocomplete="new-password"></label>' : ''}
        <button class="btn vermelho grande" type="submit">${modo === 'criar' ? 'Criar conta' : 'Entrar na Central'}</button>
        <p class="nota" id="loginStatus" role="status"></p>
      </form>
      <p class="nota">${modo === 'entrar' ? 'Esqueceu a senha? Peça uma senha nova ao administrador.' : `Já tem conta? <a href="${linkModo('entrar')}" style="color:var(--neon)">Entrar</a>`}</p>
    </div></section>`;
  }
  function paginaConta() {
    const s = sessao();
    if (!s.logado) { setTimeout(() => { location.hash = '#/entrar'; }, 0); return ''; }
    const completo = s.plano === 'completo';
    const nProj = projetos().length;
    return `<section class="bloco"><div class="wrap" style="max-width:720px">
      <span class="colchete">Minha conta</span>
      <h1 class="titulo-premium" style="font-size:clamp(36px,5vw,60px);margin:12px 0">${completo ? 'Acesso <em class="neon-it">completo</em>' : 'Conta <em class="neon-it">grátis</em>'}</h1>
      <div class="painel"><div class="corpo">
        ${s.nome ? `<p style="margin-top:0">Nome: <b>${esc(s.nome)}</b></p>` : ''}
        <p${s.nome ? '' : ' style="margin-top:0"'}>E-mail: <b class="mono">${esc(s.email || '')}</b></p>
        <p>Plano: ${completo ? '<span class="chip-plano completo">Completo</span>' : '<span class="chip-plano gratis">Grátis</span>'}</p>
        <p>Projetos salvos neste navegador: <b>${nProj}</b></p>
        ${s.simulado ? '<p class="nota">Esta é uma simulação de visualização. Nada foi salvo em conta.</p>' : ''}
      </div></div>
      ${completo || !planosAtivos() ? '' : `<div class="painel" style="margin-top:16px"><header><span class="colchete">Libere o sistema completo</span></header><div class="corpo">
        <p style="margin-top:0">O acesso completo libera todos os prompts mestres, skills, agentes, kits e o instalador${menorMensal() ? `, a partir de ${brl(menorMensal())}/mês` : ''}. Se você é aluno da Central de Mercado, do TRM Private Club ou da Mentoria, envie o e-mail acima para a equipe e o acesso é liberado.</p>
        <div class="acoes-prompt"><a class="btn vermelho" href="#/planos">Ver planos</a><a class="btn contorno" href="#/planos?ver=alunos">Já sou aluno</a></div>
      </div></div>`}
      <div class="acoes-prompt" style="margin-top:18px">${s.admin ? '<a class="btn vermelho" href="#/painel">Abrir o CRM de membros</a>' : ''}<a class="btn contorno" href="#/projetos">Meus projetos</a>${s.simulado ? '' : '<a class="btn" href="#/nova-senha">Trocar senha</a>'}<button class="btn" type="button" data-sair>Sair da conta</button></div>
    </div></section>`;
  }
  async function sair() {
    if (simulado()) { location.href = location.pathname + '#/'; return; }
    try { if (window.TA_AUTH && typeof window.TA_AUTH.sair === 'function') await window.TA_AUTH.sair(); } catch (e) { /* segue */ }
    S.sessao = null;
    atualizarConta();
    location.hash = '#/';
    toast('Você saiu da conta.');
  }

  // ---------------------------------------------------------------- login (Supabase, direto pela API, sem biblioteca)
  // hub.config.json → auth: { provider: "supabase", url, chave (publishable), bloqueio }
  // Com bloqueio=false o login e o painel funcionam, mas nada fica bloqueado no site.
  const SB = () => { const a = authCfg(); const u = urlSegura(a.url); return a.provider === 'supabase' && u && a.chave ? { url: u.replace(/\/+$/, ''), chave: String(a.chave) } : null; };
  const lerSessao = () => { const x = store.get('ta-sessao', null); return x && x.access_token && x.refresh_token ? x : null; };
  const gravarSessao = (x) => { if (x) store.set('ta-sessao', x); else { try { localStorage.removeItem('ta-sessao'); } catch (e) { /* sem armazenamento */ } } };
  const voltaPara = () => location.origin + location.pathname;
  const ERROS_AUTH = [
    [/invalid login credentials/i, 'E-mail ou senha incorretos.'],
    [/email not confirmed/i, 'Confirme o seu e-mail pelo link que enviamos antes de entrar.'],
    [/already registered|already been registered|user already exists/i, 'Este e-mail já tem conta. Use Entrar; se esqueceu a senha, peça uma nova ao administrador.'],
    [/rate limit|too many/i, 'Muitas tentativas agora. Espere alguns minutos e tente de novo.'],
    [/password should be|weak password/i, 'Senha fraca: use pelo menos 8 caracteres, com letras e números.'],
    [/invalid email|unable to validate email/i, 'E-mail inválido.'],
    [/signups not allowed|signup is disabled/i, 'Cadastros fechados no momento.'],
    [/same password|different from the old/i, 'A nova senha precisa ser diferente da anterior.'],
    [/expired|invalid.*(link|token)/i, 'O link expirou. Peça um novo.'],
  ];
  const traduzErro = (m) => { const t = String(m || ''); const a = ERROS_AUTH.find(([r]) => r.test(t)); return a ? a[1] : (t || 'Algo deu errado. Tente de novo.'); };
  async function sbFetch(caminho, { metodo = 'GET', corpo, token, prefer } = {}) {
    const sb = SB();
    if (!sb) throw new Error('Login não configurado.');
    const h = { apikey: sb.chave };
    if (token) h.Authorization = 'Bearer ' + token;
    if (corpo !== undefined) h['Content-Type'] = 'application/json';
    if (prefer) h.Prefer = prefer;
    const r = await fetch(sb.url + caminho, { method: metodo, headers: h, body: corpo === undefined ? undefined : JSON.stringify(corpo) });
    const txt = await r.text();
    let dado = null;
    try { dado = txt ? JSON.parse(txt) : null; } catch (e) { dado = txt; }
    if (!r.ok) {
      const msg = (dado && (dado.msg || dado.error_description || dado.message || dado.error)) || ('Erro ' + r.status);
      const err = new Error(traduzErro(msg)); err.status = r.status; throw err;
    }
    return dado;
  }
  const nomeDoUsuario = (u) => { const m = (u && u.user_metadata) || {}; return String(m.nome || m.full_name || m.name || '').slice(0, 80); };
  const guardarTokens = (d) => {
    const antes = lerSessao() || {};
    const s = { access_token: d.access_token, refresh_token: d.refresh_token, expires_at: d.expires_at || Math.floor(Date.now() / 1000) + (d.expires_in || 3600), email: String((d.user || {}).email || '').toLowerCase(), nome: nomeDoUsuario(d.user) || antes.nome || '' };
    gravarSessao(s); return s;
  };
  async function tokenValido() {
    let s = lerSessao();
    if (!s) return null;
    if (s.expires_at - 60 > Date.now() / 1000) return s.access_token;
    try { s = guardarTokens(await sbFetch('/auth/v1/token?grant_type=refresh_token', { metodo: 'POST', corpo: { refresh_token: s.refresh_token } })); return s.access_token; }
    catch (e) { if (e.status && e.status < 500) gravarSessao(null); return null; }
  }
  const rpc = (fn, token) => sbFetch('/rest/v1/rpc/' + fn, { metodo: 'POST', corpo: {}, token });
  async function carregarSessao() {
    if (!SB()) { S.sessao = null; return; }
    const token = await tokenValido();
    if (!token) { S.sessao = null; return; }
    try {
      const [completo, admin] = await Promise.all([rpc('tem_acesso_completo', token), rpc('eh_admin', token)]);
      const ls = lerSessao() || {};
      S.sessao = { logado: true, email: ls.email || '', nome: ls.nome || '', plano: completo ? 'completo' : 'gratis', admin: !!admin };
    } catch (e) {
      const ls = lerSessao() || {};
      if (e.status === 401) { gravarSessao(null); S.sessao = null; } else S.sessao = { logado: true, email: ls.email || '', nome: ls.nome || '', plano: 'gratis', admin: false };
    }
  }
  // links de confirmação e de nova senha voltam com #access_token=... no endereço
  function lerRetornoDoEmail() {
    const h = location.hash.replace(/^#/, '');
    if (!/(^|&)(access_token|error_description)=/.test(h)) return '';
    const q = new URLSearchParams(h);
    const base = location.pathname + location.search;
    if (q.get('error_description')) { history.replaceState(null, '', base + '#/entrar'); setTimeout(() => toast(traduzErro(q.get('error_description'))), 400); return 'erro'; }
    let email = '';
    try { email = JSON.parse(atob(q.get('access_token').split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).email || ''; } catch (e) { /* segue sem e-mail */ }
    gravarSessao({ access_token: q.get('access_token'), refresh_token: q.get('refresh_token'), expires_at: Number(q.get('expires_at')) || Math.floor(Date.now() / 1000) + (Number(q.get('expires_in')) || 3600), email: email.toLowerCase() });
    const tipo = q.get('type') || 'login';
    history.replaceState(null, '', base + (tipo === 'recovery' ? '#/nova-senha' : '#/conta'));
    if (tipo === 'signup') setTimeout(() => toast('E-mail confirmado. Bem-vindo à Central!'), 400);
    return tipo;
  }
  async function entrarConta(email, senha) {
    guardarTokens(await sbFetch('/auth/v1/token?grant_type=password', { metodo: 'POST', corpo: { email, password: senha } }));
    await carregarSessao();
  }
  async function criarConta(email, senha, nome) {
    const d = await sbFetch('/auth/v1/signup?redirect_to=' + encodeURIComponent(voltaPara()), { metodo: 'POST', corpo: { email, password: senha, data: { nome } } });
    if (d && d.access_token) { guardarTokens(d); await carregarSessao(); return 'logado'; }
    return 'confirmar';
  }
  async function definirSenha(senha) {
    const token = await tokenValido();
    if (!token) throw new Error('Sua sessão expirou. Entre de novo para trocar a senha.');
    await sbFetch('/auth/v1/user', { metodo: 'PUT', corpo: { password: senha }, token });
  }
  window.TA_AUTH = {
    sair: async () => { const s = lerSessao(); gravarSessao(null); if (s && SB()) { try { await sbFetch('/auth/v1/logout', { metodo: 'POST', token: s.access_token }); } catch (e) { /* já saiu localmente */ } } },
  };
  const emailOk = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  function ligarEntrar(p) {
    const f = $('#formLogin');
    const st = $('#loginStatus');
    const aviso = (msg, ok) => { if (st) { st.textContent = msg; st.classList.toggle('ok', !!ok); st.classList.toggle('erro', !ok); } };
    if (f) f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = f.email.value.trim().toLowerCase();
      const modo = f.dataset.modo;
      const btn = f.querySelector('button[type=submit]');
      if (!emailOk(email)) { aviso('Confira o e-mail.'); return; }
      btn.disabled = true;
      try {
        if (modo === 'criar') {
          const nome = f.nome.value.trim();
          const senha = f.senha.value;
          if (!nome) { aviso('Informe o seu nome.'); return; }
          if (senha.length < 8) { aviso('Use uma senha com pelo menos 8 caracteres.'); return; }
          if (senha !== f.senha2.value) { aviso('As duas senhas não são iguais.'); return; }
          const r = await criarConta(email, senha, nome);
          if (r === 'logado') { atualizarConta(); toast('Conta criada. Bem-vindo à Central!'); location.hash = S.sessao && S.sessao.admin ? '#/painel' : '#/conta'; return; }
          f.reset();
          aviso(`Conta criada. Enviamos um link de confirmação para ${email}: abra o e-mail e clique no link para entrar. Confira também o spam.`, true);
        } else {
          await entrarConta(email, f.senha.value);
          atualizarConta();
          toast('Você entrou na Central.');
          location.hash = p.get('voltar') === 'painel' || (S.sessao && S.sessao.admin) ? '#/painel' : '#/conta';
        }
      } catch (err) { aviso(err.message); } finally { btn.disabled = false; }
    });
  }
  function paginaNovaSenha() {
    if (!SB()) return paginaEntrar(new URLSearchParams());
    if (!lerSessao()) { setTimeout(() => { location.hash = '#/entrar'; }, 0); return ''; }
    return `<section class="bloco"><div class="wrap" style="max-width:520px">
      <span class="colchete">Trocar senha</span>
      <h1 class="titulo-premium" style="font-size:clamp(36px,5vw,60px);margin:12px 0">Crie a sua <em class="neon-it">nova senha</em></h1>
      <form class="form form-login" id="formNovaSenha">
        <label>Nova senha<input name="senha" type="password" required minlength="8" autocomplete="new-password"></label>
        <label>Repita a nova senha<input name="senha2" type="password" required minlength="8" autocomplete="new-password"></label>
        <button class="btn vermelho grande" type="submit">Salvar nova senha</button>
        <p class="nota" id="novaSenhaStatus"></p>
      </form>
    </div></section>`;
  }
  function ligarNovaSenha() {
    const f = $('#formNovaSenha');
    if (!f) return;
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const st = $('#novaSenhaStatus');
      if (f.senha.value.length < 8) { st.textContent = 'Use pelo menos 8 caracteres.'; return; }
      if (f.senha.value !== f.senha2.value) { st.textContent = 'As duas senhas não são iguais.'; return; }
      try { await definirSenha(f.senha.value); await carregarSessao(); atualizarConta(); toast('Senha atualizada.'); location.hash = '#/conta'; }
      catch (err) { st.textContent = err.message; }
    });
  }

  // ---------------------------------------------------------------- CRM de membros (só admins)
  // Mesma lógica do Swipe de Ofertas e do Radar: todo mundo que cria conta aparece aqui no plano
  // grátis; o admin libera o completo pelo e-mail (assinatura, aluno ou teste com data de fim) e
  // troca a senha de quem esqueceu. Funções no banco: supabase/schema.sql e supabase/crm.sql.
  const ORIGENS = [['mensal', 'Assinatura mensal'], ['quadrimestral', 'Assinatura 4 meses'], ['anual', 'Assinatura anual'], ['central-de-mercado', 'Central de Mercado'], ['trm-private-club', 'TRM Private Club'], ['mentoria', 'Mentoria'], ['cortesia', 'Cortesia ou teste grátis'], ['assinatura', 'Outra assinatura']];
  const MESES_ORIGEM = { mensal: 1, quadrimestral: 4, anual: 12, mentoria: 12 };
  const nomeOrigem = (v) => (ORIGENS.find((o) => o[0] === v) || [v, v])[1];
  const isoLocal = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const hojeIso = () => isoLocal(new Date());
  const somaMeses = (n) => { const d = new Date(); d.setMonth(d.getMonth() + n); return isoLocal(d); };
  const somaDias = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return isoLocal(d); };
  const validadeBR = (iso) => (iso ? fmtData(iso) : 'sem data de fim');
  const PAINEL = { lista: [], membros: [], erro: '', erroMembros: '', editando: '', vista: 'membros', filtro: 'todos' };
  const planoMembro = (m) => (m.admin ? 'admin' : (m.completo ? 'completo' : 'gratis'));
  function paginaPainel() {
    const s = sessao();
    if (!SB()) return '<section class="bloco"><div class="wrap"><p class="muted">O login ainda não está configurado.</p></div></section>';
    if (!s.logado || s.simulado) { setTimeout(() => { location.hash = '#/entrar?voltar=painel'; }, 0); return ''; }
    if (!s.admin) return `<section class="bloco"><div class="wrap" style="max-width:640px"><span class="colchete">Painel</span><h1 class="titulo-premium" style="font-size:clamp(34px,5vw,56px);margin:12px 0">Acesso <em class="neon-it">restrito.</em></h1><p class="muted">Esta área é só para os administradores da Central.</p></div></section>`;
    return `<section class="bloco painel-admin"><div class="wrap">
      <span class="colchete">CRM de membros</span>
      <h1 class="titulo-premium" style="font-size:clamp(36px,5vw,64px);margin:12px 0 6px">Controle <em class="neon-it">dos membros.</em></h1>
      <p class="muted" style="max-width:780px">Quem cria conta entra no plano grátis. Aqui você vê todos os membros, libera o acesso completo pelo e-mail (assinatura, aluno ou teste grátis com data de fim) e troca a senha de quem esqueceu. Para tirar o acesso, remova ou deixe a data vencer.</p>
      <div class="painel-stats" id="painelStats"></div>
      <div class="painel-grid">
        <div class="coluna-forms">
          <form class="painel form form-acesso" id="formAcesso"><div class="corpo">
            <h2 class="h3" style="margin-top:0" id="formAcessoTitulo">Liberar acesso completo</h2>
            <label>E-mails <small class="muted">(um por linha para liberar vários)</small><textarea name="emails" rows="3" required placeholder="aluno@gmail.com"></textarea></label>
            <label>Origem<select name="origem">${ORIGENS.map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join('')}</select></label>
            <label>Válido até<input name="valido_ate" type="date"></label>
            <div class="atalhos-data"><button type="button" class="btn peq" data-dias="7">+7 dias</button><button type="button" class="btn peq" data-meses="1">+1 mês</button><button type="button" class="btn peq" data-meses="4">+4 meses</button><button type="button" class="btn peq" data-meses="12">+12 meses</button><button type="button" class="btn peq" data-meses="0">Sem data de fim</button></div>
            <label>Observação<input name="observacao" type="text" maxlength="200" placeholder="Ex.: teste grátis de dezembro, pedido 1234"></label>
            <div class="acoes-prompt"><button class="btn vermelho grande" type="submit">Salvar acesso</button><button class="btn contorno" type="button" data-cancelar-edicao hidden>Cancelar edição</button></div>
            <p class="nota" id="acessoStatus"></p>
          </div></form>
          <form class="painel form form-acesso" id="formSenha" autocomplete="off"><div class="corpo">
            <h2 class="h3" style="margin-top:0">Nova senha para um membro</h2>
            <p class="nota" style="margin:0">Para quem esqueceu a senha. Mande a senha nova para a pessoa; ela pode trocar depois em Minha conta.</p>
            <label>E-mail do membro<input name="email" type="email" required autocomplete="off" inputmode="email"></label>
            <label>Nova senha <small class="muted">(mínimo 8 caracteres)</small><input name="senha" type="text" required minlength="8" autocomplete="off" spellcheck="false" class="mono"></label>
            <div class="acoes-prompt"><button class="btn vermelho" type="submit">Trocar senha</button><button class="btn contorno" type="button" data-gerar-senha>Gerar senha</button></div>
            <p class="nota" id="senhaStatus"></p>
          </div></form>
        </div>
        <div class="painel lista-acessos"><div class="corpo">
          <div class="abas vistas-crm" role="tablist" aria-label="O que mostrar"><button type="button" role="tab" data-vista="membros">Membros</button><button type="button" role="tab" data-vista="acessos">Acessos liberados</button></div>
          <div class="lista-topo"><input type="search" id="buscaAcesso" placeholder="Buscar por nome, e-mail, origem ou observação" aria-label="Buscar membro"><select id="filtroPlano" aria-label="Filtrar por plano"><option value="todos">Todos os planos</option><option value="gratis">Grátis</option><option value="completo">Completo</option><option value="admin">Admin</option></select><button class="btn peq" type="button" data-exportar-acessos>Exportar CSV</button><button class="btn peq" type="button" data-recarregar-acessos>Atualizar</button></div>
          <div id="tabelaAcessos"><p class="muted">Carregando…</p></div>
        </div></div>
      </div>
    </div></section>`;
  }
  async function carregarAcessos() {
    const token = await tokenValido();
    if (!token) { location.hash = '#/entrar?voltar=painel'; return; }
    const [a, m] = await Promise.allSettled([sbFetch('/rest/v1/acessos?select=*&order=atualizado_em.desc', { token }), rpc('listar_membros', token)]);
    PAINEL.lista = a.status === 'fulfilled' ? (a.value || []) : []; PAINEL.erro = a.status === 'rejected' ? a.reason.message : '';
    PAINEL.membros = m.status === 'fulfilled' && Array.isArray(m.value) ? m.value : []; PAINEL.erroMembros = m.status === 'rejected' ? m.reason.message : '';
    desenharAcessos();
  }
  function desenharAcessos() {
    const el = $('#tabelaAcessos');
    if (!el) return;
    const l = PAINEL.lista;
    const ms = PAINEL.membros;
    const hoje = hojeIso();
    const em7 = somaDias(7);
    const ha7 = somaDias(-7);
    const ativos = l.filter((a) => !a.valido_ate || a.valido_ate >= hoje);
    const st = $('#painelStats');
    if (st) st.innerHTML = [[ms.length, 'membros com conta'], [ms.filter((m) => m.admin || m.completo).length, 'com acesso completo'], [ms.filter((m) => !m.admin && !m.completo).length, 'no plano grátis'], [ms.filter((m) => String(m.criado_em || '').slice(0, 10) >= ha7).length, 'novos em 7 dias'], [l.filter((a) => a.valido_ate && a.valido_ate >= hoje && a.valido_ate <= em7).length, 'acessos vencem em 7 dias']]
      .map(([n, t]) => `<div><b>${n}</b><small>${t}</small></div>`).join('');
    $$('[data-vista]').forEach((b) => { const on = b.dataset.vista === PAINEL.vista; b.classList.toggle('ativo', on); b.setAttribute('aria-selected', String(on)); });
    const fp = $('#filtroPlano');
    if (fp) { fp.hidden = PAINEL.vista !== 'membros'; fp.value = PAINEL.filtro; }
    const q = norm(($('#buscaAcesso') || {}).value || '');
    if (PAINEL.vista === 'membros') {
      if (PAINEL.erroMembros) { el.innerHTML = `<p class="aviso">Não consegui carregar os membros: ${esc(PAINEL.erroMembros)}</p>`; return; }
      const f = PAINEL.filtro;
      const vis = ms.filter((m) => (f === 'todos' || planoMembro(m) === f) && (!q || norm(`${m.nome || ''} ${m.email} ${m.origem ? nomeOrigem(m.origem) : ''}`).includes(q)));
      if (!vis.length) { el.innerHTML = `<p class="muted">${ms.length ? 'Nenhum membro encontrado com esse filtro.' : 'Ninguém criou conta ainda.'}</p>`; return; }
      el.innerHTML = `<div class="tabela-acessos" role="table">${vis.map((m) => {
        const pl = planoMembro(m);
        const chip = { admin: '<span class="chip-plano admin">Admin</span>', completo: '<span class="chip-plano completo">Completo</span>', gratis: '<span class="chip-plano gratis">Grátis</span>' }[pl];
        const det = pl === 'completo' ? `${esc(nomeOrigem(m.origem))} · ${esc(validadeBR(m.valido_ate))}` : (pl === 'gratis' && m.origem ? `completo venceu em ${fmtData(m.valido_ate)}` : '');
        return `<div class="linha-acesso" role="row">
          <div class="la-email">${m.nome ? `<b>${esc(m.nome)}</b><span class="mono la-mail">${esc(m.email)}</span>` : `<b class="mono">${esc(m.email)}</b>`}<small>Conta desde ${fmtData(m.criado_em)} · ${m.ultimo_acesso ? 'último acesso em ' + fmtData(m.ultimo_acesso) : 'ainda não entrou'}</small></div>
          <div class="la-validade">${chip}${det ? `<small>${det}</small>` : ''}</div>
          <div class="la-acoes">${pl === 'admin' ? '' : `<button class="btn peq" type="button" data-liberar-membro="${esc(m.email)}">${m.origem ? 'Editar acesso' : 'Liberar completo'}</button><button class="btn peq" type="button" data-senha-membro="${esc(m.email)}">Nova senha</button>`}</div>
        </div>`;
      }).join('')}</div><p class="nota">${vis.length} de ${ms.length} membro(s).</p>`;
      return;
    }
    if (PAINEL.erro) { el.innerHTML = `<p class="aviso">${esc(PAINEL.erro)}</p>`; return; }
    const comConta = new Set(ms.map((m) => m.email));
    const vis = l.filter((a) => !q || norm(`${a.email} ${nomeOrigem(a.origem)} ${a.observacao || ''}`).includes(q));
    if (!vis.length) { el.innerHTML = `<p class="muted">${l.length ? 'Nenhum acesso encontrado nessa busca.' : 'Nenhum acesso liberado ainda. Use o formulário ao lado.'}</p>`; return; }
    el.innerHTML = `<div class="tabela-acessos" role="table">${vis.map((a) => {
      const ativo = !a.valido_ate || a.valido_ate >= hoje;
      const vence = ativo && a.valido_ate && a.valido_ate <= em7;
      const semConta = !PAINEL.erroMembros && !comConta.has(a.email);
      return `<div class="linha-acesso" role="row">
        <div class="la-email"><b class="mono">${esc(a.email)}</b><small>${esc(nomeOrigem(a.origem))}${a.observacao ? ' · ' + esc(a.observacao) : ''}${semConta ? ' · ainda sem conta' : ''}</small></div>
        <div class="la-validade"><span class="chip-status ${ativo ? (vence ? 'vence' : 'ativo') : 'vencido'}">${ativo ? (vence ? 'Vence logo' : 'Ativo') : 'Vencido'}</span><small>${esc(validadeBR(a.valido_ate))}</small></div>
        <div class="la-acoes"><button class="btn peq" type="button" data-editar-acesso="${esc(a.email)}">Editar</button><button class="btn peq" type="button" data-remover-acesso="${esc(a.email)}">Remover</button></div>
      </div>`;
    }).join('')}</div><p class="nota">${vis.length} de ${l.length} acesso(s) liberado(s).</p>`;
  }
  function trocarVista(v) { PAINEL.vista = v === 'acessos' ? 'acessos' : 'membros'; desenharAcessos(); }
  function editarAcesso(email) {
    const a = PAINEL.lista.find((x) => x.email === email);
    const f = $('#formAcesso');
    if (!a || !f) return;
    PAINEL.editando = email;
    f.emails.value = a.email; f.emails.readOnly = true;
    f.origem.value = a.origem; f.valido_ate.value = a.valido_ate || ''; f.observacao.value = a.observacao || '';
    $('#formAcessoTitulo').textContent = 'Editar acesso';
    $('[data-cancelar-edicao]').hidden = false;
    f.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function liberarMembro(email) {
    if (PAINEL.lista.some((x) => x.email === email)) { editarAcesso(email); return; }
    const f = $('#formAcesso');
    if (!f) return;
    limparFormAcesso();
    f.emails.value = email;
    f.scrollIntoView({ behavior: 'smooth', block: 'start' });
    f.origem.focus();
  }
  function senhaMembro(email) {
    const f = $('#formSenha');
    if (!f) return;
    f.email.value = email; f.senha.value = '';
    const st = $('#senhaStatus'); if (st) { st.textContent = ''; st.classList.remove('ok'); }
    f.scrollIntoView({ behavior: 'smooth', block: 'start' });
    f.senha.focus();
  }
  function gerarSenha() {
    const c = 'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const r = crypto.getRandomValues(new Uint32Array(12));
    return Array.from(r, (x) => c[x % c.length]).join('');
  }
  function limparFormAcesso() {
    const f = $('#formAcesso');
    if (!f) return;
    PAINEL.editando = '';
    f.reset(); f.emails.readOnly = false;
    $('#formAcessoTitulo').textContent = 'Liberar acesso completo';
    $('[data-cancelar-edicao]').hidden = true;
  }
  function ligarPainel() {
    const f = $('#formAcesso');
    if (!f) return;
    carregarAcessos();
    f.origem.addEventListener('change', () => { if (f.valido_ate.value) return; const m = MESES_ORIGEM[f.origem.value]; if (m) f.valido_ate.value = somaMeses(m); else if (f.origem.value === 'cortesia') f.valido_ate.value = somaDias(7); });
    $$('[data-meses]').forEach((b) => b.addEventListener('click', () => { const n = Number(b.dataset.meses); f.valido_ate.value = n ? somaMeses(n) : ''; }));
    $$('[data-dias]').forEach((b) => b.addEventListener('click', () => { f.valido_ate.value = somaDias(Number(b.dataset.dias) || 7); }));
    const busca = $('#buscaAcesso');
    if (busca) busca.addEventListener('input', desenharAcessos);
    const fp = $('#filtroPlano');
    if (fp) fp.addEventListener('change', () => { PAINEL.filtro = fp.value; desenharAcessos(); });
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const st = $('#acessoStatus');
      const emails = [...new Set(f.emails.value.split(/[\s,;]+/).map((x) => x.trim().toLowerCase()).filter(Boolean))];
      const ruins = emails.filter((x) => !emailOk(x));
      if (!emails.length || ruins.length) { st.textContent = ruins.length ? `Confira: ${ruins.join(', ')}` : 'Informe pelo menos um e-mail.'; return; }
      const token = await tokenValido();
      if (!token) { location.hash = '#/entrar?voltar=painel'; return; }
      const corpo = emails.map((email) => ({ email, origem: f.origem.value, valido_ate: f.valido_ate.value || null, observacao: f.observacao.value.trim() || null }));
      const btn = f.querySelector('button[type=submit]');
      btn.disabled = true;
      try {
        await sbFetch('/rest/v1/acessos?on_conflict=email', { metodo: 'POST', corpo, token, prefer: 'resolution=merge-duplicates,return=minimal' });
        toast(emails.length === 1 ? 'Acesso salvo.' : `${emails.length} acessos salvos.`);
        st.textContent = '';
        limparFormAcesso();
        await carregarAcessos();
      } catch (err) { st.textContent = err.message; } finally { btn.disabled = false; }
    });
    const fs = $('#formSenha');
    if (fs) fs.addEventListener('submit', async (e) => {
      e.preventDefault();
      const st = $('#senhaStatus');
      st.classList.remove('ok');
      const email = fs.email.value.trim().toLowerCase();
      const senha = fs.senha.value;
      if (!emailOk(email)) { st.textContent = 'Confira o e-mail.'; return; }
      if (senha.length < 8) { st.textContent = 'Use pelo menos 8 caracteres.'; return; }
      const token = await tokenValido();
      if (!token) { location.hash = '#/entrar?voltar=painel'; return; }
      const btn = fs.querySelector('button[type=submit]');
      btn.disabled = true;
      try {
        const ok = await sbFetch('/rest/v1/rpc/admin_definir_senha', { metodo: 'POST', corpo: { alvo: email, nova_senha: senha }, token });
        if (!ok) { st.textContent = `Não existe conta com ${email}. A pessoa precisa criar a conta primeiro.`; return; }
        st.textContent = `Senha de ${email} trocada. Mande a senha nova para a pessoa.`;
        st.classList.add('ok');
        toast('Senha trocada.');
      } catch (err) { st.textContent = err.message; } finally { btn.disabled = false; }
    });
  }
  async function removerAcesso(email) {
    if (!confirm(`Remover o acesso completo de ${email}? A pessoa volta para o plano grátis.`)) return;
    const token = await tokenValido();
    if (!token) { location.hash = '#/entrar?voltar=painel'; return; }
    try { await sbFetch('/rest/v1/acessos?email=eq.' + encodeURIComponent(email), { metodo: 'DELETE', token }); toast('Acesso removido.'); if (PAINEL.editando === email) limparFormAcesso(); await carregarAcessos(); }
    catch (err) { toast(err.message); }
  }
  function exportarAcessos() {
    const cel = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const membros = PAINEL.vista === 'membros';
    const nomePlano = { admin: 'Admin', completo: 'Completo', gratis: 'Grátis' };
    const linhas = membros
      ? [['nome', 'email', 'plano', 'origem', 'valido_ate', 'conta_desde', 'ultimo_acesso']].concat(PAINEL.membros.map((m) => [m.nome || '', m.email, nomePlano[planoMembro(m)], m.origem ? nomeOrigem(m.origem) : '', m.valido_ate || '', String(m.criado_em || '').slice(0, 10), String(m.ultimo_acesso || '').slice(0, 10)]))
      : [['email', 'origem', 'valido_ate', 'observacao', 'liberado_por', 'atualizado_em']].concat(PAINEL.lista.map((a) => [a.email, nomeOrigem(a.origem), a.valido_ate || '', a.observacao || '', a.liberado_por || '', a.atualizado_em || '']));
    const blob = new Blob(['﻿' + linhas.map((l) => l.map(cel).join(';')).join('\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = `${membros ? 'membros' : 'acessos'}-central-${hojeIso()}.csv`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  // ---------------------------------------------------------------- meus projetos
  const TIPOS_PROJETO = [
    ['direct-response', 'Oferta de direct response', 'direct-response', '◆', 'Da mineração à escala: avatar, oferta, VSL, funil, criativos e tráfego.'],
    ['conteudo', 'Produção de conteúdo', 'conteudo-e-youtube', '✎', 'Pauta, roteiros, vídeos, cortes e calendário que viram audiência e venda.'],
    ['ecommerce', 'E-commerce e TikTok Shop', 'ecommerce', '▣', 'Produto vencedor, página, criativos, margem e escala da loja.'],
    ['app', 'App, SaaS ou área de membros', 'apps-e-saas', '◫', 'Seu método como app, assinatura ou área de membros estilo Netflix.'],
    ['produto', 'Produto digital', 'produto-digital', '▤', 'Ebook, curso, bônus e entregáveis que cumprem a promessa.'],
    ['trafego', 'Tráfego e tracking', 'trafego-e-tracking', '◎', 'Medição confiável, campanhas no Meta, Google e TikTok e leitura semanal.'],
    ['funil', 'Funil de vendas', 'funil-de-vendas', '⌁', 'Arquitetura, páginas, checkout, WhatsApp e pós-venda.'],
    ['operacao-ia', 'Operação com IA', 'claude-code-para-marketing', '◉', 'Equipe de agentes, comandos e rotinas no Claude Code.'],
  ];
  const tipoProjeto = (id) => TIPOS_PROJETO.find((x) => x[0] === id) || TIPOS_PROJETO[0];
  const projetos = () => store.get('ta-projetos', []).filter((x) => x && typeof x === 'object' && x.id);
  function salvarProjetos(lista) { store.set('ta-projetos', lista); atualizarChipProjeto(); }
  const idAtivo = () => { const v = store.get('ta-projeto-ativo', ''); return typeof v === 'string' ? v : ''; };
  const projetoAtivo = () => projetos().find((x) => x.id === idAtivo()) || null;
  function ativarProjeto(id) { store.set('ta-projeto-ativo', id); atualizarChipProjeto(); }
  function atualizarProjeto(id, fn) { const l = projetos(); const pr = l.find((x) => x.id === id); if (pr) { fn(pr); pr.atualizadoEm = new Date().toISOString().slice(0, 10); salvarProjetos(l); } return pr; }
  function criarProjeto(nome, tipoId) {
    const tp = tipoProjeto(tipoId);
    const l = projetos();
    const antigo = store.get('ta-perfil', {});
    const pr = { id: 'p' + Date.now().toString(36), nome: String(nome || tp[1]).slice(0, 80), tipo: tp[0], jornada: tp[2], dados: l.length ? {} : Object.assign({}, antigo), progresso: [], notas: '', criadoEm: new Date().toISOString().slice(0, 10) };
    l.unshift(pr);
    salvarProjetos(l);
    ativarProjeto(pr.id);
    return pr;
  }
  function atualizarChipProjeto() {
    const c = $('#chipProjeto');
    if (!c) return;
    const pa = projetoAtivo();
    c.hidden = !pa;
    if (pa) { c.href = `#/projeto/${pa.id}`; c.innerHTML = `${I.pasta}<span>${esc(pa.nome)}</span>`; c.title = 'Projeto ativo: os prompts usam os dados dele'; }
  }
  function progressoProjeto(pr) {
    const j = jornadas().find((x) => x.id === pr.jornada);
    const n = j ? j.passos.length : 0;
    const feitos = (pr.progresso || []).filter((i) => Number.isInteger(i) && i < n);
    const prox = j ? j.passos.findIndex((_, i) => !feitos.includes(i)) : -1;
    return { j, n, feitos, prox, pct: Math.round((feitos.length / Math.max(n, 1)) * 100) };
  }
  function paginaProjetos(p) {
    const lista = projetos();
    const ativo = idAtivo();
    const novo = p.get('novo') || '';
    return `<section class="hero hero-premium" style="padding-bottom:10px"><div class="hero-fundo" aria-hidden="true"><span class="hero-glow"></span>${TRI}</div><div class="wrap">
        <span class="colchete">Meus projetos</span>
        <h1 class="titulo-premium" style="font-size:clamp(40px,6vw,76px)">Do caminho<br>ao <em class="neon-it">resultado.</em></h1>
        <p class="lead">Crie um projeto para cada oferta, canal de conteúdo, loja ou app. A Central monta a sequência de passos, guarda o progresso e preenche os prompts com os dados do projeto ativo.</p>
      </div></section>
      <div class="wrap" style="position:relative;z-index:1;padding-bottom:40px">
        <form class="painel novo-projeto" id="formProjeto"><div class="corpo">
          <span class="colchete">Novo projeto</span>
          <div class="linha-form">
            <label>Nome<input name="nome" required maxlength="80" placeholder="Ex.: Curso de confeitaria · lançamento de março"></label>
            <label>Tipo<select name="tipo">${TIPOS_PROJETO.map(([id, nome]) => `<option value="${id}" ${id === novo ? 'selected' : ''}>${esc(nome)}</option>`).join('')}</select></label>
            <button class="btn vermelho grande" type="submit">Criar projeto</button>
          </div>
        </div></form>
        ${lista.length ? `<div class="grid projetos">${lista.map((pr) => {
          const tp = tipoProjeto(pr.tipo);
          const g = progressoProjeto(pr);
          return `<article class="card projeto-card ${pr.id === ativo ? 'ativo' : ''}">
            <div class="topo-card">${selo(tp[1], pr.id === ativo ? 'cheio' : 'cinza')}${pr.id === ativo ? '<span class="chip-plano gratis">Ativo</span>' : ''}</div>
            <h3 class="card-t"><a href="#/projeto/${esc(pr.id)}">${esc(pr.nome)}</a></h3>
            <div class="barra-progresso"><span style="width:${g.pct}%"></span></div>
            <p class="desc">${g.feitos.length} de ${g.n} passos${g.prox >= 0 && g.j ? ` · próximo: ${esc(g.j.passos[g.prox].titulo)}` : g.n ? ' · caminho concluído' : ''}</p>
          </article>`;
        }).join('')}</div>` : `<div class="vazio"><p class="h3">Nenhum projeto ainda</p><p>Crie o primeiro acima. Os dados ficam salvos neste navegador${planosAtivos() ? ' e na sua conta' : ''}.</p></div>`}
      </div>`;
  }
  function paginaProjeto(id) {
    const pr = projetos().find((x) => x.id === id);
    if (!pr) return '<div class="wrap" style="padding:60px 0"><div class="vazio"><p class="h3">Projeto não encontrado</p><p><a href="#/projetos" style="color:var(--neon)">Ver meus projetos</a></p></div></div>';
    const tp = tipoProjeto(pr.tipo);
    const g = progressoProjeto(pr);
    const ativo = pr.id === idAtivo();
    const dados = pr.dados || {};
    const preenchidos = PERFIL.filter(([k]) => (dados[k] || '').trim()).length;
    const prox = g.prox >= 0 && g.j ? g.j.passos[g.prox] : null;
    const itProx = prox && prox.principal ? S.byId.get(prox.principal) : null;
    return `<section class="hero hero-premium" style="padding-bottom:12px"><div class="hero-fundo" aria-hidden="true"><span class="hero-glow"></span>${TRI}</div><div class="wrap">
        <nav class="trilha" aria-label="Trilha"><a href="#/projetos">Meus projetos</a><i>/</i><span>${esc(pr.nome)}</span></nav>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">${selo(tp[1], 'cheio')}${ativo ? '<span class="chip-plano gratis">Projeto ativo</span>' : ''}</div>
        <h1 class="titulo-premium" style="font-size:clamp(34px,5vw,64px);margin:12px 0">${esc(pr.nome)}</h1>
        <div class="barra-progresso" role="progressbar" aria-valuenow="${g.pct}" aria-valuemin="0" aria-valuemax="100"><span style="width:${g.pct}%"></span></div>
        <p class="nota">${g.feitos.length} de ${g.n} passos · dados do projeto ${preenchidos}/${PERFIL.length}</p>
        <div class="acoes-prompt">
          ${ativo ? '' : `<button class="btn vermelho" data-ativar-projeto="${esc(pr.id)}">Tornar projeto ativo</button>`}
          <a class="btn contorno" href="#/jornada/${esc(pr.jornada)}">Ver a jornada completa</a>
          <button class="btn fantasma" data-exportar-projeto="${esc(pr.id)}">${I.baixar} Baixar projeto.md</button>
          <button class="btn fantasma" data-excluir-projeto="${esc(pr.id)}">Excluir</button>
        </div>
      </div></section>
      <div class="wrap jornada" style="position:relative;z-index:1">
        ${prox ? `<div class="painel proximo-passo"><div class="corpo">
          <span class="colchete">Próximo passo</span>
          <h2 class="h2" style="margin:8px 0 6px">${esc(prox.titulo)}</h2>
          <p class="muted" style="margin:0 0 12px">${esc(prox.objetivo || '')}</p>
          ${itProx ? `<a class="btn vermelho grande" href="${urlItem(itProx)}">Abrir: ${esc(itProx.title)}</a>` : ''}
          ${ativo ? '' : '<p class="nota">Torne este projeto ativo para os prompts virem preenchidos com os dados dele.</p>'}
        </div></div>` : (g.n ? '<div class="aviso" style="border-color:var(--verde);color:var(--verde)">Caminho concluído. Hora de ler os resultados e rodar o próximo ciclo.</div>' : '')}
        ${g.j ? g.j.passos.map((ps, i) => {
          const it = ps.principal ? S.byId.get(ps.principal) : null;
          const ok = g.feitos.includes(i);
          return `<article class="passo ${ok ? 'feito' : ''}">
            <div class="num">${String(i + 1).padStart(2, '0')}</div>
            <div class="conteudo-passo">
              <div class="passo-topo"><h3 class="h3">${esc(ps.titulo)}</h3>
                <label class="check"><input type="checkbox" data-passo="${i}" data-projeto="${esc(pr.id)}" ${ok ? 'checked' : ''}> Concluído</label></div>
              <p class="muted" style="margin:4px 0 10px">${esc(ps.objetivo || '')}</p>
              ${it ? `<a class="tag-x" href="${urlItem(it)}">${esc(tipo(it.type).singular)} · ${esc(it.title)}</a>` : ''}
              <dl class="meta" style="margin-top:10px"><dt>Entrega</dt><dd>${esc(ps.entrega || '')}</dd></dl>
            </div>
          </article>`;
        }).join('') : ''}
        <div class="painel" style="margin-top:20px"><header><span class="colchete">Dados do projeto</span><span class="direita"><span class="muted" id="projStatus">${preenchidos} de ${PERFIL.length}</span></span></header><div class="corpo">
          <p class="nota" style="margin-top:0">Estes dados preenchem automaticamente os campos dos prompts quando este é o projeto ativo.</p>
          <form class="form" id="formProjetoDados" data-projeto="${esc(pr.id)}">
            ${PERFIL.map(([k, l, ph]) => {
              const longo = ['avatar', 'mecanismo', 'provas', 'objecoes'].includes(k);
              return `<label>${esc(l)}${longo ? `<textarea name="${k}" rows="3" style="min-height:84px;font-family:var(--f-texto)" placeholder="${esc(ph)}">${esc(dados[k] || '')}</textarea>`
                : `<input name="${k}" value="${esc(dados[k] || '')}" placeholder="${esc(ph)}" autocomplete="off">`}</label>`;
            }).join('')}
          </form>
        </div></div>
        <div class="painel" style="margin-top:16px"><header><span class="colchete">Notas e entregas</span></header><div class="corpo">
          <textarea id="projNotas" data-projeto="${esc(pr.id)}" rows="6" style="width:100%;min-height:140px" placeholder="Links dos documentos, decisões, números da semana, o que testar a seguir…">${esc(pr.notas || '')}</textarea>
        </div></div>
      </div>`;
  }
  function projetoMd(pr) {
    const tp = tipoProjeto(pr.tipo);
    const g = progressoProjeto(pr);
    const d = pr.dados || {};
    return `# ${pr.nome}\n\nTipo: ${tp[1]}\n\n## Dados do projeto\n\n${PERFIL.map(([k, l]) => `- **${l}:** ${(d[k] || '').trim() || '—'}`).join('\n')}\n\n## Caminho\n\n${g.j ? g.j.passos.map((ps, i) => `- [${g.feitos.includes(i) ? 'x' : ' '}] ${ps.titulo}`).join('\n') : '—'}\n\n## Notas\n\n${pr.notas || '—'}\n\nGerado na Central de IA Trip Angle. Coloque em \`.claude/projeto.md\` e peça ao Claude para ler antes de cada tarefa.\n`;
  }
  function ligarProjetos(caminho) {
    const f = $('#formProjeto');
    if (f) f.addEventListener('submit', (e) => { e.preventDefault(); const pr = criarProjeto(f.nome.value.trim(), f.tipo.value); toast('Projeto criado e ativado'); location.hash = `#/projeto/${pr.id}`; });
    const fd = $('#formProjetoDados');
    if (fd) fd.addEventListener('input', () => {
      const v = {}; PERFIL.forEach(([k]) => { v[k] = fd[k].value; });
      atualizarProjeto(fd.dataset.projeto, (pr) => { pr.dados = v; });
      const st = $('#projStatus'); if (st) st.textContent = `${PERFIL.filter(([k]) => (v[k] || '').trim()).length} de ${PERFIL.length} · salvo`;
    });
    const nt = $('#projNotas');
    if (nt) { let tm; nt.addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(() => atualizarProjeto(nt.dataset.projeto, (pr) => { pr.notas = nt.value; }), 400); }); }
  }

  // ---------------------------------------------------------------- academia de IA
  const academia = () => (S.cat && S.cat.academia) || { modulos: [] };
  const linhaItem = (it) => `<a class="item-aprenda" href="${urlItem(it)}">${selo(it.type === 'sites' && it.category === 'aprender' ? 'Curso' : tipo(it.type).singular, 'cinza')}<span><b>${esc(it.title)}</b><small>${esc(it.description || '')}</small></span><span class="abrir">Abrir →</span></a>`;
  function paginaAcademia() {
    const a = academia();
    const mods = a.modulos || [];
    const feitos = progresso('academia', mods.length);
    const pct = Math.round((feitos.length / Math.max(mods.length, 1)) * 100);
    const plano = S.byId.get('prompts/ia/plano-de-estudos-de-ia');
    const avancado = ((a.avancado || {}).itens || []).map((id) => S.byId.get(id)).filter(Boolean);
    return `<section class="hero" style="padding-bottom:16px">${TRI}<div class="wrap">
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><span class="colchete">Academia de IA</span>${selo('Grátis · do zero ao avançado', 'cheio brilho')}</div>
        <h1 class="titulo" style="font-size:clamp(38px,6vw,72px);margin:12px 0 12px">Aprenda a usar <em>o melhor da IA</em></h1>
        <p class="lead">${esc(a.intro || '')}</p>
        <div class="barra-progresso" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><span style="width:${pct}%"></span></div>
        <p class="nota">${feitos.length} de ${mods.length} módulos concluídos · salvo neste navegador${a.atualizadoEm ? ` · materiais conferidos em ${fmtData(a.atualizadoEm)}` : ''}</p>
        <div class="acoes-prompt">${plano ? `<a class="btn vermelho" href="${urlItem(plano)}">Montar meu plano de estudos</a>` : ''}
          ${feitos.length ? '<button class="btn fantasma" data-jornada-reset="academia">Recomeçar</button>' : ''}</div>
        <div class="chips-cat quebra" style="display:flex;flex-wrap:wrap;margin-top:16px">${mods.map((m, i) => `<a href="#" data-ancora="m-${esc(m.id)}">${String(i + 1).padStart(2, '0')} · ${esc(m.titulo)}</a>`).join('')}</div>
      </div></section>
      <div class="wrap jornada" style="position:relative;z-index:1">
      ${mods.map((m, i) => {
        const ok = feitos.includes(i);
        const aprenda = (m.aprenda || []).map((id) => S.byId.get(id)).filter(Boolean);
        const use = (m.use || []).map((id) => S.byId.get(id)).filter(Boolean);
        const jor = m.jornada ? jornadas().find((j) => j.id === m.jornada) : null;
        return `<article class="passo ${ok ? 'feito' : ''}" id="m-${esc(m.id)}">
          <div class="num">${String(i + 1).padStart(2, '0')}</div>
          <div class="conteudo-passo">
            <div class="passo-topo"><h2 class="h3">${esc(m.titulo)}</h2>
              <label class="check"><input type="checkbox" data-passo="${i}" data-jornada="academia" ${ok ? 'checked' : ''}> Concluído</label></div>
            <p class="muted" style="margin:4px 0 6px">${esc(m.objetivo || '')}</p>
            <p class="nota" style="margin:0 0 12px">${selo(m.nivel || '', 'cinza')} ${m.tempo ? `<span class="mono muted">${esc(m.tempo)}</span>` : ''}</p>
            ${aprenda.length ? `<div class="lista-aprenda"><span class="rotulo">Aprenda</span>${aprenda.map(linhaItem).join('')}</div>` : ''}
            ${m.pratica ? `<dl class="meta" style="margin-top:12px"><dt>Pratique</dt><dd>${esc(m.pratica)}</dd></dl>` : ''}
            ${use.length || jor ? `<div class="apoio"><span class="rotulo">Use na Central</span>${use.map((u) => `<a class="tag-x" href="${urlItem(u)}">${esc(tipo(u.type).singular)} · ${esc(u.title)}</a>`).join('')}${jor ? `<a class="tag-x" href="#/jornada/${esc(jor.id)}">Jornada · ${esc(jor.titulo)}</a>` : ''}</div>` : ''}
          </div>
        </article>`;
      }).join('')}
      ${avancado.length ? `<section class="tendencia"><div class="cab"><div><span class="colchete">Depois dos 12 módulos</span><h2 class="h2">${esc((a.avancado || {}).titulo || 'Trilha avançada')}</h2></div></div>
        <div class="grid">${avancado.map(card).join('')}</div></section>` : ''}
      </div>${ctaBloco('Quer aprender <em>com a Trip Angle</em>?')}`;
  }

  // ---------------------------------------------------------------- em alta
  const emAlta = () => (S.cat && S.cat.emAlta && S.cat.emAlta.tendencias) || [];
  function tendenciaCard(t) {
    const n = (t.itens || []).filter((id) => S.byId.has(id)).length;
    return `<a class="kit jornada-card" href="#/em-alta?t=${encodeURIComponent(t.id)}">
      <div style="display:flex;gap:8px;align-items:center">${selo('Em alta', 'cheio brilho')}${t.segmento ? `<span class="mono muted" style="font-size:12px">${esc(t.segmento)}</span>` : ''}</div>
      <span class="ic-grande" aria-hidden="true">${esc(t.icone || '▲')}</span>
      <h3 class="h3">${esc(t.titulo)}</h3>
      <p>${esc(t.resumo || '')}</p>
      ${n ? `<span class="mono muted" style="font-size:12px">${n} ${n === 1 ? 'item' : 'itens'} para usar</span>` : ''}
    </a>`;
  }
  function paginaEmAlta() {
    const ea = (S.cat && S.cat.emAlta) || {};
    const ts = emAlta();
    return `<section class="hero" style="padding-bottom:10px">${TRI}<div class="wrap">
        <span class="colchete">Em alta</span>
        <h1 class="titulo" style="font-size:clamp(40px,6vw,76px)">O que está <em>em alta</em><br>no digital</h1>
        <p class="lead">Os assuntos que o mercado mais está buscando e testando agora, e o que usar da Central em cada um.${ea.atualizadoEm ? ` Atualizado em ${fmtData(ea.atualizadoEm)}.` : ''}</p>
        ${ts.length ? `<div class="chips-cat quebra" style="display:flex;flex-wrap:wrap;margin-top:18px">${ts.map((t) => `<a href="#" data-ancora="t-${esc(t.id)}">${esc(t.icone || '▲')} ${esc(t.titulo)}</a>`).join('')}</div>` : ''}
      </div></section>
      <div class="wrap" style="position:relative;z-index:1;padding-bottom:40px">
        ${ts.length ? ts.map((t, n) => {
          const itens = (t.itens || []).map((id) => S.byId.get(id)).filter(Boolean);
          const fontes = (t.fontes || []).map(urlSegura).filter(Boolean);
          return `<section class="tendencia" id="t-${esc(t.id)}">
            <div class="cab"><div><span class="colchete">#${n + 1}${t.segmento ? ' · ' + esc(t.segmento) : ''}</span><h2 class="h2">${esc(t.titulo)}</h2>
              <p>${esc(t.resumo || '')}</p>
              ${t.porque ? `<p class="nota"><b>Por que agora:</b> ${esc(t.porque)}</p>` : ''}
              ${t.comoUsar ? `<p class="nota"><b>Como usar a Central:</b> ${esc(t.comoUsar)}</p>` : ''}</div></div>
            ${itens.length ? `<div class="grid">${itens.map(card).join('')}</div>` : ''}
            ${fontes.length ? `<p class="nota fontes-t">Fontes: ${fontes.map((u) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(u.replace(/^https?:\/\/(www\.)?/, '').split('/')[0])}</a>`).join(' · ')}</p>` : ''}
          </section>`;
        }).join('') : '<div class="vazio"><p class="h3">Nada por aqui ainda</p></div>'}
      </div>${ctaBloco('Quer ver isso <em>funcionando</em>?')}`;
  }

  function paginaInicio() {
    const h = hub();
    const tipos = (S.cat.types || []).filter((t) => t.count > 0);
    const destaques = ordenar(S.items.filter((i) => i.featured), 'destaque').slice(0, 8);
    const recentes = ordenar(S.items.filter((i) => !i.partOf), 'recentes').slice(0, 8);
    const kits = kitsLista().slice(0, 6);
    const cats = (S.cat.categories || []).filter((c) => c.count > 0);
    const prompts = ordenar(S.items.filter((i) => i.type === 'prompts'), 'destaque').slice(0, 6);
    return `
    <section class="hero hero-premium">
      <div class="hero-fundo" aria-hidden="true"><span class="hero-glow"></span>${TRI}</div>
      <div class="wrap hero-grid">
        <div class="hero-texto">
          <div class="hero-eyebrow"><span class="colchete">Central de IA Trip Angle</span></div>
          <h1 class="titulo-premium">A IA que trabalha<br>pelo seu <em class="neon-it">resultado.</em></h1>
          <p class="sub-mono">Prompts mestres · Agentes · Skills · Automações</p>
          <p class="lead">Direct response, produção de conteúdo, e-commerce e produto digital. Escolha o seu projeto e siga o caminho pronto: o prompt certo em cada etapa, as ferramentas que funcionam agora e a Academia para dominar a IA do zero ao avançado.</p>
          <div class="hero-ctas">
            ${planosAtivos() ? (sessao().logado ? '<a class="btn vermelho grande" href="#/projetos">Abrir meus projetos</a>' : '<a class="btn vermelho grande" href="#/entrar?criar=1">Criar conta grátis</a>') : '<a class="btn vermelho grande" href="#/projetos">Começar meu projeto</a>'}
            <a class="btn contorno grande" href="${planosAtivos() && !temCompleto() ? '#/planos' : '#/academia'}">${planosAtivos() && !temCompleto() ? 'Ver planos' : 'Abrir a Academia de IA'}</a>
          </div>
          <form class="hero-busca" id="heroBusca" role="search">
            ${I.busca}
            <input name="q" type="search" placeholder="Busque: VSL, Meta Ads, tracking, roteiro, loja, agente…" aria-label="Buscar no catálogo">
            <button class="btn vermelho" type="submit">Buscar</button>
          </form>
          <div class="hero-prova">
            <span><b>${S.cat.counts.total}</b> componentes</span><i></i>
            <span><b>${(academia().modulos || []).length}</b> módulos na Academia</span><i></i>
            <span><b>${jornadas().length}</b> jornadas guiadas</span>
          </div>
        </div>
        <div class="hero-foto">
          <div class="moldura"><img src="assets/brand/mentor.jpg" alt="Trip Angle" width="748" height="754" fetchpriority="high"></div>
          <a class="flutua f1" href="#/item/prompts/copy/vsl-do-zero"><small>Prompt mestre</small><b>VSL do zero</b></a>
          <a class="flutua f2" href="#/academia"><small>Academia de IA</small><b>12 módulos</b></a>
          <a class="flutua f3" href="#/jornada/claude-code-para-marketing"><small>Agentes</small><b>Claude Code · Codex</b></a>
          <span class="assinatura">Trip Angle</span>
        </div>
      </div>
      <div class="wrap">
        <div class="numeros">
          <a href="#/explorar"><b>${S.cat.counts.total}</b><small><span class="ponto"></span>Componentes</small></a>
          ${tipos.filter((t) => ['prompts', 'skills', 'agents', 'mcps', 'repos', 'sites'].includes(t.id)).map((t) => `<a href="#/explorar?tipo=${t.id}"><b>${t.count}</b><small>${esc(t.label)}</small></a>`).join('')}
          <a href="#/kits"><b>${(S.cat.bundles || []).length + (S.cat.collections || []).length}</b><small>Kits</small></a>
        </div>
      </div>
    </section>

    <section class="bloco"><div class="wrap">
      <div class="cab"><div><span class="colchete">Para qual projeto?</span><h2 class="h2">Escolha o projeto, <em class="neon-it">a Central entrega o caminho</em></h2>
        <p>Cada tipo de projeto tem a sua sequência de passos, os prompts certos em cada etapa e os seus dados preenchendo tudo automaticamente.</p></div>
        <a class="btn vermelho" href="#/projetos">Criar meu projeto</a></div>
      <div class="grid tipos-projeto">${TIPOS_PROJETO.map(([id, nome, , icone, frase]) => `<a class="tipo-card" href="#/projetos?novo=${id}"><span class="ic">${esc(icone)}</span><b>${esc(nome)}</b><small>${esc(frase)}</small><span class="abrir">Começar →</span></a>`).join('')}</div>
    </div></section>

    <section class="bloco"><div class="wrap"><div class="faixa-ias">
      <div><span class="colchete">Como usar</span><h2 class="h2">Funciona na IA que <em class="neon-it">você já usa.</em></h2>
        <p class="muted">Preencha, copie e cole. Escolha a sua IA e veja o passo a passo com exemplo.</p></div>
      <div class="ias-chips">${IAS.map((x) => `<a href="#/como-usar?ia=${x.id}"><span class="ia-sigla">${esc(x.sigla)}</span>${esc(x.nome)}</a>`).join('')}</div>
    </div></div></section>

    ${planosAtivos() && !temCompleto() && menorMensal() ? `<section class="bloco"><div class="wrap"><div class="faixa-planos">
      <div><span class="colchete">Acesso completo</span><h2 class="h2">Domine a IA antes do <em class="neon-it">seu concorrente.</em></h2>
        <p class="muted">O arsenal completo organizado por projeto e atualizado toda semana, a partir de ${brl(menorMensal())}/mês. Ou libere pelo seu programa Trip Angle.</p>
        ${chipsArsenal()}</div>
      <div class="acoes-prompt"><a class="btn vermelho grande" href="#/planos">Ver planos</a><a class="btn contorno grande" href="#/planos?ver=alunos">Já sou aluno</a></div>
    </div></div></section>` : ''}

    <section class="bloco"><div class="wrap">
      <div class="cab"><div><span class="colchete">Começo rápido</span><h2 class="h2">Um comando, <em>tudo instalado</em></h2>
        <p>Rode na pasta do projeto. Precisa só do Python 3 e do Claude Code. Depois é abrir o Claude ali mesmo.</p></div>
        <a class="btn" href="#/como-usar">Guia completo</a></div>
      <div class="terminal"><div class="barra"><i></i><i></i><i></i><span>terminal</span></div>
        ${blocoCmd(`${pyCmd()}`)}
        ${destaques[0] ? blocoCmd(cmdItem(destaques.find((d) => d.type === 'skills') || destaques[0])) : ''}
        ${blocoCmd(`${pyCmd()} --search "meta ads"`)}
      </div>
    </div></section>

    ${(academia().modulos || []).length ? `<section class="bloco"><div class="wrap">
      <div class="cab"><div><span class="colchete">Academia de IA</span><h2 class="h2">Aprenda a usar <em>o melhor da IA</em></h2>
        <p>${academia().modulos.length} módulos do zero ao avançado, com cursos grátis (português primeiro), prática de marketing e os prompts da Central para aplicar.</p></div>
        <a class="btn vermelho" href="#/academia">Abrir a Academia</a></div>
      <div class="grid kits">${academia().modulos.slice(0, 6).map((m, i) => `<a class="kit jornada-card" href="#/academia?m=${encodeURIComponent(m.id)}">
          <div style="display:flex;gap:8px;align-items:center">${selo('Módulo ' + String(i + 1).padStart(2, '0'), 'cheio')}<span class="mono muted" style="font-size:12px">${esc(m.nivel || '')} · ${esc(m.tempo || '')}</span></div>
          <h3 class="h3">${esc(m.titulo)}</h3><p>${esc(m.objetivo || '')}</p></a>`).join('')}</div>
    </div></section>` : ''}

    ${emAlta().length ? `<section class="bloco"><div class="wrap">
      <div class="cab"><div><span class="colchete">Em alta agora</span><h2 class="h2">O que o mercado <em>está buscando</em></h2>
        <p>Os assuntos mais quentes do digital e o que usar da Central em cada um.</p></div>
        <a class="btn vermelho" href="#/em-alta">Ver tudo em alta</a></div>
      <div class="grid kits">${emAlta().slice(0, 6).map(tendenciaCard).join('')}</div>
    </div></section>` : ''}

    ${jornadas().length ? `<section class="bloco"><div class="wrap">
      <div class="cab"><div><span class="colchete">Comece aqui</span><h2 class="h2">Qual é o seu <em>objetivo</em>?</h2>
        <p>Cada jornada mostra a sequência certa: o prompt de cada passo, o que usar de apoio e o que levar para o passo seguinte.</p></div>
        <a class="btn" href="#/jornadas">Ver jornadas</a></div>
      <div class="grid kits">${jornadas().map(jornadaCard).join('')}</div>
    </div></section>` : ''}

    ${prompts.length ? `<section class="bloco"><div class="wrap">
      <div class="cab"><div><span class="colchete">Biblioteca de prompts</span><h2 class="h2">O prompt certo para <em>cada etapa</em></h2>
        <p>Espionagem, avatar, oferta, copy, criativos e formatos. Preencha os campos e abra no Claude ou no ChatGPT.</p></div>
        <a class="btn vermelho" href="#/prompts">Abrir a biblioteca</a></div>
      <div class="grid">${prompts.map(card).join('')}</div>
    </div></section>` : ''}

    ${kits.length ? `<section class="bloco"><div class="wrap">
      <div class="cab"><div><span class="colchete">Kits prontos</span><h2 class="h2">Instale uma <em>área inteira</em></h2>
        <p>Cada kit é um plugin do Claude Code com as skills, agentes e comandos de uma área. Instala pelo marketplace; para receber as novidades, ligue a atualização automática (veja abaixo).</p></div>
        <a class="btn" href="#/kits">Ver todos</a></div>
      <div class="grid kits">${kits.map(kitCard).join('')}</div>
    </div></section>` : ''}

    ${destaques.length ? `<section class="bloco"><div class="wrap">
      <div class="cab"><div><span class="colchete">Destaques</span><h2 class="h2">Testados na <em>operação</em></h2></div>
        <a class="btn" href="#/explorar">Explorar tudo</a></div>
      <div class="grid">${destaques.map(card).join('')}</div>
    </div></section>` : ''}

    <section class="bloco"><div class="wrap">
      <div class="cab"><div><span class="colchete">Categorias</span><h2 class="h2">Por <em>área</em> do digital</h2></div></div>
      <div class="grid cats">${cats.map((c) => `<a class="cat-card" href="#/explorar?cat=${c.id}"><span class="ic">${esc(c.icon || '•')}</span><span><b>${esc(c.label)}</b><small>${c.count} componente${c.count > 1 ? 's' : ''}</small></span></a>`).join('')}</div>
    </div></section>

    ${ctaBloco()}

    <section class="bloco"><div class="wrap">
      <div class="cab"><div><span class="colchete">Novidades</span><h2 class="h2">Adicionados <em>recentemente</em></h2></div></div>
      <div class="grid">${recentes.map(card).join('')}</div>
    </div></section>`;
  }

  function kitsLista() {
    const plugins = S.items.filter((i) => i.type === 'plugins').map((p) => ({
      nome: p.marketplaceName || p.pluginName || p.name, titulo: p.title, desc: p.description, plugin: p,
      skills: (p.children || []).filter((c) => c.startsWith('skills/')).length,
      agents: (p.children || []).filter((c) => c.startsWith('agents/')).length,
      commands: (p.children || []).filter((c) => c.startsWith('commands/')).length,
      link: urlItem(p), destaque: p.featured,
    }));
    const bundles = (S.cat.bundles || []).map((b) => ({
      nome: b.name, titulo: b.label, desc: catInfo(b.category).description || b.description, bundle: b,
      skills: b.skills, agents: b.agents, commands: b.commands, prompts: b.prompts || 0, frameworks: b.frameworks || 0, link: `#/explorar?cat=${b.category}`, destaque: false,
    }));
    const tot = (k) => k.skills + k.agents + k.commands + (k.prompts || 0) + (k.frameworks || 0);
    return plugins.sort((a, b) => b.destaque - a.destaque).concat(bundles.sort((a, b) => tot(b) - tot(a)));
  }

  function kitCard(k) {
    const inst = `/plugin install ${k.nome}@${mpNome()}`;
    return `<article class="kit">
      <div class="topo-card" style="display:flex;gap:8px;align-items:center">${selo(k.plugin ? 'Plugin' : 'Kit', k.destaque ? 'cheio brilho' : '')}<span class="mono muted" style="font-size:12px">${esc(k.nome)}</span></div>
      <h3 class="h3"><a href="${k.link}">${esc(k.titulo)}</a></h3>
      <p>${esc(k.desc || '')}</p>
      <div class="conta"><span><b>${k.skills}</b>skills</span><span><b>${k.agents}</b>agentes</span><span><b>${k.commands}</b>comandos</span>${k.prompts ? `<span><b>${k.prompts}</b>prompts</span>` : ''}${k.frameworks ? `<span><b>${k.frameworks}</b>frameworks</span>` : ''}</div>
      ${blocoCmd(inst)}
    </article>`;
  }

  function paginaKits() {
    const kits = kitsLista();
    const add = mpAdd();
    return `<section class="bloco"><div class="wrap">
      <div class="cab"><div><span class="colchete">Kits &amp; Plugins</span><h1 class="titulo" style="font-size:clamp(36px,5vw,64px)">Instale direto no <em>Claude Code</em></h1>
      <p>Cada kit junta os prompts, skills, agentes e frameworks de uma área. Adicione a Central uma vez no Claude Code e instale quantos kits quiser. Para os kits se atualizarem sozinhos, no Claude Code abra <b>/plugin</b> → Marketplaces → <b>trip-angle</b> → ative a atualização automática (ou rode <code>/plugin marketplace update trip-angle</code> de vez em quando).</p></div></div>
      <div class="painel" style="margin-bottom:24px"><header><span class="ponto"></span><span class="colchete">Passo 1 · adicionar o marketplace</span></header>
        <div class="corpo">${add ? blocoCmd(add) : `<div class="aviso">A central ainda não foi publicada no GitHub. Depois de publicar, este passo vira <b class="mono">/plugin marketplace add dono/repositorio</b>. Para testar no seu computador, use o caminho da pasta: <b class="mono">/plugin marketplace add /caminho/para/trip-angle-hub</b>.</div>`}
        <p class="nota">Digite dentro do Claude Code. Depois, <b>/plugin</b> mostra tudo o que está instalado.</p></div></div>
      ${(S.cat.collections || []).length ? `<div class="cab" style="margin-top:6px"><div><span class="colchete">Kits curados</span><h2 class="h2">Montados para <em>uma missão</em></h2>
        <p>Seleções prontas de prompts, frameworks, skills e agentes. Adicione à stack e instale tudo com um comando.</p></div></div>
        <div class="grid kits" style="margin-bottom:36px">${S.cat.collections.map(colecaoCard).join('')}</div>` : ''}
      <span class="colchete" style="display:block;margin-bottom:12px">Passo 2 · instalar o kit do marketplace</span>
      <div class="grid kits">${kits.map(kitCard).join('') || '<div class="vazio">Nenhum kit ainda.</div>'}</div>
      <p class="nota" style="margin-top:18px">Prefere sem marketplace? O instalador também aceita kits: <span class="mono">${esc(pyCmd())} --plugin ta-copy</span></p>
    </div></section>`;
  }

  function paginaExplorar(p) {
    const tipoSel = p.get('tipo') || '';
    const catSel = p.get('cat') || '';
    const q = p.get('q') || '';
    const ordem = p.get('ordem') || 'destaque';
    let base = S.items.filter((i) => (!tipoSel || i.type === tipoSel));
    const porCat = {};
    base.forEach((i) => { porCat[i.category] = (porCat[i.category] || 0) + 1; });
    base = base.filter((i) => !catSel || i.category === catSel);
    const subSel = p.get('sub') || '';
    const macSel = p.get('mac') || '';
    const comSel = p.get('com') || '';
    const doRepo = (i, k) => ((i.detalhes || {})[k] || '').split(/[ ,(]/)[0].toLowerCase();
    const opcoes = (fn) => [...new Set(base.map(fn).filter(Boolean))].sort();
    const filtrosRepo = tipoSel === 'repos' ? { sub: opcoes((i) => i.subcategoria), mac: opcoes((i) => doRepo(i, 'Roda no Mac')), com: opcoes((i) => doRepo(i, 'Uso comercial')) } : null;
    if (filtrosRepo) base = base.filter((i) => (!subSel || i.subcategoria === subSel) && (!macSel || doRepo(i, 'Roda no Mac') === macSel) && (!comSel || doRepo(i, 'Uso comercial') === comSel));
    const precoSel = p.get('preco') || '';
    if (tipoSel === 'sites' && precoSel) base = base.filter((i) => faixaPreco(i) === precoSel);
    let lista = q ? buscar(q, base) : ordenar(base, ordem);
    if (q && ordem !== 'destaque') lista = ordenar(lista, ordem);
    const link = (o) => {
      const n = new URLSearchParams();
      const v = Object.assign({ tipo: tipoSel, cat: catSel, q, ordem: ordem === 'destaque' ? '' : ordem }, o);
      Object.entries(v).forEach(([k, val]) => { if (val) n.set(k, val); });
      const s = n.toString();
      return '#/explorar' + (s ? '?' + s : '');
    };
    const cats = (S.cat.categories || []).filter((c) => porCat[c.id]);
    const total = S.items.filter((i) => !catSel || i.category === catSel);
    const titulo = catSel ? catInfo(catSel).label : tipoSel ? tipo(tipoSel).label : 'Todo o catálogo';
    return `<div class="wrap explorar">
      <aside class="lateral" aria-label="Categorias">
        <h4>Categorias</h4>
        <a href="${link({ cat: '' })}" class="${!catSel ? 'ativo' : ''}"><span class="ic">◆</span><span>Todas</span><span class="n">${Object.values(porCat).reduce((a, b) => a + b, 0)}</span></a>
        ${cats.map((c) => `<a href="${link({ cat: c.id })}" class="${catSel === c.id ? 'ativo' : ''}"><span class="ic">${esc(c.icon || '•')}</span><span>${esc(c.label)}</span><span class="n">${porCat[c.id]}</span></a>`).join('')}
      </aside>
      <div>
        <span class="colchete">Explorar</span>
        <h1 class="titulo" style="font-size:clamp(34px,5vw,58px);margin:10px 0 18px">${esc(titulo)}</h1>
        <nav class="abas" aria-label="Tipos">
          <a href="${link({ tipo: '' })}" class="${!tipoSel ? 'ativo' : ''}">Tudo <small>${total.length}</small></a>
          ${(S.cat.types || []).map((t) => { const n = total.filter((i) => i.type === t.id).length; return n ? `<a href="${link({ tipo: t.id })}" class="${tipoSel === t.id ? 'ativo' : ''}">${esc(t.label)} <small>${n}</small></a>` : ''; }).join('')}
        </nav>
        <div class="chips-cat"><a href="${link({ cat: '' })}" class="${!catSel ? 'ativo' : ''}">Todas</a>${cats.map((c) => `<a href="${link({ cat: c.id })}" class="${catSel === c.id ? 'ativo' : ''}">${esc(c.label)} · ${porCat[c.id]}</a>`).join('')}</div>
        <div class="filtros">
          <label class="campo">${I.busca}<input id="filtroQ" type="search" value="${esc(q)}" placeholder="Filtrar por nome, descrição ou tag" aria-label="Filtrar"></label>
          <select id="filtroOrdem" aria-label="Ordenar">
            <option value="destaque" ${ordem === 'destaque' ? 'selected' : ''}>${q ? 'Mais relevantes' : 'Destaques primeiro'}</option>
            <option value="az" ${ordem === 'az' ? 'selected' : ''}>A → Z</option>
            <option value="recentes" ${ordem === 'recentes' ? 'selected' : ''}>Mais recentes</option>
          </select>
          ${filtrosRepo ? `<select data-param="sub" aria-label="Subcategoria"><option value="">Toda subcategoria</option>${filtrosRepo.sub.map((v) => `<option ${v === subSel ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select>
            <select data-param="mac" aria-label="Roda no Mac"><option value="">Mac: qualquer</option>${filtrosRepo.mac.map((v) => `<option value="${esc(v)}" ${v === macSel ? 'selected' : ''}>Mac: ${esc(v)}</option>`).join('')}</select>
            <select data-param="com" aria-label="Uso comercial"><option value="">Comercial: qualquer</option>${filtrosRepo.com.map((v) => `<option value="${esc(v)}" ${v === comSel ? 'selected' : ''}>Comercial: ${esc(v)}</option>`).join('')}</select>` : ''}
          ${tipoSel === 'sites' ? `<select data-param="preco" aria-label="Preço"><option value="">Preço: qualquer</option>${[['gratis', 'Grátis'], ['freemium', 'Tem plano grátis'], ['pago', 'Pago']].map(([v, l]) => `<option value="${v}" ${v === precoSel ? 'selected' : ''}>${l}</option>`).join('')}</select>` : ''}
        </div>
        <div class="resultados"><p class="resumo">${lista.length} resultado${lista.length === 1 ? '' : 's'}${q ? ` para “${esc(q)}”` : ''}</p>
        ${lista.length ? `<div class="grid" id="gridItens">${lista.slice(0, S.limite).map(card).join('')}</div>
          ${lista.length > S.limite ? `<div class="mais"><button class="btn" id="maisBtn">Mostrar mais (${lista.length - S.limite})</button></div>` : ''}`
        : `<div class="vazio"><p class="h3">Nada encontrado</p><p>Tente outra palavra ou <a href="#/explorar" style="color:var(--neon)">limpe os filtros</a>.</p></div>`}</div>
      </div>
    </div>`;
  }

  function paginaItem(id) {
    const it = S.byId.get(id);
    if (!it) return `<div class="wrap" style="padding:60px 0"><div class="vazio"><p class="h3">Componente não encontrado</p><p><a href="#/explorar" style="color:var(--neon)">Voltar ao catálogo</a></p></div></div>`;
    const t = tipo(it.type);
    const c = catInfo(it.category);
    const trava = bloqueio(it);
    const pai = it.partOf ? S.byId.get(it.partOf) : null;
    const url = origemUrl(it);
    const scan = it.scan && it.scan.severity;
    const corScan = { LOW: 'var(--verde)', MEDIUM: 'var(--amarelo)', HIGH: 'var(--neon)', CRITICAL: 'var(--neon)' }[scan] || 'var(--cinza)';
    const plugNome = it.type === 'plugins' ? (it.marketplaceName || it.pluginName || it.name) : (pai ? (pai.marketplaceName || pai.name) : it.bundle);
    const avisos = [];
    if (scan === 'HIGH' || scan === 'CRITICAL') avisos.push(`<div class="aviso vermelho">Análise de segurança: <b>${esc(scan)}</b> (nota ${esc(it.scan.score)}). Leia todos os arquivos antes de instalar.</div>`);
    if (it.type === 'hooks') avisos.push('<div class="aviso">Hooks executam comandos na sua máquina em eventos do Claude Code. Leia o arquivo antes de instalar.</div>');
    if (it.type === 'mcps' && (it.requires || []).length) avisos.push(`<div class="aviso">Depois de instalar, preencha no <b class="mono">.mcp.json</b>: ${it.requires.map((r) => `<b class="mono">${esc(r)}</b>`).join(', ')}. Use variáveis de ambiente para chaves.</div>`);

    let instalar;
    const siteUrl = urlSegura((it.site || {}).url);
    const repoUrl = urlSegura((it.repo || {}).url);
    if (trava && it.type !== 'sites' && it.type !== 'repos') {
      instalar = `<p class="nota" style="margin-top:0">${trava === 'completo' ? '<span class="chip-plano bloqueado">' + I.cadeado + 'Bloqueado</span> A instalação faz parte do acesso completo.' : 'Entre na sua conta para instalar.'}</p>
        <a class="btn ${trava === 'completo' ? 'vermelho' : 'contorno'}" style="width:100%" href="${trava === 'completo' ? '#/planos' : '#/entrar'}">${trava === 'completo' ? 'Liberar acesso' : 'Entrar'}</a>`;
    } else if (it.type === 'sites') {
      instalar = `${siteUrl ? `<a class="btn vermelho" style="width:100%" href="${esc(siteUrl)}" target="_blank" rel="noopener">Abrir o site ${I.ext}</a>
        ${blocoCmd(siteUrl, false)}` : '<p class="nota">Endereço indisponível.</p>'}${(it.site || {}).pricing ? `<p class="nota">Preço: <b>${esc(it.site.pricing)}</b></p>` : ''}`;
    } else if (it.type === 'repos') {
      instalar = (repoUrl ? blocoCmd(`git clone ${repoUrl}`) : '') + blocoCmd(cmdItem(it));
    } else {
      const abas = [['cli', 'Instalador'], ...(plugNome ? [['mp', 'Marketplace']] : []), ['manual', 'Manual']];
      instalar = `<div class="seg" role="tablist">${abas.map(([k, l], i) => `<button role="tab" data-aba="${k}" class="${i === 0 ? 'ativo' : ''}">${l}</button>`).join('')}</div>
        <div data-painel="cli">${blocoCmd(cmdItem(it))}<p class="nota">Rode na pasta do projeto. ${destinoTexto(it)}</p></div>
        ${plugNome ? `<div data-painel="mp" hidden>${mpAdd() ? blocoCmd(mpAdd()) : '<p class="nota">Publique a central no GitHub para usar o marketplace.</p>'}${blocoCmd(`/plugin install ${plugNome}@${mpNome()}`)}
          <p class="nota">Dentro do Claude Code. ${it.type === 'plugins' ? 'Instala o plugin inteiro.' : `Instala o ${pai ? 'plugin' : 'kit'} <b>${esc(plugNome)}</b>, que inclui este componente.`}</p></div>` : ''}
        <div data-painel="manual" hidden><p class="nota" style="margin-top:0">Baixe os arquivos abaixo e coloque em <b class="mono">${esc(destinoManual(it))}</b>.</p></div>`;
    }

    const filhos = (it.children || []).map((cid) => S.byId.get(cid)).filter(Boolean);
    const arquivos = it.files || [];
    return `<div class="wrap detalhe">
      <div>
        <nav class="trilha" aria-label="Trilha"><a href="#/explorar">Catálogo</a><i>/</i><a href="#/explorar?tipo=${encodeURIComponent(it.type)}">${esc(t.label)}</a><i>/</i><a href="#/explorar?cat=${encodeURIComponent(it.category)}">${esc(c.label)}</a></nav>
        <div style="display:flex;gap:8px;flex-wrap:wrap">${selo(t.singular, 'cheio')}${chipPlano(it)}${seloStatus(it)}${it.featured ? selo('Destaque', 'brilho') : ''}${pai ? `<a href="${urlItem(pai)}">${selo('Parte de ' + pai.title, 'cinza')}</a>` : ''}</div>
        <h1 class="titulo">${esc(it.title)}</h1>
        <p class="lead">${esc(it.description || 'Sem descrição.')}</p>
        ${(it.tags || []).length ? `<div class="tags" style="margin-bottom:18px">${it.tags.map((g) => `<a class="tag-x" href="#/explorar?q=${encodeURIComponent(g)}">${esc(g)}</a>`).join('')}</div>` : ''}
        ${avisos.join('')}
        ${trava ? painelTrava(it, trava) : it.type === 'prompts' ? painelPrompt(it) : ''}
        ${trava ? '' : painelComoUsar(it)}
        ${it.type === 'repos' && it.detalhes ? fichaTecnica(it) : ''}
        ${(it.next || []).length ? `<div class="painel" style="margin-top:14px"><header><span class="colchete">Próximo passo</span></header><div class="corpo filhos">${it.next.map((n) => S.byId.get('prompts/' + n) || S.byId.get(n)).filter(Boolean).map((f) => `<a href="${urlItem(f)}">${selo(f.level === 'mestre' ? 'Mestre' : tipo(f.type).singular, 'cinza')}<span>${esc(f.title)}</span></a>`).join('')}</div></div>` : ''}
        ${it.type === 'frameworks' && it.when ? `<div class="aviso" style="border-color:var(--linha-2);background:rgba(255,255,255,.03);color:var(--cinza)"><b style="color:var(--gelo)">Quando usar:</b> ${esc(it.when)}</div>` : ''}
        ${filhos.length ? `<div class="painel" style="margin-top:18px"><header><span class="colchete">Inclui ${filhos.length} componentes</span></header><div class="corpo filhos">
          ${filhos.map((f) => `<a href="${urlItem(f)}">${selo(tipo(f.type).singular, 'cinza')}<span>${esc(f.title)}</span></a>`).join('')}</div></div>` : ''}
        ${arquivos.length && !trava ? `<div class="painel" style="margin-top:18px">
          <header><span class="colchete">Arquivos</span><span class="direita"><a class="btn peq" id="baixarArq" href="#" download>${I.baixar} Baixar</a></span></header>
          <div class="arquivos" id="listaArq">${arquivos.map((f, i) => `<button data-arq="${esc(f)}" class="${i === principal(it) ? 'ativo' : ''}"><span>${esc(relArq(it, f))}</span></button>`).join('')}</div>
        </div>
        <div class="painel viewer" id="viewer" style="margin-top:14px"><div class="esqueleto" style="margin:14px"></div></div>` : ''}
      </div>
      <aside class="lado">
        <div class="painel"><header><span class="ponto"></span><span class="colchete">${instalavel(it) ? 'Instalar' : 'Acessar'}</span><span class="direita"><button class="btn peq icone" data-fav="${esc(it.id)}"></button>${instalavel(it) && !trava ? `<button class="btn peq icone" data-stack="${esc(it.id)}"></button>` : ''}</span></header>
          <div class="corpo">${instalar}</div></div>
        <div class="painel"><header><span class="colchete">Detalhes</span></header><div class="corpo">
          <dl class="meta">
            <dt>ID</dt><dd class="mono" style="font-size:12px">${esc(ref(it))}</dd>
            <dt>Categoria</dt><dd><a href="#/explorar?cat=${encodeURIComponent(it.category)}">${esc(c.label)}</a></dd>
            <dt>Origem</dt><dd>${url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(origemTexto(it))}</a>` : esc(origemTexto(it))}</dd>
            ${it.author ? `<dt>Autor</dt><dd>${esc(it.author)}</dd>` : ''}
            <dt>Licença</dt><dd>${esc(it.license || '—')}</dd>
            ${it.version ? `<dt>Versão</dt><dd>${esc(it.version)}</dd>` : ''}
            ${it.model ? `<dt>Modelo</dt><dd>${esc(it.model)}</dd>` : ''}
            ${it.type === 'prompts' ? `<dt>Nível</dt><dd>${it.level === 'mestre' ? 'Prompt mestre' : 'Módulo'}</dd>` : ''}
            ${it.etapas ? `<dt>Etapas</dt><dd>${it.etapas}</dd>` : ''}
            ${it.tempo ? `<dt>Tempo</dt><dd>${esc(it.tempo)}</dd>` : ''}
            ${it.type === 'prompts' ? `<dt>Insumos</dt><dd>${(it.variables || []).filter((v) => v.required).length} obrigatórios · ${(it.variables || []).length} no total</dd>` : ''}
            ${it.origin ? `<dt>Crédito</dt><dd>${esc(it.origin)}</dd>` : ''}
            ${it.events && it.events.length ? `<dt>Eventos</dt><dd>${esc(it.events.join(', '))}</dd>` : ''}
            ${it.servers && it.servers.length ? `<dt>Servidores</dt><dd class="mono">${esc(it.servers.join(', '))}</dd>` : ''}
            ${it.repo ? `<dt>GitHub</dt><dd>${repoUrl ? `<a href="${esc(repoUrl)}" target="_blank" rel="noopener">${esc(repoUrl.replace('https://github.com/', ''))}</a>` : '—'}</dd>
              ${it.repo.stars != null ? `<dt>Estrelas</dt><dd>★ ${Number(it.repo.stars).toLocaleString('pt-BR')}</dd>` : ''}
              ${it.repo.language ? `<dt>Linguagem</dt><dd>${esc(it.repo.language)}</dd>` : ''}` : ''}
            ${scan ? `<dt>Segurança</dt><dd><span style="color:${corScan};font-weight:700">● ${esc(scan)}</span> <span class="muted">(${esc(it.scan.tool || 'scan')} ${esc(it.scan.score)})</span></dd>` : ''}
            ${arquivos.length ? `<dt>Arquivos</dt><dd>${arquivos.length} · ${fmtBytes(it.size)}</dd>` : ''}
            <dt>Adicionado</dt><dd>${fmtData(it.addedAt)}</dd>
          </dl></div></div>
      </aside>
    </div>`;
  }

  function principal(it) {
    const alvo = it.kind === 'dir' ? `${it.base}/${it.main}` : it.base;
    const i = (it.files || []).indexOf(alvo);
    return i >= 0 ? i : 0;
  }
  function relArq(it, f) { return it.kind === 'dir' && f.startsWith(it.base + '/') ? f.slice(it.base.length + 1) : f.split('/').pop(); }
  function destinoManual(it) {
    return ({
      skills: `.claude/skills/${it.name}/`, agents: '.claude/agents/', commands: '.claude/commands/', mcps: '.mcp.json (mesclar mcpServers)',
      hooks: '.claude/settings.json (mesclar hooks)', settings: '.claude/settings.json (mesclar)', templates: 'raiz do projeto',
      plugins: '~/.claude/plugins (use o marketplace)', repos: 'qualquer pasta',
      prompts: '.claude/commands/ (o instalador converte em comando)', frameworks: '.claude/skills/ (o instalador converte em skill)',
    })[it.type] || '.claude/';
  }
  function destinoTexto(it) {
    return ({
      skills: `Vai para <b class="mono">.claude/skills/${esc(it.name)}/</b> e carrega sozinha quando a tarefa combina.`,
      agents: `Vai para <b class="mono">.claude/agents/${esc(it.name)}.md</b> e aparece em <b>/agents</b>.`,
      commands: `Vai para <b class="mono">.claude/commands/${esc(it.name)}.md</b> e vira <b>/${esc(it.name)}</b>.`,
      mcps: 'Mescla o servidor no <b class="mono">.mcp.json</b>. Reinicie o Claude Code e confira em <b>/mcp</b>.',
      hooks: 'Mescla no settings do escopo escolhido (padrão <b class="mono">.claude/settings.local.json</b>). Confira em <b>/hooks</b>.',
      settings: 'Mescla no settings do escopo escolhido (padrão <b class="mono">.claude/settings.local.json</b>).',
      plugins: 'Habilita o plugin pelo marketplace no settings do escopo.',
      templates: 'Copia os arquivos para a raiz do projeto sem sobrescrever os que já existem.',
      prompts: `Vira o comando <b>/${esc(it.name)}</b> em <b class="mono">.claude/commands/</b>: digite /${esc(it.name)} e os dados.`,
      frameworks: `Vira a skill <b class="mono">.claude/skills/${esc(String(it.name).startsWith('framework-') ? it.name : 'framework-' + it.name)}/</b> e o Claude aplica o método quando a tarefa pede.`,
    })[it.type] || '';
  }

  let pedidoArq = 0;
  async function abrirArquivo(it, caminho) {
    const v = $('#viewer');
    if (!v) return;
    const pedido = ++pedidoArq;
    $$('#listaArq button').forEach((b) => b.classList.toggle('ativo', b.dataset.arq === caminho));
    const bx = $('#baixarArq');
    if (bx) { bx.href = caminho; bx.setAttribute('download', caminho.split('/').pop()); }
    if (/\.(png|jpe?g|gif|webp|svg)$/i.test(caminho)) {
      v.innerHTML = `<div class="corpo"><img src="${esc(caminho)}" alt="${esc(caminho.split('/').pop())}" style="max-height:60vh;margin:auto"></div>`;
      return;
    }
    if (/\.(ttf|otf|woff2?|eot|zip|gz|tar|pdf|mp3|mp4|mov|wav|ogg|webm|ico|bin|exe|dmg|pyc|db|sqlite|xlsx?|docx?|pptx?)$/i.test(caminho)) {
      v.innerHTML = `<div class="corpo"><div class="aviso">Arquivo binário (${esc(caminho.split('.').pop().toUpperCase())}). Use <b>Baixar</b> para salvar.</div></div>`;
      return;
    }
    v.innerHTML = '<div class="esqueleto" style="margin:14px"></div>';
    try {
      const r = await fetch(caminho);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const txt = await r.text();
      if (/\.md$/i.test(caminho)) await carregarLibsMd();
      // outro arquivo foi pedido (ou a página mudou) enquanto este chegava
      if (pedido !== pedidoArq || !v.isConnected) return;
      if (/\.md$/i.test(caminho)) {
        const m = txt.match(/^---\s*\n([\s\S]*?)\n---\s*\n?/);
        let fm = '';
        let corpo = txt;
        if (m) {
          corpo = txt.slice(m[0].length);
          const linhas = m[1].split('\n').filter((l) => /^[A-Za-z0-9_-]+:/.test(l));
          fm = `<dl class="fm">${linhas.map((l) => { const i = l.indexOf(':'); return `<dt>${esc(l.slice(0, i))}</dt><dd>${esc(l.slice(i + 1).trim().replace(/^["']|["']$/g, ''))}</dd>`; }).join('')}</dl>`;
        }
        v.innerHTML = fm + `<div class="md">${md(corpo, caminho.replace(/[^/]*$/, ''))}</div>`;
      } else if (/\.json$/i.test(caminho)) {
        let bonito = txt;
        try { bonito = JSON.stringify(JSON.parse(txt), null, 2); } catch (e) { /* mantém */ }
        v.innerHTML = `<pre class="cru">${esc(bonito)}</pre>`;
      } else {
        v.innerHTML = `<pre class="cru">${esc(txt)}</pre>`;
      }
    } catch (e) {
      if (pedido !== pedidoArq || !v.isConnected) return;
      v.innerHTML = `<div class="corpo"><div class="aviso">Não consegui abrir o arquivo (${esc(e.message)}).</div></div>`;
    }
  }

  // Markdown: as bibliotecas só carregam quando a pessoa abre um .md (fora do caminho crítico),
  // com hash de integridade. Se a CDN falhar, o arquivo aparece como texto puro.
  const LIBS_MD = [
    ['https://cdn.jsdelivr.net/npm/marked@12.0.2/marked.min.js', 'sha384-/TQbtLCAerC3jgaim+N78RZSDYV7ryeoBCVqTuzRrFec2akfBkHS7ACQ3PQhvMVi'],
    ['https://cdn.jsdelivr.net/npm/dompurify@3.1.6/dist/purify.min.js', 'sha384-+VfUPEb0PdtChMwmBcBmykRMDd+v6D/oFmB3rZM/puCMDYcIvF968OimRh4KQY9a'],
  ];
  let libsMd = null;
  function carregarLibsMd() {
    if (window.marked && window.DOMPurify) return Promise.resolve();
    if (!libsMd) {
      libsMd = Promise.all(LIBS_MD.map(([src, sri]) => new Promise((ok, falha) => {
        const s = document.createElement('script');
        s.src = src; s.integrity = sri; s.crossOrigin = 'anonymous'; s.referrerPolicy = 'no-referrer';
        s.onload = ok; s.onerror = falha;
        document.head.appendChild(s);
      }))).then(prepararPurify).catch(() => { libsMd = null; });
    }
    return libsMd;
  }
  let baseMd = '';
  function prepararPurify() {
    const P = window.DOMPurify;
    if (!P || P._taPronto) return;
    P._taPronto = true;
    // <item>, <tipo> e outros marcadores dos prompts não somem: viram texto
    P.addHook('uponSanitizeElement', (node, data) => {
      if (node.nodeType === 1 && !data.allowedTags[data.tagName] && /^[a-z_][\w-]*$/.test(data.tagName) && node.parentNode) {
        node.parentNode.insertBefore(document.createTextNode('<' + data.tagName + '>'), node);
      }
    });
    P.addHook('afterSanitizeAttributes', (node) => {
      if (node.tagName === 'A' && node.hasAttribute('href')) {
        const h = node.getAttribute('href');
        if (h.startsWith('#')) { node.removeAttribute('href'); return; } // âncora interna mudaria a rota do site
        if (!/^(https?:|mailto:)/i.test(h)) {
          try { node.setAttribute('href', new URL(h, new URL(baseMd, location.href)).href); } catch (e) { node.removeAttribute('href'); return; }
        }
        node.setAttribute('target', '_blank');
        node.setAttribute('rel', 'noopener noreferrer');
      }
      if (node.tagName === 'IMG' && node.hasAttribute('src') && !/^(https?:|data:image\/)/i.test(node.getAttribute('src'))) {
        try { node.setAttribute('src', new URL(node.getAttribute('src'), new URL(baseMd, location.href)).href); } catch (e) { node.removeAttribute('src'); }
      }
    });
  }
  function md(texto, base = '') {
    if (window.marked && window.DOMPurify) {
      try {
        prepararPurify();
        baseMd = base;
        return window.DOMPurify.sanitize(window.marked.parse(texto, { gfm: true }), {
          FORBID_TAGS: ['style', 'form', 'input', 'button', 'textarea', 'select', 'iframe', 'object', 'embed'],
          FORBID_ATTR: ['style', 'class', 'id'],
        });
      } catch (e) { /* cai no texto puro */ }
    }
    return `<pre class="cru" style="padding:0">${esc(texto)}</pre>`;
  }

  // ---------------------------------------------------------------- tutorial: como usar a Central em cada IA
  const IAS = [
    { id: 'chatgpt', nome: 'ChatGPT', sigla: 'GPT', tipo: 'chat', abrir: 'https://chatgpt.com/',
      melhor: 'Textos rápidos, ideias, imagens e pesquisa na web. O jeito mais fácil de começar.',
      passos: ['Na Central, abra o prompt (ou o seu projeto) e preencha os campos. O texto final se monta sozinho com os seus dados.',
        'Clique em <b>Copiar e abrir o ChatGPT</b>. O prompt vai para a área de transferência e o ChatGPT abre numa aba nova.',
        'Num <b>chat novo</b>, cole (Ctrl+V no Windows, Cmd+V no Mac; no celular, toque e segure e escolha Colar) e envie.',
        'Se faltar algum dado, ele pergunta tudo de uma vez. Responda na mesma conversa.',
        'Peça ajustes ali mesmo: “mais curto”, “mais 3 versões”, “tom mais direto”.'],
      dica: 'Crie um <b>Projeto</b> para cada oferta e cole nas instruções do projeto o resultado do prompt <a href="#/item/prompts/estrategia/contexto-da-oferta">Contexto da oferta</a>. Todo chat dentro do projeto já começa sabendo o produto, o público, a promessa e o tom.',
      erros: ['Colar o prompt num chat antigo, cheio de outros assuntos. Use sempre um chat novo.', 'Aceitar a primeira resposta. Peça 2 ou 3 versões e escolha a melhor.', 'Resposta parou no meio? Escreva “continue”.'] },
    { id: 'claude', nome: 'Claude', sigla: 'CL', tipo: 'chat', abrir: 'https://claude.ai/new',
      melhor: 'Copy longa, VSL, páginas e análise de documentos e planilhas. Ótimo para textos em português.',
      passos: ['Na Central, abra o prompt e preencha os campos.',
        'Clique em <b>Copiar e abrir o Claude</b>.',
        'Num chat novo, cole e envie. Se tiver material (página, pesquisa, depoimentos), anexe pelo clipe junto com o prompt.',
        'Responda às perguntas que ele fizer na mesma conversa.',
        'Peça ajustes ou novas versões. Textos longos aparecem num painel ao lado, fácil de copiar.'],
      dica: 'Use <b>Projetos</b>: nas instruções do projeto cole o Contexto da oferta e no conhecimento anexe páginas e pesquisas. Nos planos pagos, dá para enviar as <b>skills</b> da Central: baixe o .zip na página da skill e envie em Configurações, na área de Skills.',
      erros: ['Mandar vários arquivos sem dizer o que fazer com cada um.', 'Pedir tudo numa frase só. Use o prompt mestre, que já vem com as etapas.', 'Esquecer de começar um chat novo para outra oferta.'] },
    { id: 'gemini', nome: 'Gemini', sigla: 'GE', tipo: 'chat', abrir: 'https://gemini.google.com/app',
      melhor: 'Pesquisa com o Google, resumo de vídeos do YouTube, Docs e Planilhas, imagens e vídeos.',
      passos: ['Na Central, abra o prompt e preencha os campos.',
        'Clique em <b>Copiar e abrir o Gemini</b>.',
        'Num chat novo, cole e envie.',
        'Responda às perguntas e peça ajustes na mesma conversa.',
        'Para exportar, use o botão de compartilhar e mande direto para o Google Docs.'],
      dica: 'Crie um <b>Gem</b> (assistente personalizado) para cada oferta, com o Contexto da oferta nas instruções. Exemplo: Gem “Copywriter da oferta X”.',
      erros: ['Usar o Gemini para texto longo de venda sem revisar o tom.', 'Esquecer de pedir as fontes quando a resposta usa pesquisa.'] },
    { id: 'claude-code', nome: 'Claude Code', sigla: 'CC', tipo: 'agente', abrir: '',
      melhor: 'Produção em escala e trabalho em arquivos: dezenas de criativos de uma vez, páginas, apps, relatórios e uma equipe de agentes na sua pasta.',
      passos: ['Instale o Claude Code (app de desktop ou terminal). Ele usa um plano pago da Anthropic.',
        'Crie uma pasta para o projeto (exemplo: Documentos/oferta-x) e abra o Terminal nessa pasta.',
        'Na página do item, copie o <b>comando de instalar</b> e cole no Terminal. Para vários itens de uma vez, monte a <b>Stack</b> (botão no topo).',
        'Abra o Claude Code nessa pasta (digite <span class="mono">claude</span> e Enter, ou abra a pasta pelo app).',
        'Prompts viram comandos: digite <span class="mono">/nome-do-prompt</span>. Skills e agentes entram sozinhos quando o pedido combina, ou peça pelo nome.'],
      dica: 'Comece pelo <b>kit da sua área</b>. Dentro do Claude Code: <span class="mono">/plugin marketplace add tripangledigitalltda-star/central-de-ia</span> e depois <span class="mono">/plugin install ta-copy@trip-angle</span>. Um comando instala skills, agentes e comandos juntos.',
      erros: ['Rodar o instalador fora da pasta do projeto.', 'Instalar 30 skills no primeiro dia: comece com o kit de uma área.', 'Ligar o “aceitar tudo” com uma skill nova que roda comandos.'] },
    { id: 'codex', nome: 'Codex, Cursor e Copilot', sigla: 'AG', tipo: 'agente', abrir: '',
      melhor: 'Para quem já usa o Codex da OpenAI ou programa no Cursor ou no Copilot. As skills da Central seguem o padrão aberto e funcionam neles.',
      passos: ['Prompts e frameworks: copie na Central e cole no chat do agente, como em qualquer IA.',
        'Skills: o SKILL.md é um padrão aberto. Baixe o .zip na página da skill e coloque a pasta onde o seu agente guarda skills, ou instale pelo npx skills.',
        'MCPs: copie a configuração na página do MCP e cole no arquivo de MCP do seu agente.',
        'Na dúvida, mande o arquivo para o próprio agente e peça: “leia esta skill sem executar nada e me diga onde colocá-la aqui”.'],
      dica: 'O framework <a href="#/item/frameworks/ia/skills-e-plugins-em-qualquer-agente">Skills e plugins em qualquer agente</a> mostra o passo a passo de cada agente e como conferir se uma skill é segura antes de instalar.',
      erros: ['Instalar skill de origem desconhecida sem ler os arquivos.', 'Colar senha ou chave de API no chat para “o plugin funcionar”.'] },
    { id: 'outras', nome: 'Outras IAs', sigla: '+', tipo: 'chat', abrir: '',
      melhor: 'DeepSeek, Grok, Perplexity, Copilot, Meta AI, Mistral e qualquer IA de chat recebem os prompts e frameworks da Central.',
      passos: ['Na Central, preencha os campos e clique em <b>Copiar prompt</b>.',
        'Abra a IA que você usa, comece um chat novo, cole e envie.',
        'Responda às perguntas e peça ajustes na mesma conversa.'],
      dica: 'Prompts mestres são longos. Se a IA cortar o texto, mande em duas partes: “vou mandar em 2 partes, espere a segunda antes de responder”. Para pesquisa com fontes, o Perplexity é uma boa escolha.',
      erros: ['Achar que a IA “não serve” na primeira resposta fraca: preencha mais campos e peça de novo.'] },
  ];
  const GUIA_TIPOS = [
    ['mestre', 'Prompt mestre', 'Receita de chef', 'Uma ordem completa, do briefing à entrega, numa execução só. Você preenche os dados e a IA faz todas as etapas.', 'prompts/copy/vsl-do-zero'],
    ['prompts', 'Prompt', 'Atalho', 'Pedido pronto para uma tarefa específica: headlines, roteiro, carrossel, descrição de produto.', 'prompts/copy/swipe-de-headlines'],
    ['frameworks', 'Framework', 'Planta da casa', 'Um modelo de raciocínio (como PAS ou AIDA) com passo a passo, exemplo e um prompt para aplicar.', 'frameworks/copy/pas'],
    ['skills', 'Skill', 'Manual de procedimento', 'Ensina a IA a fazer uma tarefa do seu jeito. Ela usa sozinha quando o pedido combina.', 'skills/copy/copywriting'],
    ['agents', 'Agente', 'Especialista da equipe', 'Um ajudante com função própria, que trabalha à parte e devolve o resultado pronto.', 'agents/conteudo/content-marketer'],
    ['commands', 'Comando', 'Botão de atalho', 'Atalho com barra (/nome) que dispara uma tarefa pronta no Claude Code.', ''],
    ['mcps', 'MCP', 'Crachá de acesso', 'Conector que liga a IA a outra ferramenta (Analytics, planilhas, anúncios) para ler ou agir lá.', 'mcps/analytics/google-analytics-oficial'],
    ['hooks', 'Hook e configuração', 'Alarme da porta', 'Regras automáticas e ajustes do Claude Code, como avisar quando uma tarefa terminar.', ''],
    ['kits', 'Kit (plugin)', 'Kit de boas-vindas', 'Pacote que instala de uma vez as skills, os agentes e os comandos de uma área.', ''],
    ['repos', 'Repositório', 'Loja de peças', 'Projeto de código aberto no GitHub com ferramentas, skills e modelos prontos.', ''],
    ['sites', 'Ferramenta', 'Caixa de ferramentas', 'Site ou app que resolve uma etapa do projeto, muitos deles grátis.', ''],
  ];
  // onde cada tipo funciona: s = sim, a = adaptando (colar como instrução), n = não
  const ONDE = {
    mestre: 'sssss s', prompts: 'sssss s', frameworks: 'sssss s', skills: 'asass a', agents: 'aaasa a',
    commands: 'nnnsa n', mcps: 'nansa n', hooks: 'nnnsn n', kits: 'nnnsn n', repos: 'sssss s', sites: 'sssss s',
  };
  const COLUNAS_ONDE = ['ChatGPT', 'Claude', 'Gemini', 'Claude Code', 'Codex e outros', 'Outras IAs'];
  const iaSalva = () => { const v = store.get('ta-ia', 'chatgpt'); return IAS.some((x) => x.id === v) ? v : 'chatgpt'; };
  const TUT = { trilha: 'chat', passo: 0 };
  const TRILHAS = {
    chat: [
      ['Escolha o projeto', 'Em <b>Meus projetos</b>, crie o seu (ex.: oferta de direct response). A Central monta o caminho com o prompt certo em cada etapa.', 'projeto'],
      ['Preencha os dados uma vez', 'Produto, público e promessa ficam salvos no projeto e preenchem todos os prompts sozinhos.', 'form'],
      ['Abra o prompt mestre', 'No caminho do projeto, abra o próximo passo (ex.: <b>VSL do zero</b>). Os campos já vêm preenchidos.', 'prompt'],
      ['Copie e cole na sua IA', 'Clique em <b>Copiar e abrir</b> o ChatGPT, o Claude ou o Gemini. Num chat novo, cole e envie.', 'colar'],
      ['Responda o que a IA perguntar', 'Se faltar algo, ela pergunta tudo numa mensagem só. Responda e ela segue as etapas.', 'pergunta'],
      ['Receba e ajuste', 'A entrega vem completa. Peça ajustes na mesma conversa e marque o passo como feito no projeto.', 'entrega'],
    ],
    code: [
      ['Crie a pasta do projeto', 'Uma pasta por oferta (ex.: Documentos/oferta-x). Tudo que a IA produzir fica salvo ali.', 'pasta'],
      ['Instale o kit da área', 'Copie o comando de instalar na Central e cole no Terminal, dentro da pasta.', 'terminal'],
      ['Abra o Claude Code', 'Digite <span class="mono">claude</span> no Terminal ou abra a pasta pelo app.', 'abrir'],
      ['Chame o comando', 'Digite <span class="mono">/vsl-do-zero</span> com os dados. O prompt mestre vira comando.', 'comando'],
      ['Receba em arquivos', 'A entrega sai em arquivos na pasta, prontos para revisar e reaproveitar.', 'arquivos'],
      ['Ponha a equipe para trabalhar', 'Peça para um agente revisar ou produzir variações. Skills entram sozinhas quando o pedido combina.', 'equipe'],
    ],
  };
  function telaTutorial(tipoTela) {
    const iaAtual = IAS.find((x) => x.id === iaSalva());
    const rotulo = iaAtual && iaAtual.tipo === 'chat' && iaAtual.id !== 'outras' ? iaAtual.nome : 'ChatGPT';
    const chat = (linhas) => `<div class="mock-chat"><div class="mock-barra"><i></i><i></i><i></i><span>${esc(rotulo)}</span></div>${linhas.map(([quem, txt]) => `<div class="bolha ${quem}">${txt}</div>`).join('')}</div>`;
    const term = (linhas) => `<div class="mock-term"><div class="mock-barra"><i></i><i></i><i></i><span>terminal</span></div>${linhas.map((l) => `<p>${l}</p>`).join('')}</div>`;
    return ({
      projeto: `<div class="mock-central"><div class="mock-tit">Para qual projeto?</div><div class="mock-cards"><span class="on">◆ Oferta de direct response</span><span>✎ Produção de conteúdo</span><span>▣ E-commerce</span><span>◫ App ou SaaS</span></div></div>`,
      form: `<div class="mock-central"><div class="mock-tit">Dados do projeto</div><div class="mock-campo"><small>Produto</small><b>Método Corpo Leve (exemplo)</b></div><div class="mock-campo"><small>Público</small><b>Mulheres de 35 a 50 anos</b></div><div class="mock-campo"><small>Promessa</small><b>Perder a barriga sem academia</b></div><span class="mock-ok">✓ Salvo no projeto</span></div>`,
      prompt: `<div class="mock-central"><div class="mock-tit">VSL do zero · prompt mestre</div><div class="mock-campo"><small>Campos</small><b>✓ Preenchidos pelo projeto</b></div><div class="mock-botoes"><span class="on">Copiar e abrir o ChatGPT</span><span>Claude</span><span>Gemini</span></div></div>`,
      colar: chat([['eu', '<b>Prompt colado:</b> VSL do zero, com os dados da sua oferta…']]),
      pergunta: chat([['eu', 'Prompt colado'], ['ia', 'Antes de começar, preciso de 2 dados: o preço e o bônus principal. Pode mandar?'], ['eu', 'R$ 97 e o guia de receitas.']]),
      entrega: chat([['ia', '<b>Pronto:</b> 3 leads, roteiro em blocos, pitch e notas de B-roll.'], ['eu', 'Deixe o lead 2 mais curto e mais direto.'], ['ia', 'Feito. Nova versão do lead 2…']]),
      pasta: `<div class="mock-arquivos"><p>📁 Documentos</p><p class="sub on">📁 oferta-x</p><p class="sub2">(vazia, pronta para começar)</p></div>`,
      terminal: term(['<b>$</b> cd Documentos/oferta-x', '<b>$</b> python3 &lt;(curl … tahub.py) --skill copy/copywriting', '<span class="ok">✓ instalado em .claude/skills/copywriting</span>']),
      abrir: term(['<b>$</b> claude', 'Claude Code aberto em oferta-x', '<span class="muted">› Digite um pedido ou / para comandos</span>']),
      comando: term(['<b>›</b> /vsl-do-zero produto="Método Corpo Leve" público="mulheres 35+"', '<span class="muted">Lendo o contexto da oferta…</span>']),
      arquivos: `<div class="mock-arquivos"><p>📁 oferta-x</p><p class="sub">📁 entregas</p><p class="sub2 on">📄 vsl-roteiro.md</p><p class="sub2">📄 leads.md</p><p class="sub2">📄 notas-de-broll.md</p></div>`,
      equipe: term(['<b>›</b> use o agente de copy para revisar o roteiro e criar 3 hooks', '<span class="ok">✓ revisão salva em entregas/revisao.md</span>']),
    })[tipoTela] || '';
  }
  function desenharTutorial() {
    const el = $('#tutorialPassos');
    if (!el) return;
    const passos = TRILHAS[TUT.trilha];
    TUT.passo = Math.max(0, Math.min(TUT.passo, passos.length - 1));
    const [tit, txt, tela] = passos[TUT.passo];
    el.innerHTML = `<div class="tut-grid">
      <div class="tut-texto">
        <span class="tut-n">Passo ${TUT.passo + 1} de ${passos.length}</span>
        <h3 class="h2">${tit}</h3>
        <p>${txt}</p>
        <div class="tut-pontos">${passos.map((_, i) => `<button type="button" data-tut-passo="${i}" class="${i === TUT.passo ? 'on' : i < TUT.passo ? 'feito' : ''}" aria-label="Passo ${i + 1}"></button>`).join('')}</div>
        <div class="acoes-prompt"><button class="btn contorno" type="button" data-tut-ir="-1" ${TUT.passo === 0 ? 'disabled' : ''}>← Voltar</button>${TUT.passo < passos.length - 1 ? '<button class="btn vermelho" type="button" data-tut-ir="1">Próximo passo →</button>' : `<a class="btn vermelho" href="${TUT.trilha === 'chat' ? '#/projetos' : '#/kits'}">${TUT.trilha === 'chat' ? 'Criar o meu projeto' : 'Ver os kits'}</a>`}</div>
      </div>
      <div class="tut-tela" aria-hidden="true">${telaTutorial(tela)}</div>
    </div>`;
  }
  function paginaComoUsar(p) {
    if (p && IAS.some((x) => x.id === p.get('ia'))) store.set('ta-ia', p.get('ia'));
    const ia = iaSalva();
    const marca = { s: '<span class="ok">✓</span>', a: '<span class="adapta" title="Funciona colando como instrução">◐</span>', n: '<span class="nao">—</span>' };
    const exemplo = (id, tipoId) => { const it = (id && S.byId.get(id)) || S.items.find((x) => x.type === tipoId); return it ? `<a class="guia-ex" href="${urlItem(it)}">Exemplo: ${esc(it.title)} →</a>` : (tipoId === 'kits' ? '<a class="guia-ex" href="#/kits">Ver os kits →</a>' : ''); };
    return `<section class="hero hero-premium tut-hero"><div class="hero-fundo" aria-hidden="true"><span class="hero-glow"></span>${TRI}</div><div class="wrap">
        <span class="colchete">Como usar</span>
        <h1 class="titulo-premium">Use a Central em <em class="neon-it">qualquer IA.</em></h1>
        <p class="lead">Os prompts e frameworks funcionam no ChatGPT, no Claude, no Gemini e em qualquer IA de chat: é preencher, copiar e colar. No Claude Code e nos agentes de terminal, a Central vai além e instala skills, agentes e uma equipe de IA trabalhando na sua pasta.</p>
        <div class="tres-passos">
          <div><b>1</b><span><strong>Escolha</strong> o projeto ou o prompt</span></div>
          <div><b>2</b><span><strong>Preencha</strong> os campos uma vez</span></div>
          <div><b>3</b><span><strong>Cole</strong> na sua IA e receba a entrega</span></div>
        </div>
      </div></section>
      <div class="wrap tut-pagina">
        <section class="bloco-planos" id="escolha-ia">
          <div class="cab-centro"><span class="colchete">Passo a passo por IA</span><h2 class="h2">Qual IA você <em class="neon-it">vai usar?</em></h2><p class="muted">Clique na sua. A Central lembra a escolha e mostra o jeito certo em cada página.</p></div>
          <div class="ia-seletor" role="tablist">${IAS.map((x) => `<button type="button" role="tab" data-ia="${x.id}" class="${x.id === ia ? 'on' : ''}" aria-selected="${x.id === ia}"><span class="ia-sigla">${esc(x.sigla)}</span><span>${esc(x.nome)}</span><small>${x.tipo === 'chat' ? 'chat' : 'agente'}</small></button>`).join('')}</div>
          ${IAS.map((x) => `<div class="ia-painel" data-ia-painel="${x.id}" ${x.id === ia ? '' : 'hidden'}>
            <div class="ia-cab"><div><h3 class="h2">${esc(x.nome)}</h3><p>${esc(x.melhor)}</p></div>${x.abrir ? `<a class="btn contorno" href="${esc(x.abrir)}" target="_blank" rel="noopener">Abrir o ${esc(x.nome)} ${I.ext}</a>` : ''}</div>
            <div class="ia-grid">
              <ol class="ia-passos">${x.passos.map((p) => `<li>${p}</li>`).join('')}</ol>
              <div class="ia-lado">
                <div class="ia-dica"><span class="colchete">Dica de ouro</span><p>${x.dica}</p></div>
                <div class="ia-erros"><span class="colchete">Evite</span><ul>${x.erros.map((e) => `<li>${esc(e)}</li>`).join('')}</ul></div>
              </div>
            </div>
          </div>`).join('')}
        </section>

        <section class="bloco-planos" id="na-pratica">
          <div class="cab-centro"><span class="colchete">Na prática</span><h2 class="h2">Do zero à entrega, <em class="neon-it">passo a passo.</em></h2><p class="muted">Veja o caminho completo com um exemplo de VSL. Escolha onde você vai trabalhar.</p></div>
          <div class="seg tut-trilhas" role="tablist"><button type="button" data-tut-trilha="chat" class="${TUT.trilha === 'chat' ? 'ativo' : ''}">No chat (ChatGPT, Claude, Gemini)</button><button type="button" data-tut-trilha="code" class="${TUT.trilha === 'code' ? 'ativo' : ''}">No Claude Code</button></div>
          <div class="painel tut-palco"><div class="corpo" id="tutorialPassos"></div></div>
        </section>

        <section class="bloco-planos" id="cada-coisa">
          <div class="cab-centro"><span class="colchete">Entenda as peças</span><h2 class="h2">O que é <em class="neon-it">cada coisa</em> na Central</h2><p class="muted">Pense na IA como um funcionário novo e muito rápido. Cada peça ensina, dá um atalho ou dá acesso.</p></div>
          <div class="guia-grid">${GUIA_TIPOS.map(([id, nome, analogia, texto, ex]) => `<article class="guia-card">
            <div class="guia-topo"><h3 class="h3">${esc(nome)}</h3><span class="guia-analogia">${esc(analogia)}</span></div>
            <p>${esc(texto)}</p>
            <div class="guia-onde">${COLUNAS_ONDE.map((col, i) => { const v = (ONDE[id] || '').replace(' ', '')[i] || 'n'; return `<span class="o-${v}" title="${esc(col)}: ${v === 's' ? 'funciona' : v === 'a' ? 'adaptando (colar como instrução)' : 'não se aplica'}">${esc(col)}</span>`; }).join('')}</div>
            ${exemplo(ex, id === 'mestre' ? 'prompts' : id)}
          </article>`).join('')}</div>
        </section>

        <section class="bloco-planos" id="onde-funciona">
          <div class="cab-centro"><span class="colchete">Mapa rápido</span><h2 class="h2">Onde cada coisa <em class="neon-it">funciona</em></h2></div>
          <div class="mapa-onde" role="table">
            <div class="linha cab" role="row"><span role="columnheader"></span>${COLUNAS_ONDE.map((c) => `<span role="columnheader">${esc(c)}</span>`).join('')}</div>
            ${GUIA_TIPOS.map(([id, nome]) => `<div class="linha" role="row"><span role="rowheader">${esc(nome)}</span>${COLUNAS_ONDE.map((_, i) => `<span role="cell">${marca[(ONDE[id] || '').replace(' ', '')[i] || 'n']}</span>`).join('')}</div>`).join('')}
          </div>
          <p class="nota centro"><span class="ok">✓</span> funciona · <span class="adapta">◐</span> funciona colando como instrução (num Projeto, GPT ou Gem) · <span class="nao">—</span> não se aplica</p>
        </section>

        <section class="bloco-planos">
          <div class="cab-centro"><span class="colchete">Dúvidas comuns</span><h2 class="h2">Perguntas de quem <em class="neon-it">está começando</em></h2></div>
          <div class="faq">
            <details><summary>Preciso pagar alguma IA?</summary><p>Não para começar. Os prompts funcionam nas versões grátis do ChatGPT, do Claude e do Gemini, com os limites de uso de cada uma. Os planos pagos aguentam textos mais longos e mais mensagens. O Claude Code pede um plano pago da Anthropic.</p></details>
            <details><summary>Qual IA eu uso?</summary><p>Comece pela que você já tem. Para copy longa, o Claude costuma ir muito bem; para pesquisa e Google, o Gemini; para imagens e uso geral, o ChatGPT. O módulo <a href="#/academia?m=qual-modelo">Qual IA usar para cada tarefa</a>, na Academia, compara com calma.</p></details>
            <details><summary>O prompt é muito grande. Tem problema?</summary><p>Não. Os prompts mestres são longos de propósito: trazem as etapas, os exemplos e a checagem que fazem a entrega sair completa. Cole inteiro, sem cortar.</p></details>
            <details><summary>A resposta parou no meio.</summary><p>Escreva “continue” na mesma conversa. Se acontecer sempre, peça a entrega por partes: “faça só as etapas 1 a 3 agora”.</p></details>
            <details><summary>Dá para usar no celular?</summary><p>Sim. Abra a Central no navegador do celular, preencha, toque em Copiar e cole no app da IA (toque e segure no campo de mensagem e escolha Colar).</p></details>
            <details><summary>Onde ficam os meus dados?</summary><p>Os campos que você preenche e os seus projetos ficam salvos no seu navegador, neste aparelho. Para levar para outro, use “Baixar projeto.md” na página do projeto.</p></details>
            <details><summary>E o Claude Code? Não sei programar.</summary><p>Não precisa. Você conversa em português e ele trabalha nos arquivos da pasta. O módulo <a href="#/academia?m=agentes-de-terminal">Claude Code, Codex e Copilot para quem não programa</a> mostra do zero.</p></details>
          </div>
        </section>

        <section class="cta-planos">
          <h2 class="titulo-premium">Pronto para o <em class="neon-it">primeiro resultado?</em></h2>
          <p class="lead">Crie o seu projeto e siga o caminho: a Central mostra o prompt certo em cada etapa.</p>
          <div class="hero-ctas" style="justify-content:center"><a class="btn vermelho grande" href="#/projetos">Criar o meu projeto</a><a class="btn contorno grande" href="#/academia">Aprender na Academia</a></div>
          <p class="nota" style="margin-top:16px">Instalador, flags e marketplace em detalhe: <a href="#/guia-tecnico" style="color:var(--neon)">guia técnico</a>.</p>
        </section>
      </div>`;
  }
  function escolherIA(id) {
    if (!IAS.some((x) => x.id === id)) return;
    store.set('ta-ia', id);
    $$('[data-ia]').forEach((b) => { const on = b.dataset.ia === id; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    $$('[data-ia-painel]').forEach((p) => { p.hidden = p.dataset.iaPainel !== id; });
    $$('[data-cu-ia]').forEach((b) => b.classList.toggle('ativo', b.dataset.cuIa === id));
    $$('[data-cu-painel]').forEach((p) => { p.hidden = p.dataset.cuPainel !== id; });
  }

  // ---------------------------------------------------------------- "como usar este item", por IA
  function comoUsarItem(it, iaId) {
    const chatIA = ['chatgpt', 'claude', 'gemini', 'outras'].includes(iaId);
    const nomeIA = (IAS.find((x) => x.id === iaId) || {}).nome || 'sua IA';
    const cmd = (it.type !== 'sites' && it.type !== 'repos') ? `<div class="cu-cmd">${blocoCmd(cmdItem(it))}</div>` : '';
    const zip = it.zip ? `<a class="btn peq" href="${esc(it.zip)}" download>${I.baixar} Baixar .zip da skill</a>` : '';
    const instrucao = { chatgpt: 'nas instruções de um <b>Projeto</b> (ou de um GPT personalizado)', claude: 'nas instruções de um <b>Projeto</b>', gemini: 'nas instruções de um <b>Gem</b>', outras: 'no começo da conversa, antes do seu pedido' }[iaId];
    const t = it.type;
    let passos = [];
    if (t === 'prompts') {
      passos = chatIA ? ['Preencha os campos no painel acima (o que vier do seu projeto já aparece preenchido).', `Clique em <b>Copiar ${iaId === 'outras' ? 'prompt' : 'e abrir o ' + esc(nomeIA)}</b>.`, `Num chat novo do ${esc(nomeIA)}, cole e envie.`, 'Responda às perguntas que aparecerem e peça ajustes na mesma conversa.']
        : iaId === 'claude-code' ? ['Na pasta do projeto, rode o comando abaixo: o prompt vira um comando.', `No Claude Code, digite <span class="mono">/${esc(it.name)}</span> e os dados.`, 'A entrega sai na conversa ou em arquivos, como você pedir.']
        : ['Copie o prompt (painel acima) e cole no chat do agente.', 'Peça para salvar a entrega num arquivo da pasta, se quiser reaproveitar.'];
    } else if (t === 'frameworks') {
      passos = chatIA ? ['Leia o resumo e o exemplo nos arquivos abaixo.', 'No fim do arquivo tem o <b>Prompt para aplicar</b>: copie, preencha os campos entre chaves e cole na IA.', `Para usar sempre, cole o framework ${instrucao}.`]
        : iaId === 'claude-code' ? ['Rode o comando abaixo na pasta do projeto: o framework vira uma skill.', 'Peça normalmente (ex.: “escreva usando o framework PAS”). A skill entra sozinha quando o pedido combina.']
        : ['Copie o framework e cole no chat do agente, ou guarde como skill (veja o framework de skills em qualquer agente).'];
    } else if (t === 'skills') {
      passos = iaId === 'claude-code' ? ['Rode o comando abaixo na pasta do projeto.', 'Abra o Claude Code e peça a tarefa normalmente: a skill entra sozinha quando o pedido combina. Ou peça pelo nome.']
        : iaId === 'claude' ? ['Baixe o .zip da skill (botão abaixo).', 'No Claude, abra Configurações e vá na área de <b>Skills</b> (planos pagos). Envie o .zip.', 'Peça a tarefa num chat novo: o Claude usa a skill quando o pedido combina.']
        : iaId === 'codex' ? ['Baixe o .zip e coloque a pasta onde o seu agente guarda skills (o SKILL.md é padrão aberto), ou instale pelo npx skills.', 'Peça a tarefa normalmente.']
        : ['Abra o arquivo <b>SKILL.md</b> nos arquivos abaixo e copie o texto.', `Cole ${instrucao}. A IA passa a seguir esse procedimento nas conversas.`];
    } else if (t === 'agents') {
      passos = iaId === 'claude-code' ? ['Rode o comando abaixo na pasta do projeto.', `No Claude Code, peça: “use o agente ${esc(it.name)} para…”. Ele trabalha à parte e devolve o resultado.`]
        : [`Copie o texto do agente (arquivo abaixo) e cole ${instrucao || 'no chat do agente'}: a IA passa a agir como esse especialista.`, 'Depois, faça os pedidos normalmente naquela conversa ou projeto.'];
    } else if (t === 'commands') {
      passos = iaId === 'claude-code' ? ['Rode o comando abaixo na pasta do projeto.', `No Claude Code, digite <span class="mono">/${esc(it.name)}</span>.`] : ['Comandos são atalhos do Claude Code. Nas outras IAs, abra o arquivo abaixo, copie o texto e cole como pedido.'];
    } else if (t === 'mcps') {
      passos = iaId === 'claude-code' ? ['Rode o comando abaixo na pasta do projeto: o MCP entra no .mcp.json.', 'Preencha as chaves que ele pedir no arquivo (nunca no chat) e reabra o Claude Code.']
        : iaId === 'codex' || iaId === 'claude' ? ['Abra o arquivo abaixo e copie a configuração do servidor.', iaId === 'claude' ? 'No Claude, os MCPs entram como <b>conectores</b> em Configurações. Use os dados do arquivo.' : 'Cole no arquivo de configuração de MCP do seu agente e reabra.']
        : ['MCPs ligam a IA a outras ferramentas e funcionam nos agentes (Claude Code, Codex, Cursor) e nos conectores do Claude. No chat comum, não se aplica.'];
    } else if (t === 'hooks' || t === 'settings' || t === 'templates' || t === 'plugins') {
      passos = iaId === 'claude-code' ? ['Rode o comando abaixo na pasta do projeto.', 'Reabra o Claude Code para valer.'] : ['Este item é do Claude Code. Nas outras IAs, não se aplica.'];
    } else if (t === 'repos') {
      passos = ['Abra o repositório no GitHub (link em Detalhes) e leia o README.', 'Se ele tiver skills, você pode instalar no Claude Code, no Codex e em outros agentes. Leia os arquivos antes.'];
    } else if (t === 'sites') {
      passos = ['Abra o site pelo botão ao lado.', 'Use junto com os prompts da Central para a etapa em que ele ajuda.'];
    }
    const mostraCmd = iaId === 'claude-code' && !['repos', 'sites'].includes(t);
    return `<ol class="ia-passos cu">${passos.map((p) => `<li>${p}</li>`).join('')}</ol>${mostraCmd ? cmd : ''}${zip && (iaId === 'claude' || iaId === 'codex') ? `<div class="acoes-prompt" style="margin-top:8px">${zip}</div>` : ''}`;
  }
  function painelComoUsar(it) {
    if (['sites'].includes(it.type)) return '';
    const ia = iaSalva();
    return `<div class="painel como-usar" style="margin-top:18px">
      <header><span class="ponto"></span><span class="colchete">Como usar</span><a class="btn fantasma peq" href="#/como-usar">Guia completo</a></header>
      <div class="corpo">
        <div class="seg cu-abas" role="tablist">${IAS.map((x) => `<button type="button" role="tab" data-cu-ia="${x.id}" class="${x.id === ia ? 'ativo' : ''}">${esc(x.id === 'codex' ? 'Codex e outros' : x.nome)}</button>`).join('')}</div>
        ${IAS.map((x) => `<div data-cu-painel="${x.id}" ${x.id === ia ? '' : 'hidden'}>${comoUsarItem(it, x.id)}</div>`).join('')}
      </div>
    </div>`;
  }

  function paginaDocs() {
    const h = hub();
    const py = pyCmd();
    const add = mpAdd() || '/plugin marketplace add /caminho/para/trip-angle-hub';
    const tiposLinhas = (S.cat.types || []).map((t) => `<tr><td class="mono">${esc(t.flag)}</td><td>${esc(t.label)}</td><td>${destinoTexto({ type: t.id, name: '<nome>' })}</td></tr>`).join('');
    const secoes = [
      ['comece', 'Comece aqui'], ['requisitos', 'Requisitos'], ['instalar', 'Instalar'], ['stack', 'Montar uma stack'], ['prompts', 'Prompts e frameworks'],
      ['marketplace', 'Kits pelo marketplace'], ['destinos', 'Onde cada coisa fica'], ['flags', 'Opções do instalador'],
      ['ferramentas', 'Painéis locais'], ['alimentar', 'Alimentar a central'], ['publicar', 'Publicar'], ['api', 'API'],
    ];
    return `<div class="wrap docs">
      <nav class="lateral" aria-label="Seções"><h4>Como usar</h4>${secoes.map(([id, l]) => `<a href="#/guia-tecnico" data-ancora="${id}">${l}</a>`).join('')}</nav>
      <article class="md">
        <span class="colchete">Guia</span>
        <h1 class="titulo" style="font-size:clamp(36px,5vw,64px);margin:10px 0 24px">Como usar a <em>central</em></h1>

        <h2 id="comece">Comece aqui</h2>
        <p>A ${esc(h.name || 'Central de IA Trip Angle')} reúne componentes prontos para o <b>Claude Code</b>: skills, agentes, comandos, servidores MCP, hooks, configurações, plugins, templates e repositórios, organizados por área do mercado digital. Você escolhe no site, copia um comando e roda na pasta do projeto. Depois é só abrir o Claude Code ali.</p>
        <p><b>O caminho mais rápido:</b> abra <a href="#/jornadas">Comece aqui</a>, escolha o seu objetivo e siga os passos na ordem. Cada passo diz qual prompt mestre usar, o que dá apoio e o que levar para o passo seguinte. Os prompts funcionam em qualquer IA (Claude, ChatGPT, Gemini): é só preencher os campos e copiar. Para criar os seus próprios prompts no mesmo padrão, use o <a href="#/montador">montador</a>.</p>
        <p>Sem argumentos, o instalador abre um menu para escolher pelo terminal:</p>
        ${blocoCmd(py)}

        <h2 id="requisitos">Requisitos</h2>
        <ul><li><b>Python 3.8 ou mais novo.</b> No macOS já vem com as ferramentas de linha de comando (o Mac oferece instalar na primeira vez). No Windows, instale pelo <a href="https://www.python.org/downloads/" target="_blank" rel="noopener">python.org</a>.</li>
        <li><b>Claude Code</b> instalado (terminal, app desktop ou extensão).</li>
        <li>Nada é instalado no sistema: o comando baixa o instalador a cada uso.</li></ul>

        <h2 id="instalar">Instalar um componente</h2>
        <p>Cada página de componente mostra o comando pronto. O formato é sempre <code>tipo categoria/nome</code>:</p>
        ${blocoCmd(`${py} --skill copy/copywriting`)}
        ${blocoCmd(`${py} --agent conteudo/content-marketer`)}
        <p>Use <code>--dry-run</code> para ver o que seria gravado sem mudar nada, e <code>--yes</code> para pular a confirmação. Buscar pelo terminal:</p>
        ${blocoCmd(`${py} --search "meta ads"`)}
        <p><b>Rode dentro da pasta do projeto</b> (no Terminal, <code>cd nome-da-pasta</code>). Na pasta pessoal o instalador para e avisa, para não deixar tudo global sem querer.</p>
        <p><b>Os comandos mudam conforme o sistema.</b> Este site detectou ${ehWindows ? '<b>Windows</b>' : '<b>macOS ou Linux</b>'} e mostra o comando certo em todas as páginas. Para o outro sistema:</p>
        ${ehWindows ? `<p class="nota">macOS e Linux (Terminal):</p>${blocoCmd(`${pyUnix()} --skill copy/copywriting`)}` : `<p class="nota">Windows (PowerShell ou Prompt de Comando):</p>${blocoCmd(`${pyWin()} --skill copy/copywriting`)}`}
        <p class="nota">Se o Windows disser que <code>py</code> não existe, troque <code>py</code> por <code>python</code>.</p>

        <h2 id="stack">Montar uma stack</h2>
        <p>Clique no <b>+</b> dos componentes. O botão <b>Stack</b> no topo junta tudo num comando só, com as vírgulas e flags certas. O botão <b>Link</b> copia um endereço para compartilhar a mesma stack com a equipe.</p>

        <h2 id="prompts">Prompts e frameworks</h2>
        <p>Na <a href="#/prompts">Biblioteca de prompts</a>, cada prompt tem um formulário com os campos que ele precisa. O texto final aparece na hora: copie ou abra direto no Claude ou no ChatGPT. Os campos ficam guardados no seu navegador.</p>
        <p>No Claude Code, o instalador transforma o prompt em comando e o framework em skill:</p>
        ${blocoCmd(`${py} --prompts estrategia/criar-avatar-completo`)}
        ${blocoCmd(`${py} --framework copy/pas`)}
        <p>Depois é só digitar <code>/criar-avatar-completo</code> com os dados. Para ver um prompt no terminal: <code>--show prompts/estrategia/criar-avatar-completo --var produto="Curso X"</code>.</p>

        <h2 id="marketplace">Kits pelo marketplace</h2>
        <p>Cada categoria vira um kit (<code>ta-copy</code>, <code>ta-trafego</code>…), e os plugins que você montar no admin também ficam no marketplace. Dentro do Claude Code:</p>
        ${blocoCmd(add)}
        ${blocoCmd(`/plugin install ta-copy@${mpNome()}`)}
        <p>Os plugins ficam em <code>~/.claude/plugins</code> e são gerenciados pelo comando <code>/plugin</code>.</p>

        <h2 id="destinos">Onde cada coisa fica</h2>
        <table><thead><tr><th>Flag</th><th>Tipo</th><th>Destino</th></tr></thead><tbody>${tiposLinhas}</tbody></table>
        <p>Antes de alterar qualquer JSON existente, o instalador guarda uma cópia em <code>.claude/.tahub-backups/</code>. Configurações são mescladas, nunca substituídas.</p>
        <table><thead><tr><th>Escopo (<code>--scope</code>)</th><th>Arquivo</th><th>Uso</th></tr></thead><tbody>
          <tr><td><code>local</code> (padrão)</td><td><code>.claude/settings.local.json</code></td><td>Só você, fora do git</td></tr>
          <tr><td><code>project</code></td><td><code>.claude/settings.json</code></td><td>Compartilhado com a equipe</td></tr>
          <tr><td><code>user</code></td><td><code>~/.claude/settings.json</code></td><td>Todos os seus projetos</td></tr></tbody></table>

        <h2 id="flags">Opções do instalador</h2>
        <table><thead><tr><th>Opção</th><th>O que faz</th></tr></thead><tbody>
          <tr><td><code>--prompts --skill --agent --framework --command --mcp --hook --setting --plugin --template --repo</code></td><td>Instala componentes (vários separados por vírgula)</td></tr>
          <tr><td><code>-d, --directory &lt;pasta&gt;</code></td><td>Instala em outra pasta</td></tr>
          <tr><td><code>--scope local|project|user</code></td><td>Arquivo de settings usado por hooks, settings e plugins</td></tr>
          <tr><td><code>-y, --yes</code></td><td>Não pergunta nada</td></tr>
          <tr><td><code>--dry-run</code></td><td>Mostra o plano sem gravar</td></tr>
          <tr><td><code>--force</code></td><td>Sobrescreve arquivos existentes</td></tr>
          <tr><td><code>--search "termos"</code></td><td>Busca no catálogo</td></tr>
          <tr><td><code>--list [tipo]</code> e <code>--info tipo/categoria/nome</code></td><td>Lista e detalha componentes</td></tr>
          <tr><td><code>--show tipo/categoria/nome --var nome=valor</code></td><td>Mostra o texto de um prompt, com as variáveis preenchidas</td></tr>
          <tr><td><code>--prompt "texto"</code></td><td>Abre o Claude Code com esse pedido depois de instalar</td></tr>
          <tr><td><code>--health-check</code></td><td>Diagnóstico do Claude Code e do projeto</td></tr>
          <tr><td><code>--analytics</code> / <code>--chats</code></td><td>Painéis locais de uso e de conversas</td></tr></tbody></table>

        <h2 id="ferramentas">Painéis locais</h2>
        ${blocoCmd(`${py} --analytics`)}
        <p>Abre <code>http://localhost:3333</code> com sessões, tokens por modelo e atividade por dia, lidos de <code>~/.claude/projects</code>.</p>
        ${blocoCmd(`${py} --chats`)}
        <p>Abre <code>http://localhost:9876</code> para ler e buscar suas conversas antigas. Os dois só escutam no seu computador e não enviam nada para fora.</p>
        ${blocoCmd(`${py} --health-check`)}

        <h2 id="alimentar">Alimentar a central</h2>
        <p>Na pasta do repositório da central, abra o painel admin:</p>
        ${blocoCmd('python3 tools/admin.py')}
        <p>Em <code>http://localhost:4545/admin</code> você cria componentes à mão, importa skills, agentes, plugins e MCPs de qualquer repositório do GitHub ou pasta do computador, traz itens do catálogo do aitmpl.com com a licença e a origem registradas, cadastra repositórios, monta plugins e publica. Pelo terminal:</p>
        ${blocoCmd('python3 tools/importers.py scan https://github.com/dono/repositorio')}
        ${blocoCmd('python3 tools/importers.py aitmpl import skills/business-marketing/seo-optimizer --category seo')}
        ${blocoCmd('python3 tools/build.py')}

        <h2 id="publicar">Publicar</h2>
        <ol><li>Crie um repositório no GitHub e envie esta pasta (<code>git push</code>).</li>
        <li>Em <b>Settings → Pages</b>, escolha <b>GitHub Actions</b>. O workflow incluído gera o site a cada push.</li>
        <li>Preencha <code>siteUrl</code> e <code>githubRepo</code> no <code>hub.config.json</code>. O comando do instalador e o marketplace passam a apontar para lá.</li></ol>

        <h2 id="api">API</h2>
        <p>Tudo é estático e público: <a href="api/catalog.json">api/catalog.json</a> (catálogo completo), <code>api/&lt;tipo&gt;.json</code>, <a href="api/version.json">api/version.json</a>, <a href="llms.txt">llms.txt</a> e <a href="marketplace.json">marketplace.json</a>.</p>
      </article>
    </div>`;
  }

  // ---------------------------------------------------------------- roteador
  // Troca a página inteira menos o bloco `sel` (os filtros), para o campo de busca não perder
  // o foco, o cursor nem o teclado do celular enquanto a pessoa digita.
  function trocarMantendo(app, html, sel) {
    const vivo = $(sel, app);
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    const novo = $(sel, tmp);
    if (!vivo || !novo) return false;
    const cadeia = [];
    let a = vivo;
    let b = novo;
    while (a !== app) {
      if (!a.parentNode || !b.parentNode || a.parentNode.children.length !== b.parentNode.children.length) return false;
      cadeia.push([a, b]);
      a = a.parentNode; b = b.parentNode;
    }
    if (b !== tmp) return false;
    cadeia.forEach(([x, y]) => {
      const lx = Array.from(x.parentNode.children);
      const ly = Array.from(y.parentNode.children);
      lx.forEach((ch, i) => { if (ch !== x) ch.replaceWith(ly[i]); });
    });
    return true;
  }

  function rota(opts = {}) {
    const hash = location.hash.replace(/^#/, '') || '/';
    const [caminho, qs] = hash.split('?');
    const p = new URLSearchParams(qs || '');
    const app = $('#app');
    let html;
    let ativo = '';
    if (caminho.startsWith('/item/')) {
      html = paginaItem(dec(caminho.slice(6)));
    } else if (caminho === '/explorar') {
      html = paginaExplorar(p); ativo = p.get('tipo') ? 'tipo:' + p.get('tipo') : 'explorar';
    } else if (caminho === '/jornadas') {
      html = paginaJornadas(); ativo = 'jornadas';
    } else if (caminho.startsWith('/jornada/')) {
      html = paginaJornada(dec(caminho.slice(9))); ativo = 'jornadas';
    } else if (caminho === '/favoritos') {
      html = paginaFavoritos();
    } else if (caminho === '/montador') {
      html = paginaMontador(); ativo = 'montador';
    } else if (caminho === '/trilha') {
      html = paginaTrilha(); ativo = 'trilha';
    } else if (caminho === '/perfil') {
      html = paginaPerfil(); ativo = 'perfil';
    } else if (caminho === '/prompts') {
      html = paginaPrompts(p); ativo = 'prompts';
    } else if (caminho === '/kits') {
      html = paginaKits(); ativo = 'kits';
    } else if (caminho === '/como-usar') {
      html = paginaComoUsar(p); ativo = 'como-usar';
    } else if (caminho === '/guia-tecnico') {
      html = paginaDocs(); ativo = 'como-usar';
    } else if (caminho === '/em-alta') {
      html = paginaEmAlta(); ativo = 'em-alta';
    } else if (caminho === '/academia') {
      html = paginaAcademia(); ativo = 'academia';
    } else if (caminho === '/planos' && planosAtivos()) {
      html = paginaPlanos(p); ativo = 'planos';
    } else if (caminho === '/entrar') {
      html = paginaEntrar(p);
    } else if (caminho === '/conta') {
      html = paginaConta();
    } else if (caminho === '/painel') {
      html = paginaPainel(); ativo = 'painel';
    } else if (caminho === '/nova-senha') {
      html = paginaNovaSenha();
    } else if (caminho === '/projetos') {
      html = paginaProjetos(p); ativo = 'projetos';
    } else if (caminho.startsWith('/projeto/')) {
      html = paginaProjeto(dec(caminho.slice(9))); ativo = 'projetos';
    } else if (caminho === '/stack') {
      // link de stack de outra pessoa: pergunta antes de mexer na stack de quem abriu
      const novos = (p.get('ids') || '').split(',').filter((id) => S.byId.has(id) && !S.stack.includes(id));
      history.replaceState(null, '', '#/');
      html = paginaInicio();
      setTimeout(() => {
        if (novos.length && confirm(`Adicionar ${novos.length} componente(s) deste link compartilhado à sua stack?`)) {
          S.stack.push(...novos); salvarStack(); toast(`${novos.length} componentes adicionados à stack`);
        }
        abrirGaveta(true);
      }, 50);
    } else {
      html = paginaInicio();
    }
    if (!(opts.manter && trocarMantendo(app, html, opts.manter))) app.innerHTML = html;
    $$('#nav a').forEach((a) => {
      const on = (a.dataset.rota && a.dataset.rota === ativo) || (a.dataset.tipo && 'tipo:' + a.dataset.tipo === ativo);
      a.classList.toggle('ativo', !!on);
    });
    $('#nav').classList.remove('aberta');
    $('#menuBtn').setAttribute('aria-expanded', 'false');
    $$('[data-stack]', app).forEach(marcarBotao);
    const fs = favs();
    $$('[data-fav]', app).forEach((el) => marcarFav(el, fs));
    pos(caminho, p);
    if (!opts.manter && !opts.manterScroll) window.scrollTo({ top: 0, behavior: 'instant' });
    const t = caminho.startsWith('/item/') ? (S.byId.get(dec(caminho.slice(6))) || {}).title : null;
    document.title = (t ? t + ' · ' : '') + (hub().name || 'Central de IA Trip Angle');
  }

  function pos(caminho, p) {
    if (caminho === '/como-usar') desenharTutorial();
    if (caminho === '/entrar') ligarEntrar(p);
    if (caminho === '/painel') ligarPainel();
    if (caminho === '/nova-senha') ligarNovaSenha();
    if (caminho.startsWith('/item/')) {
      const it = S.byId.get(dec(caminho.slice(6)));
      if (it && (it.files || []).length && !bloqueio(it)) abrirArquivo(it, it.files[principal(it)]);
      if (it && it.type === 'prompts' && !bloqueio(it)) ligarPrompt(it);
      $$('[data-aba]').forEach((b) => b.addEventListener('click', () => {
        $$('[data-aba]').forEach((x) => x.classList.toggle('ativo', x === b));
        $$('[data-painel]').forEach((pn) => { pn.hidden = pn.dataset.painel !== b.dataset.aba; });
      }));
      $$('#listaArq button').forEach((b) => b.addEventListener('click', () => abrirArquivo(it, b.dataset.arq)));
    }
    // os filtros continuam na página quando a busca muda (trocarMantendo): liga uma vez só
    const ligarUmaVez = (el) => { if (!el || el.dataset.ligado) return false; el.dataset.ligado = '1'; return true; };
    const fp = $('#filtroPrompts');
    if (ligarUmaVez(fp)) {
      let tp;
      const aplicarP = () => {
        const n = new URLSearchParams(p);
        if (fp.value.trim()) n.set('q', fp.value); else n.delete('q');
        if ($('#filtroFerr').value) n.set('ferramenta', $('#filtroFerr').value); else n.delete('ferramenta');
        const novo = '#/prompts' + (n.toString() ? '?' + n : '');
        if (novo !== location.hash) { history.replaceState(null, '', novo); rota({ manter: '.filtros' }); }
      };
      fp.addEventListener('input', () => { clearTimeout(tp); tp = setTimeout(aplicarP, 220); });
      $('#filtroFerr').addEventListener('change', aplicarP);
    }
    if (caminho === '/perfil') ligarPerfil();
    if (caminho === '/projetos' || caminho.startsWith('/projeto/')) ligarProjetos(caminho);
    if (caminho === '/montador') ligarMontador();
    $$('select[data-param]').filter(ligarUmaVez).forEach((sel) => sel.addEventListener('change', () => {
      const n = new URLSearchParams(p);
      if (sel.value) n.set(sel.dataset.param, sel.value); else n.delete(sel.dataset.param);
      location.hash = '#/explorar?' + n;
    }));
    const hb = $('#heroBusca');
    if (hb) hb.addEventListener('submit', (e) => { e.preventDefault(); const q = hb.q.value.trim(); location.hash = '#/explorar' + (q ? '?q=' + encodeURIComponent(q) : ''); });
    const fq = $('#filtroQ');
    if (ligarUmaVez(fq)) {
      let tmr;
      const aplicar = () => {
        const n = new URLSearchParams(p);
        if (fq.value.trim()) n.set('q', fq.value); else n.delete('q');
        const o = $('#filtroOrdem').value;
        if (o && o !== 'destaque') n.set('ordem', o); else n.delete('ordem');
        S.limite = 60;
        const novo = '#/explorar' + (n.toString() ? '?' + n : '');
        if (novo !== location.hash) { history.replaceState(null, '', novo); rota({ manter: '.filtros' }); }
      };
      fq.addEventListener('input', () => { clearTimeout(tmr); tmr = setTimeout(aplicar, 220); });
      $('#filtroOrdem').addEventListener('change', aplicar);
    }
    const mb = $('#maisBtn');
    if (mb) mb.addEventListener('click', () => { S.limite += 60; rota({ manter: '.filtros' }); });
    $$('[data-ancora]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); const el = document.getElementById(a.dataset.ancora); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
    if (caminho === '/academia' && p.get('m')) {
      setTimeout(() => { const el = document.getElementById('m-' + p.get('m')); if (el) el.scrollIntoView({ block: 'start' }); }, 30);
    }
    if (caminho === '/em-alta' && p.get('t')) {
      setTimeout(() => { const el = document.getElementById('t-' + p.get('t')); if (el) el.scrollIntoView({ block: 'start' }); }, 30);
    }
  }

  // ---------------------------------------------------------------- paleta ⌘K
  let selPaleta = 0;
  let resPaleta = [];
  function abrirPaleta(abrir) {
    const pl = $('#paleta');
    pl.classList.toggle('aberta', abrir);
    if (abrir) { const i = $('#paletaInput'); i.value = ''; desenharPaleta(''); setTimeout(() => i.focus(), 10); }
  }
  function desenharPaleta(q) {
    resPaleta = (q ? buscar(q) : ordenar(S.items.filter((i) => i.featured), 'destaque')).slice(0, 30);
    selPaleta = 0;
    $('#paletaLista').innerHTML = resPaleta.length ? resPaleta.map((it, i) => `<li class="${i === 0 ? 'sel' : ''}" role="option"><a href="${urlItem(it)}" data-i="${i}">
      ${selo(tipo(it.type).singular, 'cinza')}<div><b>${esc(it.title)}</b><small>${esc(catInfo(it.category).label)} · ${esc(it.description)}</small></div></a></li>`).join('')
      : '<li style="padding:18px;color:var(--cinza)">Nada encontrado.</li>';
  }
  function moverPaleta(d) {
    const lis = $$('#paletaLista li');
    if (!lis.length || !resPaleta.length) return;
    lis[selPaleta]?.classList.remove('sel');
    selPaleta = (selPaleta + d + resPaleta.length) % resPaleta.length;
    lis[selPaleta].classList.add('sel');
    lis[selPaleta].scrollIntoView({ block: 'nearest' });
  }

  // ---------------------------------------------------------------- utilidades
  let tmrToast;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(tmrToast);
    tmrToast = setTimeout(() => t.classList.remove('on'), 1800);
  }
  async function copiar(texto, btn, msg) {
    let ok = false;
    try {
      await navigator.clipboard.writeText(texto);
      ok = true;
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = texto; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.top = '0'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.focus(); ta.select(); ta.setSelectionRange(0, texto.length);
      try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
      ta.remove();
    }
    if (!ok) { toast('Não consegui copiar sozinho: selecione o texto e copie'); return; }
    toast(msg || 'Copiado');
    if (btn) { btn.classList.add('ok'); setTimeout(() => btn.classList.remove('ok'), 1200); }
  }

  function ligar() {
    document.addEventListener('click', (e) => {
      // "Pular para o conteúdo" leva o foco ao conteúdo sem mudar a rota
      if (e.target.closest('a.sr-only[href="#app"]')) { e.preventDefault(); const a = $('#app'); a.setAttribute('tabindex', '-1'); a.focus(); return; }
      const c = e.target.closest('[data-copiar]');
      if (c) { e.preventDefault(); copiar(c.dataset.copiar, c); return; }
      const s = e.target.closest('[data-stack]');
      if (s) { e.preventDefault(); alternarStack(s.dataset.stack); return; }
      const fv = e.target.closest('[data-fav]');
      if (fv) { e.preventDefault(); alternarFav(fv.dataset.fav); return; }
      const js = e.target.closest('[data-jornada-stack]');
      if (js) {
        const j = jornadas().find((x) => x.id === js.dataset.jornadaStack);
        const ids = j ? j.passos.flatMap((ps) => [ps.principal].concat(ps.apoio || [])).filter((id) => id && S.byId.has(id) && instalavel(S.byId.get(id)) && !S.stack.includes(id)) : [];
        S.stack.push(...ids); salvarStack(); toast(`${ids.length} itens adicionados à stack`); abrirGaveta(true);
        return;
      }
      if (e.target.closest('[data-sair]')) { sair(); return; }
      const ia = e.target.closest('[data-ia], [data-cu-ia]');
      if (ia) { escolherIA(ia.dataset.ia || ia.dataset.cuIa); return; }
      const tt = e.target.closest('[data-tut-trilha]');
      if (tt) { TUT.trilha = tt.dataset.tutTrilha; TUT.passo = 0; $$('[data-tut-trilha]').forEach((b) => b.classList.toggle('ativo', b === tt)); desenharTutorial(); return; }
      const ti = e.target.closest('[data-tut-ir], [data-tut-passo]');
      if (ti) { TUT.passo = ti.dataset.tutPasso != null ? Number(ti.dataset.tutPasso) : TUT.passo + Number(ti.dataset.tutIr); desenharTutorial(); return; }
      const ea = e.target.closest('[data-editar-acesso]');
      if (ea) { editarAcesso(ea.dataset.editarAcesso); return; }
      const ra = e.target.closest('[data-remover-acesso]');
      if (ra) { removerAcesso(ra.dataset.removerAcesso); return; }
      if (e.target.closest('[data-exportar-acessos]')) { exportarAcessos(); return; }
      if (e.target.closest('[data-recarregar-acessos]')) { carregarAcessos(); return; }
      if (e.target.closest('[data-cancelar-edicao]')) { limparFormAcesso(); return; }
      const vi = e.target.closest('[data-vista]');
      if (vi) { trocarVista(vi.dataset.vista); return; }
      const lm = e.target.closest('[data-liberar-membro]');
      if (lm) { liberarMembro(lm.dataset.liberarMembro); return; }
      const sm = e.target.closest('[data-senha-membro]');
      if (sm) { senhaMembro(sm.dataset.senhaMembro); return; }
      if (e.target.closest('[data-gerar-senha]')) { const fs = $('#formSenha'); if (fs) { fs.senha.value = gerarSenha(); fs.senha.select(); } return; }
      const rl = e.target.closest('[data-rolar]');
      if (rl) { const alvo = document.getElementById(rl.dataset.rolar); if (alvo) alvo.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      const ap = e.target.closest('[data-ativar-projeto]');
      if (ap) { ativarProjeto(ap.dataset.ativarProjeto); toast('Projeto ativo: os prompts usam os dados dele'); rota({ manterScroll: true }); return; }
      const xp = e.target.closest('[data-exportar-projeto]');
      if (xp) {
        const pr = projetos().find((x) => x.id === xp.dataset.exportarProjeto);
        if (pr) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([projetoMd(pr)], { type: 'text/markdown' })); a.download = 'projeto.md'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
        return;
      }
      const dp = e.target.closest('[data-excluir-projeto]');
      if (dp) {
        if (confirm('Excluir este projeto e o progresso dele deste navegador?')) {
          salvarProjetos(projetos().filter((x) => x.id !== dp.dataset.excluirProjeto));
          if (idAtivo() === dp.dataset.excluirProjeto) ativarProjeto(projetos()[0] ? projetos()[0].id : '');
          location.hash = '#/projetos';
        }
        return;
      }
      const jr = e.target.closest('[data-jornada-reset]');
      if (jr) { if (confirm('Recomeçar o progresso desta jornada?')) { store.set('ta-jornada-' + jr.dataset.jornadaReset, []); rota(); } return; }
      if (e.target.closest('[data-favs-stack]')) {
        const ids = favs().filter((id) => S.byId.has(id) && instalavel(S.byId.get(id)) && !S.stack.includes(id));
        S.stack.push(...ids); salvarStack(); toast(`${ids.length} itens adicionados à stack`); abrirGaveta(true);
        return;
      }
      const k = e.target.closest('[data-kit]');
      if (k) {
        const col = (S.cat.collections || []).find((c) => c.id === k.dataset.kit);
        const novos = (col ? col.items : []).filter((id) => S.byId.has(id) && instalavel(S.byId.get(id)) && !S.stack.includes(id));
        S.stack.push(...novos); salvarStack(); toast(`${novos.length} itens adicionados à stack`); abrirGaveta(true);
        return;
      }
      const r = e.target.closest('[data-remover]');
      if (r) { alternarStack(r.dataset.remover); return; }
      if (e.target.closest('#limparStack')) { S.stack = []; salvarStack(); return; }
      if (e.target.closest('#compartilharStack')) {
        copiar(location.origin + location.pathname + '#/stack?ids=' + S.stack.map(encodeURIComponent).join(','));
        return;
      }
      if (e.target.closest('#gaveta a')) abrirGaveta(false);
      if (e.target.closest('#paletaLista a')) abrirPaleta(false);
    });
    $('#stackBtn').addEventListener('click', () => abrirGaveta(true));
    document.addEventListener('change', (e) => {
      const cb = e.target.closest('input[data-passo]');
      if (!cb) return;
      if (cb.dataset.projeto) {
        const i = +cb.dataset.passo;
        atualizarProjeto(cb.dataset.projeto, (pr) => { const s = new Set(pr.progresso || []); if (cb.checked) s.add(i); else s.delete(i); pr.progresso = [...s]; });
        rota({ manterScroll: true });
        if (cb.checked) toast('Passo concluído');
        return;
      }
      const id = cb.dataset.jornada;
      const i = +cb.dataset.passo;
      const atual = new Set(progresso(id));
      if (cb.checked) atual.add(i); else atual.delete(i);
      store.set('ta-jornada-' + id, [...atual]);
      rota({ manterScroll: true });
      if (cb.checked) toast('Passo concluído');
    });
    $('#fecharGaveta').addEventListener('click', () => abrirGaveta(false));
    $('#veu').addEventListener('click', () => abrirGaveta(false));
    $('#buscaBtn').addEventListener('click', () => abrirPaleta(true));
    $('#paleta').addEventListener('click', (e) => { if (e.target.id === 'paleta') abrirPaleta(false); });
    $('#menuBtn').addEventListener('click', () => {
      const n = $('#nav');
      n.classList.toggle('aberta');
      $('#menuBtn').setAttribute('aria-expanded', String(n.classList.contains('aberta')));
    });
    $('#paletaInput').addEventListener('input', (e) => desenharPaleta(e.target.value));
    $('#paletaInput').addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); moverPaleta(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); moverPaleta(-1); }
      else if (e.key === 'Enter') {
        e.preventDefault();
        const it = resPaleta[selPaleta];
        if (!it) return;
        if (e.shiftKey) { alternarStack(it.id); return; }
        abrirPaleta(false); location.hash = urlItem(it);
      }
    });
    document.addEventListener('keydown', (e) => {
      const emCampo = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '');
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); abrirPaleta(!$('#paleta').classList.contains('aberta')); }
      else if (e.key === '/' && !emCampo) { e.preventDefault(); abrirPaleta(true); }
      else if (e.key === 'Escape') { abrirPaleta(false); abrirGaveta(false); }
    });
    window.addEventListener('hashchange', () => { S.limite = 60; rota(); });
  }

  async function iniciar() {
    try {
      await carregar();
    } catch (e) {
      $('#app').innerHTML = `<div class="wrap" style="padding:80px 0"><div class="vazio"><p class="h3">Não consegui carregar o catálogo</p>
        <p>${location.protocol === 'file:' ? 'Abra a central por um servidor: <span class="mono">python3 tools/admin.py</span> ou <span class="mono">python3 -m http.server -d dist</span>.' : esc(e.message)}</p></div></div>`;
      return;
    }
    const h = hub();
    $('#socials').textContent = (h.socials || []).join(' · ');
    if (h.githubRepo) { const rl = $('#repoLink'); rl.hidden = false; rl.href = `https://github.com/${h.githubRepo}`; rl.target = '_blank'; rl.rel = 'noopener'; }
    const yt = (h.cta || {}).youtube;
    if (yt && urlSegura(yt.url)) { const yl = $('#ytLink'); yl.hidden = false; yl.href = yt.url; }
    lerRetornoDoEmail();
    if (SB()) { try { await Promise.race([carregarSessao(), new Promise((r) => setTimeout(r, 4000))]); } catch (e) { /* segue sem sessão */ } }
    atualizarFavs();
    atualizarChipProjeto();
    atualizarConta();
    $('#gaveta').inert = true;
    ligar();
    salvarStack();
    rota();
  }
  iniciar();
})();
