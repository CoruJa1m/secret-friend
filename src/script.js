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
          <p>Pode refazer, vai dar ele de novo kkkkk</p>
          <a class="btn" href="${ARQUIVOS.edits}" target="_blank" rel="noopener">Ver Momentos</a><br>`,
        depois: () => chuva('💗')
      })
    });
  },

  culinaria() {
    // Cada comida tem 3 características; vence a que bater com mais respostas
    const comidas = [
      { nome: 'Feijoada', emoji: '🍲', tags: ['salgado', 'quente', 'caprichado'], texto: 'Com arroz, couve, farofa e laranja. Depois é só cochilar.' },
      { nome: 'Pão de queijo', emoji: '🧀', tags: ['salgado', 'quente', 'leve'], texto: 'Quentinho, saindo do forno, com um café.' },
      { nome: 'Salpicão', emoji: '🥗', tags: ['salgado', 'gelado', 'caprichado'], texto: 'Com muita batata palha por cima, senão não vale.' },
      { nome: 'Sanduíche natural', emoji: '🥪', tags: ['salgado', 'gelado', 'leve'], texto: 'Frango, cenoura e requeijão. Simples e resolve.' },
      { nome: 'Bolo de cenoura com chocolate', emoji: '🍰', tags: ['doce', 'quente', 'caprichado'], texto: 'Com a cobertura de chocolate escorrendo.' },
      { nome: 'Brigadeiro de colher', emoji: '🍫', tags: ['doce', 'quente', 'leve'], texto: 'Direto da panela mesmo.' },
      { nome: 'Pudim de leite', emoji: '🍮', tags: ['doce', 'gelado', 'caprichado'], texto: 'Geladinho e com MUITA calda.' },
      { nome: 'Açaí na tigela', emoji: '🍇', tags: ['doce', 'gelado', 'leve'], texto: 'Com banana, granola e leite condensado até transbordar.' }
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
          'Foi feito por basicamente 3 pessoas, num estúdio minúsculo da Austrália.',
          'Começou como um joguinho de game jam chamado Hungry Knight.',
          'Os bichinhos não falam língua nenhuma, é tudo resmungo inventado.',
          'Silksong era pra ser só uma DLC da Hornet, virou um jogo inteiro e só saiu em 2025, depois de anos de gente esperando.'
        ]
      },
      {
        nome: 'Bloons TD 6', img: capa(960090), ficha: 'Ninja Kiwi · 2018',
        fatos: [
          'O primeiro Bloons nem era tower defense, era só jogar dardo nos balões.',
          'MOAB quer dizer "Massive Ornary Air Blimp". É sério.',
          'A empresa é da Nova Zelândia, por isso o "Kiwi" no nome.'
        ]
      },
      {
        nome: 'Lethal Company', img: capa(1966720), ficha: 'Zeekerss · 2023',
        fatos: [
          'Foi feito praticamente por uma pessoa só, o Zeekerss.',
          'O chat de voz é por proximidade: se seu amigo morre longe, você só para de ouvir ele.',
          'O Hoarding Bug virou o queridinho de todo mundo por causa do "Yippee!", mesmo sendo um monstro.'
        ]
      },
      {
        nome: 'DEVOUR', img: capa(1274570), ficha: 'Straight Back Games · 2021',
        fatos: [
          'Até 4 pessoas tentando parar a Anna, que tá possuída.',
          'Pra ganhar tem que queimar os bodes no altar enquanto ela fica cada vez mais rápida.',
          'Ficou famoso por causa de youtuber jogando com os amigos e gritando.'
        ]
      },
      {
        nome: 'Life is Strange', img: capa(319630), ficha: 'Dontnod · 2015',
        fatos: [
          'Saiu em 5 episódios, tipo série.',
          'A borboleta azul do começo é por causa do "efeito borboleta".',
          'Arcadia Bay não existe, é uma cidade inventada.',
          '"Obstacles", do Syd Matters, é A música do jogo.'
        ]
      },
      {
        nome: 'Detroit: Become Human', img: capa(1222140), ficha: 'Quantic Dream · 2018',
        fatos: [
          'Começou com uma demo de 2012 chamada "Kara", e a mesma atriz voltou pra fazer a Kara no jogo.',
          'Se passa em 2038.',
          'Aquele fluxograma no fim de cada capítulo mostra tudo o que você deixou passar.',
          'A Chloe do menu vai reagindo ao que você faz, e no final pode pedir pra ir embora.'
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
    // Cada lugar é [nome, onde fica, por que é legal]
    const paises = [
      {
        nome: 'Brasil', cont: 'america', resumo: 'Praias, dunas e cachoeiras',
        lugares: [
          ['Fernando de Noronha', 'Pernambuco', 'Mergulhar com tartaruga. Só isso já vale.'],
          ['Lençóis Maranhenses', 'Maranhão', 'Duna branca com lagoa azul no meio, parece mentira.'],
          ['Foz do Iguaçu', 'Paraná', 'As Cataratas. Leva capa de chuva, você vai sair molhada.'],
          ['Bonito', 'Mato Grosso do Sul', 'Rio tão transparente que parece aquário.'],
          ['Gramado', 'Rio Grande do Sul', 'Chocolate, friozinho e tudo iluminado no Natal.']
        ]
      },
      {
        nome: 'Argentina', cont: 'america', resumo: 'Neve, geleiras e tango',
        lugares: [
          ['Bariloche', 'Patagônia', 'Neve e loja de chocolate uma do lado da outra.'],
          ['Perito Moreno', 'El Calafate', 'Uma geleira gigante que de vez em quando solta um pedação na água.'],
          ['Ushuaia', 'Terra do Fogo', 'A cidade do "fim do mundo".'],
          ['Caminito', 'Buenos Aires', 'Casinha colorida e gente dançando tango na rua.']
        ]
      },
      {
        nome: 'Estados Unidos', cont: 'america', resumo: 'Parques, cidades e cânions',
        lugares: [
          ['Nova York', 'Nova York', 'Times Square de noite e piquenique no Central Park.'],
          ['Orlando', 'Flórida', 'Disney. Precisa falar mais?'],
          ['Grand Canyon', 'Arizona', 'Não cabe na foto, tem que ver pessoalmente.'],
          ['San Francisco', 'Califórnia', 'Golden Gate e bondinho subindo ladeira.']
        ]
      },
      {
        nome: 'França', cont: 'europa', resumo: 'Museus, cafés e lavanda',
        lugares: [
          ['Torre Eiffel', 'Paris', 'De noite ela pisca. Fica esperando que vale.'],
          ['Montmartre', 'Paris', 'Morrinho com igreja e pintor fazendo retrato na praça.'],
          ['Louvre', 'Paris', 'A Mona Lisa é pequenininha, já vai sabendo.'],
          ['Provença', 'Sul da França', 'Campo de lavanda roxo até onde dá pra ver.']
        ]
      },
      {
        nome: 'Portugal', cont: 'europa', resumo: 'Bondes, pastéis e praias',
        lugares: [
          ['Bonde 28', 'Lisboa', 'Bondinho amarelo antigo subindo e descendo ladeira.'],
          ['Pastéis de Belém', 'Lisboa', 'Pastel de nata do original. Tem fila, mas vale.'],
          ['Palácio da Pena', 'Sintra', 'Palácio colorido que parece de desenho.'],
          ['Livraria Lello', 'Porto', 'A livraria da escada vermelha.']
        ]
      },
      {
        nome: 'Itália', cont: 'europa', resumo: 'Massa, gelato e história',
        lugares: [
          ['Coliseu', 'Roma', 'Quase 2 mil anos e continua lá.'],
          ['Fontana di Trevi', 'Roma', 'Joga a moeda de costas que você volta pra Roma.'],
          ['Veneza', 'Vêneto', 'Cidade sem carro, tudo é de barco.'],
          ['Positano', 'Costa Amalfitana', 'Casinha colorida pendurada em cima do mar.']
        ]
      },
      {
        nome: 'Japão', cont: 'asia', resumo: 'Templos, cervos e gatos',
        lugares: [
          ['Café de gatos', 'Tóquio', 'Café com gato andando em cima da mesa. Seu lugar.'],
          ['Shibuya', 'Tóquio', 'O sinal abre e atravessa todo mundo ao mesmo tempo.'],
          ['Fushimi Inari', 'Kyoto', 'Mil portões laranja morro acima.'],
          ['Nara', 'Nara', 'Os cervos fazem reverência pra ganhar biscoito.']
        ]
      },
      {
        nome: 'Coreia do Sul', cont: 'asia', resumo: 'Palácios, skincare e ilhas',
        lugares: [
          ['Gyeongbokgung', 'Seul', 'Palácio. Se for de hanbok, entra de graça.'],
          ['Myeongdong', 'Seul', 'Skincare e comida de rua até cansar.'],
          ['N Seoul Tower', 'Seul', 'Aquela torre dos cadeados de casal.'],
          ['Jeju', 'Ilha de Jeju', 'Praia, cachoeira e tangerina.']
        ]
      },
      {
        nome: 'Indonésia', cont: 'asia', resumo: 'Templos, arrozais e macacos',
        lugares: [
          ['Tegallalang', 'Bali', 'Arrozal verdinho com balanço pra tirar foto.'],
          ['Floresta dos Macacos', 'Ubud, Bali', 'Segura o celular que eles roubam.'],
          ['Tanah Lot', 'Bali', 'Um templo em cima de uma pedra no meio do mar.'],
          ['Kelingking Beach', 'Nusa Penida', 'O penhasco com formato de dinossauro.']
        ]
      }
    ];

    const lista = document.getElementById('lista-paises');
    const grade = document.getElementById('paises');
    const caixa = document.getElementById('pais');

    paises.forEach(p => {
      const b = document.createElement('button');
      b.className = 'card pais'; b.dataset.cont = p.cont;
      b.innerHTML = `<h3>${p.nome}</h3><p>${p.resumo}</p>`;
      b.onclick = () => abrir(p);
      grade.appendChild(b);
    });

    function abrir(p) {
      lista.hidden = true; caixa.hidden = false;
      caixa.innerHTML = `<div class="linha"><button class="btn suave" id="outros">← Outros países</button></div>
        <div class="card pais-card">
          <h2>${p.nome}</h2>
          <p class="contador">Lugares pra ir</p>
          <div class="lugares">${p.lugares.map(([nome, onde, texto]) => `
            <div class="lugar"><h3>${nome}</h3><span>${onde}</span><p>${texto}</p></div>`).join('')}
          </div>
        </div>`;
      document.getElementById('outros').onclick = () => { caixa.hidden = true; lista.hidden = false; };
      window.scrollTo(0, 0);
    }

    const botoes = document.querySelectorAll('[data-filtro]');
    botoes.forEach(b => b.onclick = () => {
      botoes.forEach(x => x.classList.toggle('ativo', x === b));
      grade.querySelectorAll('[data-cont]').forEach(c => {
        c.hidden = b.dataset.filtro !== 'todos' && c.dataset.cont !== b.dataset.filtro;
      });
    });
  }
};

const fn = paginas[document.body.dataset.page];
if (fn) fn();
