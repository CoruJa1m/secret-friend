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

const paginas = {
  gatos() {
    const sons = ['Miau!', 'Mrrrau!', 'Purrrr...', 'Miaaau!!', 'Nhaaau'];
    const saida = document.getElementById('som');
    document.getElementById('miar').onclick = () => {
      saida.textContent = sons[Math.floor(Math.random() * sons.length)];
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
  },
  amor() {
    const campo = document.getElementById('data');
    const saida = document.getElementById('dias');
    function calcular() {
      if (!campo.value) { saida.textContent = 'Escolha uma data'; return; }
      const dias = Math.floor((Date.now() - new Date(campo.value + 'T00:00')) / 864e5);
      saida.textContent = dias < 0 ? 'Faltam ' + (-dias) + ' dias' : dias + ' dias juntos';
      try { localStorage.setItem('data-amor', campo.value); } catch (e) {}
    }
    try { campo.value = localStorage.getItem('data-amor') || ''; } catch (e) {}
    campo.onchange = calcular; calcular();
    document.getElementById('chuva').onclick = () => {
      for (let i = 0; i < 25; i++) {
        const h = document.createElement('span');
        h.className = 'coracao'; h.textContent = '💗';
        h.style.left = Math.random() * 95 + 'vw';
        h.style.animationDelay = Math.random() * 1.5 + 's';
        document.body.appendChild(h);
        setTimeout(() => h.remove(), 5500);
      }
    };
  },
  filmes() {
    document.querySelectorAll('[data-ver]').forEach(b => b.onclick = () => {
      const quero = b.classList.toggle('ativo');
      b.textContent = quero ? 'Na minha lista' : 'Quero ver';
    });
  }
};

const fn = paginas[document.body.dataset.page];
if (fn) fn();
