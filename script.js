document.documentElement.classList.add('js');

const botao = document.querySelector('.menu');
const nav = document.getElementById('nav');

function alternarMenu(abrir) {
  nav.classList.toggle('aberto', abrir);
  botao.setAttribute('aria-expanded', abrir);
  botao.textContent = abrir ? 'Fechar' : 'Menu';
}
botao.addEventListener('click', () => alternarMenu(!nav.classList.contains('aberto')));
nav.addEventListener('click', e => { if (e.target.matches('a')) alternarMenu(false); });

// Aberto ou fechado agora, sempre no horário de Brasília
const horarios = { Sun: [10, 13], Tue: [10, 19], Wed: [10, 19], Thu: [10, 19], Fri: [10, 19], Sat: [10, 19] };
const partes = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Sao_Paulo', weekday: 'short', hour: '2-digit', hourCycle: 'h23'
}).formatToParts(new Date());
const valor = tipo => partes.find(p => p.type === tipo).value;
const hoje = horarios[valor('weekday')];
const hora = Number(valor('hour'));
const aberta = hoje && hora >= hoje[0] && hora < hoje[1];

document.getElementById('status').textContent = aberta
  ? `Aberta agora, até as ${hoje[1]}h`
  : 'Fechada agora';
document.getElementById('ano').textContent = new Date().getFullYear();

// Publicações escolhidas: cole os links entre aspas, separados por vírgula.
// Enquanto a lista estiver vazia, o site mostra o perfil da loja.
const publicacoes = [];

if (publicacoes.length) {
  document.getElementById('instagram').innerHTML = publicacoes
    .map(link => `<blockquote class="instagram-media" data-instgrm-permalink="${link}" data-instgrm-version="14"><a href="${link}">Ver publicação</a></blockquote>`)
    .join('');
  const embed = document.createElement('script');
  embed.src = 'https://www.instagram.com/embed.js';
  document.body.appendChild(embed);
}
