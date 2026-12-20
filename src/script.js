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

// Arquivos e links do presente: troque aqui quando estiverem prontos
const ARQUIVOS = {
  comidas: '../assets/comidas-do-brasil.pdf',
  edits: 'https://canva.link/3cu7o8xy2a8y4tb',
  canva: 'https://canva.link/3e50r41rjwm6pwq' // cole aqui o link da página do Canva para pintar gatos
};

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

const paginas = {
  amor() {
    quiz({
      carregando: 'Calculando...',
      perguntas: [
        { texto: 'Qual seria o primeiro encontro ideal?', opcoes: [['Jantar à luz de velas'], ['Cinema com pipoca'], ['Piquenique no parque'], ['Maratona de série em casa']] },
        { texto: 'Que mensagem você mais gosta de receber?', opcoes: [['Bom dia com coraçãozinho'], ['Meme engraçado'], ['Áudio de 5 minutos'], ['Um poema']] },
        { texto: 'Qual qualidade é indispensável?', opcoes: [['Senso de humor'], ['Inteligência'], ['Lealdade'], ['Gostar de gatos']] },
        { texto: 'Para onde vocês viajariam juntos?', opcoes: [['Praia'], ['Montanha com fondue'], ['Europa'], ['Disney']] },
        { texto: 'Qual seria a música do casal?', opcoes: [['Uma bem romântica'], ['Sertanejo sofrência'], ['Pop internacional'], ['Funk, sem vergonha']] }
      ],
      resultado: () => ({
        html: `<p class="contador">Seu amor secreto é...</p>
          <h2 class="revelacao">Renan Bolsonaro</h2>
          <p class="saida">100% de compatibilidade</p>
          <p>Todas as respostas levaram ao mesmo lugar. Pode refazer quantas vezes quiser: o resultado vai ser o mesmo.</p>
          <a class="btn" href="${ARQUIVOS.edits}" target="_blank" rel="noopener">Ver Momentos</a><br>`,
        depois: () => chuva('💗')
      })
    });
  },

  culinaria() {
    // Cada comida tem 3 características; vence a que bater com mais respostas
    const comidas = [
      { nome: 'Feijoada', emoji: '🍲', tags: ['salgado', 'quente', 'caprichado'], texto: 'Bem servida, quentinha e com tudo que tem direito: arroz, couve, farofa e laranja.' },
      { nome: 'Pão de queijo', emoji: '🧀', tags: ['salgado', 'quente', 'leve'], texto: 'Saindo do forno, crocante por fora e puxa-puxa por dentro. Perfeito com um cafezinho.' },
      { nome: 'Salpicão', emoji: '🥗', tags: ['salgado', 'gelado', 'caprichado'], texto: 'Frango desfiado, legumes, maionese e muita batata palha por cima. Geladinho e caprichado.' },
      { nome: 'Sanduíche natural', emoji: '🥪', tags: ['salgado', 'gelado', 'leve'], texto: 'Pão macio, frango com cenoura e requeijão. Leve, fresquinho e prático.' },
      { nome: 'Bolo de cenoura com chocolate', emoji: '🍰', tags: ['doce', 'quente', 'caprichado'], texto: 'Fofinho, morno e com aquela cobertura de chocolate que escorre. Café da tarde completo.' },
      { nome: 'Brigadeiro de colher', emoji: '🍫', tags: ['doce', 'quente', 'leve'], texto: 'Direto da panela, ainda quentinho, de colher mesmo. Sem culpa nenhuma.' },
      { nome: 'Pudim de leite', emoji: '🍮', tags: ['doce', 'gelado', 'caprichado'], texto: 'Lisinho, geladinho e com bastante calda de caramelo. Clássico de almoço de domingo.' },
      { nome: 'Açaí na tigela', emoji: '🍇', tags: ['doce', 'gelado', 'leve'], texto: 'Bem gelado, com banana, granola e leite condensado. Refrescante do jeito que você quer.' }
    ];
    quiz({
      carregando: 'Escolhendo...',
      perguntas: [
        { texto: 'Você está com vontade de algo...', opcoes: [['Salgado', 'salgado'], ['Doce', 'doce']] },
        { texto: 'Quente ou gelado?', opcoes: [['Quente', 'quente'], ['Gelado', 'gelado']] },
        { texto: 'Quanta fome?', opcoes: [['Pouca, algo leve', 'leve'], ['Muita', 'caprichado']] }
      ],
      resultado: pontos => {
        const placar = c => c.tags.reduce((t, k) => t + (pontos[k] || 0), 0);
        const c = comidas.reduce((a, b) => placar(b) > placar(a) ? b : a);
        return {
          html: `<p class="contador">Você está com vontade de...</p>
            <h2 class="revelacao">${c.nome}</h2>
            <p>${c.texto}</p>
            <a class="btn" href="${ARQUIVOS.comidas}" download>Baixar PDF de comidas dos estados</a><br>`,
          depois: () => chuva(c.emoji, 15)
        };
      }
    });
  },

  gatos() {
    const caixa = document.getElementById('quiz');
    // Mostra uma pergunta; cada opção é [texto, ação]
    function tela(titulo, opcoes, aviso = '') {
      caixa.innerHTML = `<div class="card quiz"><h3>${titulo}</h3><div class="opcoes"></div>
        <p class="saida">${aviso}</p></div>`;
      opcoes.forEach(([texto, acao]) => {
        const b = document.createElement('button');
        b.className = 'btn suave'; b.textContent = texto; b.onclick = acao;
        caixa.querySelector('.opcoes').appendChild(b);
      });
    }
    const p1 = aviso => tela('Você gosta de gatos?', [
      ['Sim', () => p2()],
      ['Não', () => p1('Resposta errada, tenta de novo')]
    ], aviso);
    const p2 = aviso => tela('Gostaaaaa mtttT???????', [
      ['SIMMMMM', liberar],
      ['Só um pouquinho', () => p2('Pensa melhor')]
    ], aviso);
    function liberar() {
      const link = ARQUIVOS.canva
        ? `<a class="btn" href="${ARQUIVOS.canva}" target="_blank" rel="noopener">Pintar gatinhos</a>`
        : `<button class="btn" disabled>Pintar gatinhos (em breve)</button>`;
      caixa.innerHTML = `<div class="card quiz resultado">
        <svg class="gato-res" width="140" height="126" style="color:#F0997B"><use href="#gato"/></svg>
        <h2 class="revelacao">Eu sabia</h2>
        <p>Agora pode pintar uns gatos:</p>${link}</div>`;
      chuva('🐾', 20);
    }
    p1();
  },

  jogos() {
    const capa = id => `https://cdn.cloudflare.steamstatic.com/steam/apps/${id}/header.jpg`;
    const jogos = [
      {
        nome: 'Hollow Knight', img: capa(367520), ficha: 'Team Cherry · 2017',
        fatos: [
          'Foi feito por um estúdio minúsculo de Adelaide, na Austrália: a Team Cherry tinha só três pessoas no núcleo da equipe.',
          'Ele nasceu de um protótipo feito numa game jam, chamado Hungry Knight.',
          'O desenvolvimento foi bancado por um Kickstarter em 2014, que pedia cerca de 35 mil dólares australianos.',
          'Os personagens não falam nenhuma língua de verdade: as vozes são uma língua inventada, cheia de sons e resmungos.',
          'A trilha sonora é do compositor Christopher Larkin, que também fez a de Silksong.',
          'Silksong começou como uma DLC com a Hornet de protagonista, cresceu tanto que virou um jogo inteiro e só saiu em setembro de 2025.'
        ]
      },
      {
        nome: 'Bloons TD 6', img: capa(960090), ficha: 'Ninja Kiwi · 2018',
        fatos: [
          'A Ninja Kiwi é da Nova Zelândia, e "kiwi" é o apelido dos neozelandeses.',
          'O primeiro Bloons, de 2007, nem era tower defense: era um jogo de mirar e jogar dardos nos balões.',
          'MOAB é sigla de "Massive Ornary Air Blimp", e o BAD é o "Big Airship of Doom".',
          'Os heróis, como o Quincy, foram uma das grandes novidades do BTD6 em relação aos jogos anteriores.',
          'A série toda gira em torno de macacos estourando balões, uma ideia que já tem mais de 15 anos.'
        ]
      },
      {
        nome: 'Lethal Company', img: capa(1966720), ficha: 'Zeekerss · 2023',
        fatos: [
          'Foi feito praticamente por uma pessoa só, o desenvolvedor conhecido como Zeekerss.',
          'Saiu em acesso antecipado em outubro de 2023 e vendeu milhões de cópias em poucos meses, quase sem marketing.',
          'O chat de voz por proximidade é um dos segredos do sucesso: quando um amigo morre, você para de ouvir ele.',
          'O visual meio "PS1" é proposital e ajuda a deixar tudo mais assustador.',
          'O Hoarding Bug virou meme com o seu "Yippee!" e acabou ficando querido pela comunidade, mesmo sendo um monstro.'
        ]
      },
      {
        nome: 'DEVOUR', img: capa(1274570), ficha: 'Straight Back Games · 2021',
        fatos: [
          'É um terror cooperativo para até 4 pessoas, em que vocês são membros de uma seita tentando deter o líder possuído.',
          'No primeiro mapa, a Fazenda, a vilã é a Anna, possuída pelo demônio Azazel.',
          'Para vencer, é preciso queimar bodes num altar enquanto a Anna fica cada vez mais rápida e agressiva.',
          'Ficou famoso por causa de streamers e youtubers jogando com os amigos e gritando juntos.'
        ]
      },
      {
        nome: 'Life is Strange', img: capa(319630), ficha: 'Dontnod · 2015',
        fatos: [
          'Foi feito pela Dontnod, um estúdio de Paris, e publicado pela Square Enix.',
          'Saiu em 5 episódios ao longo de 2015, como uma série de TV.',
          'A borboleta azul do começo é uma referência ao "efeito borboleta": pequenas escolhas, grandes consequências.',
          'A história se passa em Arcadia Bay, uma cidadezinha fictícia do Oregon, nos Estados Unidos.',
          'A música "Obstacles", da banda francesa Syd Matters, virou praticamente o hino do jogo.'
        ]
      },
      {
        nome: 'Detroit: Become Human', img: capa(1222140), ficha: 'Quantic Dream · 2018',
        fatos: [
          'Tudo começou com "Kara", uma demo técnica de 2012, e a mesma atriz, Valorie Curry, voltou para interpretar a Kara no jogo.',
          'A história se passa em Detroit, no ano de 2038.',
          'Segundo o estúdio, o roteiro passou de 2 mil páginas, por causa de todas as ramificações.',
          'Os fluxogramas no fim de cada capítulo mostram tudo o que poderia ter acontecido com outras escolhas.',
          'A Chloe, a androide do menu principal, reage ao seu progresso e, no fim, pode pedir para ser libertada.',
          'Foi exclusivo de PlayStation 4 no lançamento e só chegou ao PC no fim de 2019.'
        ]
      }
    ];
    const abas = document.getElementById('abas-jogos');
    const caixa = document.getElementById('jogo');
    function mostrar(j) {
      [...abas.children].forEach(b => b.classList.toggle('ativo', b.textContent === j.nome));
      caixa.innerHTML = `<div class="card jogo-card">
        <img class="capa" src="${j.img}" alt="${j.nome}">
        <h2>${j.nome}</h2>
        <p class="contador">${j.ficha}</p>
        <ol class="fatos">${j.fatos.map(f => `<li>${f}</li>`).join('')}</ol>
      </div>`;
    }
    jogos.forEach(j => {
      const b = document.createElement('button');
      b.className = 'btn suave'; b.textContent = j.nome;
      b.onclick = () => mostrar(j);
      abas.appendChild(b);
    });
    mostrar(jogos[0]);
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
  }
};

const fn = paginas[document.body.dataset.page];
if (fn) fn();
