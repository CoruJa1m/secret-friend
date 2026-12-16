const simbolos = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="gato" viewBox="0 0 100 90">
<polygon points="10,44 16,4 46,24" fill="currentColor"/><polygon points="90,44 84,4 54,24" fill="currentColor"/>
<polygon points="19,36 21,16 36,26" fill="#FBEAF0"/><polygon points="81,36 79,16 64,26" fill="#FBEAF0"/>
<ellipse cx="50" cy="54" rx="41" ry="33" fill="currentColor"/>
<ellipse cx="34" cy="50" rx="5" ry="7" fill="#4B1528"/><ellipse cx="66" cy="50" rx="5" ry="7" fill="#4B1528"/>
<circle cx="35.5" cy="47" r="1.8" fill="#fff"/><circle cx="67.5" cy="47" r="1.8" fill="#fff"/>
<polygon points="45,62 55,62 50,68" fill="#993556"/>
<path d="M50 68 Q44 75 38 71 M50 68 Q56 75 62 71" stroke="#4B1528" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M8 58 L28 62 M8 68 L28 66 M92 58 L72 62 M92 68 L72 66" stroke="#4B1528" stroke-width="1.6" stroke-linecap="round"/>
</symbol>
<symbol id="pata" viewBox="0 0 60 60"><ellipse cx="30" cy="38" rx="15" ry="12" fill="currentColor"/>
<circle cx="11" cy="24" r="6.5" fill="currentColor"/><circle cx="23" cy="12" r="6.5" fill="currentColor"/>
<circle cx="37" cy="12" r="6.5" fill="currentColor"/><circle cx="49" cy="24" r="6.5" fill="currentColor"/></symbol>
</defs></svg>`;

const gato = (cls, cor, tam) => `<svg class="deco ${cls}" width="${tam}" height="${tam * 0.9}" style="color:${cor}"><use href="#gato"/></svg>`;
const pata = (estilo) => `<svg class="deco" width="26" height="26" style="color:#ED93B1;opacity:.5;${estilo}"><use href="#pata"/></svg>`;

document.body.insertAdjacentHTML('afterbegin', simbolos
  + gato('tl', '#F0997B', 76) + gato('tr', '#B5A4E8', 76)
  + gato('bl', '#ED93B1', 96) + gato('br', '#F5C4B3', 96)
  + pata('left:46%;top:8px;transform:rotate(10deg)')
  + pata('left:8%;top:40%;transform:rotate(-20deg)')
  + pata('right:7%;top:55%;transform:rotate(25deg)')
  + pata('left:42%;bottom:70px;transform:rotate(-15deg)')
  + pata('left:54%;bottom:44px;transform:rotate(20deg)'));

// Faz cair vários emojis do topo da tela
function chuva(emoji, quantidade = 25) {
  for (let i = 0; i < quantidade; i++) {
    const h = document.createElement('span');
    h.className = 'coracao'; h.textContent = emoji;
    h.style.left = Math.random() * 95 + 'vw';
    h.style.animationDelay = Math.random() * 1.5 + 's';
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 5500);
  }
}

// Motor de quiz usado em Amor, Culinária e Gatos.
// Cada opção é [texto, chave ou lista de chaves]; cada chave escolhida ganha 1 ponto.
function quiz({ perguntas, resultado, carregando = 'Calculando...' }) {
  const caixa = document.getElementById('quiz');
  let atual, pontos;

  function comecar() { atual = 0; pontos = {}; mostrar(); }

  function mostrar() {
    const p = perguntas[atual];
    caixa.innerHTML = `<div class="card quiz">
      <div class="progresso"><span style="width:${atual / perguntas.length * 100}%"></span></div>
      <p class="contador">Pergunta ${atual + 1} de ${perguntas.length}</p>
      <h3>${p.texto}</h3>
      <div class="opcoes"></div>
    </div>`;
    const opcoes = caixa.querySelector('.opcoes');
    p.opcoes.forEach(([texto, chaves]) => {
      const b = document.createElement('button');
      b.className = 'btn suave'; b.textContent = texto;
      b.onclick = () => {
        [].concat(chaves || []).forEach(k => { pontos[k] = (pontos[k] || 0) + 1; });
        atual++;
        atual < perguntas.length ? mostrar() : finalizar();
      };
      opcoes.appendChild(b);
    });
  }

  function finalizar() {
    caixa.innerHTML = `<div class="card quiz"><p class="saida pulsar">${carregando}</p></div>`;
    setTimeout(() => {
      const r = resultado(pontos);
      caixa.innerHTML = `<div class="card quiz resultado">${r.html}
        <br><button class="btn" data-refazer>Refazer o quiz</button></div>`;
      caixa.querySelector('[data-refazer]').onclick = comecar;
      if (r.depois) r.depois();
    }, 2000);
  }

  comecar();
}

// Chave com mais pontos; em caso de empate vale a ordem da lista
const vencedor = (pontos, ordem) => ordem.reduce((a, b) => (pontos[b] || 0) > (pontos[a] || 0) ? b : a);

const paginas = {
  amor() {
    quiz({
      carregando: 'Consultando as estrelas... 🔮',
      perguntas: [
        { texto: 'Qual seria o primeiro encontro ideal?', opcoes: [['Jantar à luz de velas'], ['Cinema com pipoca'], ['Piquenique no parque'], ['Maratona de série em casa']] },
        { texto: 'Que mensagem você mais gosta de receber?', opcoes: [['Bom dia com coraçãozinho'], ['Meme engraçado'], ['Áudio de 5 minutos'], ['Um poema']] },
        { texto: 'Qual qualidade é indispensável?', opcoes: [['Senso de humor'], ['Inteligência'], ['Lealdade'], ['Gostar de gatos']] },
        { texto: 'Para onde vocês viajariam juntos?', opcoes: [['Praia'], ['Montanha com fondue'], ['Europa'], ['Disney']] },
        { texto: 'Qual seria a música do casal?', opcoes: [['Uma bem romântica'], ['Sertanejo sofrência'], ['Pop internacional'], ['Funk, sem vergonha']] }
      ],
      resultado: () => ({
        html: `<p class="contador">Seu amor secreto é...</p>
          <h2 class="revelacao">Eduardo Bolsonaro</h2>
          <p class="saida">💘 100% de compatibilidade 💘</p>
          <p>Todas as respostas levaram ao mesmo lugar. Pode refazer quantas vezes quiser: o destino já decidiu. 😌</p>`,
        depois: () => chuva('💗')
      })
    });
  },

  culinaria() {
    const pratos = {
      feijoada: { nome: 'Feijoada', emoji: '🍲', texto: 'Clássica, intensa e boa de compartilhar. Você é almoço de domingo com a família inteira.', receita: 'Feijão preto cozido com carnes de porco e linguiça, servido com arroz, couve refogada, farofa e laranja.' },
      moqueca: { nome: 'Moqueca', emoji: '🐟', texto: 'Colorida, perfumada e com cheiro de praia. Você é leve, mas tem personalidade.', receita: 'Peixe em postas cozido em panela de barro com tomate, pimentão, cebola, leite de coco, azeite de dendê e coentro.' },
      paodequeijo: { nome: 'Pão de queijo', emoji: '🧀', texto: 'Quentinho, acolhedor e impossível comer só um. Todo mundo gosta de você.', receita: 'Polvilho escaldado com leite e óleo, misturado com ovos e queijo meia cura ralado. Faça bolinhas e asse até dourar.' },
      brigadeiro: { nome: 'Brigadeiro', emoji: '🍫', texto: 'Doce, festeira e a estrela de qualquer aniversário. Ninguém resiste a você.', receita: 'Leite condensado, chocolate em pó e manteiga no fogo baixo, mexendo até desgrudar da panela. Enrole e passe no granulado.' },
      acaraje: { nome: 'Acarajé', emoji: '🌶️', texto: 'Picante, cheia de energia e com muita história. Você não passa despercebida.', receita: 'Massa de feijão-fradinho com cebola, frita no dendê e recheada com vatapá, caruru, camarão seco e pimenta.' },
      coxinha: { nome: 'Coxinha', emoji: '🍗', texto: 'Simples, crocante por fora e macia por dentro. A rainha do lanche e da festa.', receita: 'Massa de caldo de frango com farinha, recheada com frango desfiado e requeijão, empanada e frita.' }
    };
    quiz({
      carregando: 'Mexendo as panelas... 🥄',
      perguntas: [
        { texto: 'Qual é o seu momento favorito do dia?', opcoes: [['Almoço de domingo', 'feijoada'], ['Café da tarde', 'paodequeijo'], ['A hora da sobremesa', 'brigadeiro'], ['Lanchinho na rua', ['coxinha', 'acaraje']]] },
        { texto: 'Escolha um lugar:', opcoes: [['Praia', ['moqueca', 'acaraje']], ['Fazenda em Minas', 'paodequeijo'], ['Boteco com os amigos', ['coxinha', 'feijoada']], ['Festa de aniversário', 'brigadeiro']] },
        { texto: 'Quanto de pimenta você aguenta?', opcoes: [['Muita, quanto mais melhor', 'acaraje'], ['Só um pouquinho', 'moqueca'], ['Nenhuma, obrigada', ['brigadeiro', 'paodequeijo']], ['Depende do prato', ['feijoada', 'coxinha']]] },
        { texto: 'Como você prefere comer?', opcoes: [['Prato cheio, sem pressa', 'feijoada'], ['Com as mãos', ['coxinha', 'paodequeijo']], ['De colher, direto da panela', 'brigadeiro'], ['Com vista para o mar', ['moqueca', 'acaraje']]] },
        { texto: 'Escolha uma cor:', opcoes: [['Preto', 'feijoada'], ['Amarelo', ['paodequeijo', 'acaraje']], ['Laranja', ['moqueca', 'coxinha']], ['Marrom chocolate', 'brigadeiro']] }
      ],
      resultado: pontos => {
        const p = pratos[vencedor(pontos, Object.keys(pratos))];
        return {
          html: `<p class="contador">O prato que combina com você é...</p>
            <div class="emoji-grande">${p.emoji}</div>
            <h2 class="revelacao">${p.nome}</h2>
            <p>${p.texto}</p>
            <details class="card"><summary>Ver a receita</summary><p>${p.receita}</p></details>`,
          depois: () => chuva(p.emoji, 15)
        };
      }
    });
  },

  gatos() {
    const gatos = {
      tigrado: { nome: 'Tigrado cinza', cor: '#8E8E93', texto: 'Aventureira e curiosa. Você explora cada canto da casa e sempre descobre algo novo.' },
      preto: { nome: 'Gato preto', cor: '#2B2B2E', texto: 'Misteriosa e elegante. Dá sorte para quem tem você por perto.' },
      tricolor: { nome: 'Tricolor', cor: '#E6A15C', texto: 'Cheia de personalidade e um pouquinho temperamental. Faz o que quer, quando quer, e todo mundo ama.' },
      laranja: { nome: 'Laranjinha', cor: '#F08A3C', texto: 'Carinhosa, comilona e um pouco desastrada. Sua especialidade é dormir no colo dos outros.' },
      branco: { nome: 'Gato branco', cor: '#F4F1F2', texto: 'Delicada e tranquila. Gosta de um cantinho no sol e de tudo bem arrumadinho.' },
      frajola: { nome: 'Frajola', cor: '#3A3A3D', texto: 'Brincalhona e engraçada. A palhaça da turma, sempre aprontando alguma.' }
    };
    quiz({
      carregando: 'Farejando sua personalidade... 🐾',
      perguntas: [
        { texto: 'Num domingo de chuva, você está...', opcoes: [['Dormindo o dia inteiro', 'laranja'], ['Olhando a janela, misteriosa', 'preto'], ['Explorando a casa', 'tigrado'], ['Fazendo o que der na telha', 'tricolor']] },
        { texto: 'Chegou visita estranha. Você...', opcoes: [['Vai cheirar e investigar', 'tigrado'], ['Se esconde embaixo da cama', 'branco'], ['Dá atenção só se quiser', 'tricolor'], ['Já sobe no colo', 'laranja']] },
        { texto: 'Brinquedo favorito?', opcoes: [['Caixa de papelão', 'frajola'], ['Laser', 'tigrado'], ['Novelo de lã', 'branco'], ['Derrubar o copo da mesa', ['tricolor', 'frajola']]] },
        { texto: 'Seu horário preferido?', opcoes: [['Madrugada', 'preto'], ['Bem cedo, pedindo comida', 'laranja'], ['Tarde, deitada no sol', 'branco'], ['Qualquer hora serve para bagunça', 'frajola']] },
        { texto: 'Seus amigos te descrevem como...', opcoes: [['Misteriosa', 'preto'], ['Elegante', 'branco'], ['Engraçada', 'frajola'], ['Independente', ['tigrado', 'tricolor']]] }
      ],
      resultado: pontos => {
        const g = gatos[vencedor(pontos, Object.keys(gatos))];
        return {
          html: `<p class="contador">O gato que é você é...</p>
            <svg class="gato-res" width="140" height="126" style="color:${g.cor}"><use href="#gato"/></svg>
            <h2 class="revelacao">${g.nome}</h2>
            <p>${g.texto}</p>`,
          depois: () => chuva('🐾', 15)
        };
      }
    });
  },

  filmes() {
    const estreia = new Date('2026-12-25T00:00');
    const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
    const dias = Math.round((estreia - hoje) / 864e5);
    document.getElementById('contagem').textContent =
      dias > 1 ? `Faltam ${dias} dias!` : dias === 1 ? 'É amanhã!' : dias === 0 ? 'É hoje!! 🍿' : 'Esperamos que tenha gostado do filme! 🎬';
    document.getElementById('abrir').onclick = e => {
      e.target.hidden = true;
      document.getElementById('ingresso').hidden = false;
      chuva('🍿', 20);
    };
  },

  viagens() {
    const botoes = document.querySelectorAll('[data-filtro]');
    botoes.forEach(b => b.onclick = () => {
      botoes.forEach(x => x.classList.toggle('ativo', x === b));
      document.querySelectorAll('[data-cont]').forEach(c => {
        c.hidden = b.dataset.filtro !== 'todos' && c.dataset.cont !== b.dataset.filtro;
      });
    });
  },

  jogos() {
    // Abas: alterna entre os dois jogos
    const abas = document.querySelectorAll('[data-jogo]');
    abas.forEach(b => b.onclick = () => {
      abas.forEach(x => x.classList.toggle('ativo', x === b));
      document.getElementById('esconde').hidden = b.dataset.jogo !== 'esconde';
      document.getElementById('memoria').hidden = b.dataset.jogo !== 'memoria';
    });

    // Ache os gatinhos: cada <use class="escondido"> na cena é um gatinho
    const NS = 'http://www.w3.org/2000/svg';
    const cena = document.getElementById('cena');
    const marcas = document.getElementById('marcas');
    const achados = document.getElementById('achados');
    const botaoDica = document.getElementById('dica');
    const escondidos = [...cena.querySelectorAll('.escondido')].map(el => {
      const n = a => parseFloat(el.getAttribute(a));
      const w = n('width'), h = n('height');
      return { x: n('x') + w / 2, y: n('y') + h / 2, r: Math.max(9, Math.max(w, h) * 0.65) };
    });
    const DICAS = 3;
    let erros, dicas, inicio, fim, relogio;

    // --- Zoom e movimento: mexe no viewBox do SVG ---
    const L = 600, A = 400, ZOOM_MAX = 4;
    let vb;
    const aplicar = () => {
      cena.setAttribute('viewBox', `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
      cena.classList.toggle('ampliada', vb.w < L);
    };
    const paraCena = (cx, cy) => new DOMPoint(cx, cy).matrixTransform(cena.getScreenCTM().inverse());
    function zoom(fator, cx = vb.x + vb.w / 2, cy = vb.y + vb.h / 2) {
      const w = Math.min(L, Math.max(L / ZOOM_MAX, vb.w / fator)), h = w * A / L;
      vb = { x: cx - (cx - vb.x) * w / vb.w, y: cy - (cy - vb.y) * h / vb.h, w, h };
      mover(0, 0);
    }
    function mover(dx, dy) {
      vb.x = Math.min(Math.max(vb.x + dx, 0), L - vb.w);
      vb.y = Math.min(Math.max(vb.y + dy, 0), A - vb.h);
      aplicar();
    }
    const verTudo = () => { vb = { x: 0, y: 0, w: L, h: A }; aplicar(); };
    document.getElementById('zoom-mais').onclick = () => zoom(1.5);
    document.getElementById('zoom-menos').onclick = () => zoom(1 / 1.5);
    document.getElementById('zoom-tudo').onclick = verTudo;
    cena.addEventListener('wheel', e => {
      e.preventDefault();
      const p = paraCena(e.clientX, e.clientY);
      zoom(e.deltaY < 0 ? 1.25 : 0.8, p.x, p.y);
    }, { passive: false });

    // Um dedo/mouse: arrasta (ou toca, se quase não se mexeu). Dois dedos: pinça.
    const dedos = new Map();
    let arrastou = false, origem, pinca;
    const distancia = () => { const [a, b] = [...dedos.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
    cena.addEventListener('pointerdown', e => {
      try { cena.setPointerCapture(e.pointerId); } catch { /* ponteiro já liberado */ }
      dedos.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (dedos.size === 1) { arrastou = false; origem = { x: e.clientX, y: e.clientY }; }
      else { arrastou = true; pinca = distancia(); }
    });
    cena.addEventListener('pointermove', e => {
      const antes = dedos.get(e.pointerId);
      if (!antes) return;
      dedos.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (dedos.size === 2) {
        const d = distancia(), [a, b] = [...dedos.values()];
        const c = paraCena((a.x + b.x) / 2, (a.y + b.y) / 2);
        zoom(d / pinca, c.x, c.y); pinca = d;
        return;
      }
      if (Math.hypot(e.clientX - origem.x, e.clientY - origem.y) > 6) arrastou = true;
      if (arrastou) {
        const escala = vb.w / cena.getBoundingClientRect().width;
        mover((antes.x - e.clientX) * escala, (antes.y - e.clientY) * escala);
      }
    });
    const soltar = e => {
      if (!dedos.has(e.pointerId)) return;
      if (e.type === 'pointerup' && dedos.size === 1 && !arrastou) tocar(paraCena(e.clientX, e.clientY));
      dedos.delete(e.pointerId);
    };
    cena.addEventListener('pointerup', soltar);
    cena.addEventListener('pointercancel', soltar);

    // --- Jogo ---
    function circulo(g, classe, r) {
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', g.x); c.setAttribute('cy', g.y); c.setAttribute('r', r);
      c.setAttribute('class', classe);
      c.setAttribute('vector-effect', 'non-scaling-stroke');
      marcas.appendChild(c);
      return c;
    }
    const tempo = () => {
      const s = Math.floor(((fim || Date.now()) - inicio) / 1000);
      return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    };
    function placar() {
      const total = escondidos.filter(g => g.achado).length;
      achados.textContent = total === escondidos.length
        ? `Achou todos em ${tempo()} com ${erros} ${erros === 1 ? 'erro' : 'erros'}! 🎉`
        : `${total} de ${escondidos.length} · Erros: ${erros} · ⏱ ${tempo()}`;
      botaoDica.textContent = `💡 Dica (${dicas})`;
      botaoDica.disabled = dicas === 0 || total === escondidos.length;
      return total;
    }
    function recomecar() {
      erros = 0; dicas = DICAS; inicio = Date.now(); fim = null;
      marcas.innerHTML = '';
      escondidos.forEach(g => g.achado = false);
      verTudo(); placar();
      clearInterval(relogio);
      relogio = setInterval(placar, 1000);
    }
    function tocar(p) {
      if (fim) return;
      const g = escondidos.find(g => !g.achado && Math.hypot(g.x - p.x, g.y - p.y) <= g.r);
      if (g) {
        g.achado = true;
        circulo(g, 'marca', g.r + 2);
        if (escondidos.every(g => g.achado)) {
          fim = Date.now(); clearInterval(relogio);
          chuva('🐱', 30);
        }
      } else {
        erros++;
        const x = circulo(p, 'marca-erro', 6);
        setTimeout(() => x.remove(), 700);
      }
      placar();
    }
    // A dica mostra só a região (não o lugar exato) de um gatinho que falta
    botaoDica.onclick = () => {
      const faltam = escondidos.filter(g => !g.achado);
      if (!faltam.length || !dicas || marcas.querySelector('.marca-dica')) return;
      const g = faltam[Math.floor(Math.random() * faltam.length)];
      const ang = Math.random() * Math.PI * 2;
      dicas--; verTudo(); placar();
      const d = circulo({ x: g.x + Math.cos(ang) * 18, y: g.y + Math.sin(ang) * 18 }, 'marca-dica', 45);
      setTimeout(() => d.remove(), 2500);
    };
    document.getElementById('recomecar').onclick = recomecar;
    recomecar();

    // Jogo da memória
    const tabuleiro = document.getElementById('tabuleiro');
    const info = document.getElementById('info');
    const faces = ['🐱', '🐟', '🎀', '🍓', '🌸', '⭐'];
    let abertas, jogadas, pares;
    function iniciar() {
      abertas = []; jogadas = 0; pares = 0;
      info.textContent = 'Jogadas: 0';
      tabuleiro.innerHTML = '';
      [...faces, ...faces].sort(() => Math.random() - 0.5).forEach(f => {
        const c = document.createElement('button');
        c.className = 'carta'; c.dataset.face = f; c.setAttribute('aria-label', 'carta virada');
        c.onclick = () => virar(c);
        tabuleiro.appendChild(c);
      });
    }
    function virar(c) {
      if (abertas.length === 2 || c.classList.contains('aberta') || c.classList.contains('par')) return;
      c.classList.add('aberta'); c.textContent = c.dataset.face; abertas.push(c);
      if (abertas.length < 2) return;
      jogadas++; info.textContent = 'Jogadas: ' + jogadas;
      const [a, b] = abertas;
      if (a.dataset.face === b.dataset.face) {
        a.classList.add('par'); b.classList.add('par'); abertas = []; pares++;
        if (pares === faces.length) info.textContent = 'Você ganhou em ' + jogadas + ' jogadas!';
      } else {
        setTimeout(() => {
          [a, b].forEach(x => { x.classList.remove('aberta'); x.textContent = ''; });
          abertas = [];
        }, 800);
      }
    }
    document.getElementById('reiniciar').onclick = iniciar;
    iniciar();
  }
};

const fn = paginas[document.body.dataset.page];
if (fn) fn();
