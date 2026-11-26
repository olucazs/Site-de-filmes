
const telaLogin = document.getElementById('tela-login');
const overlay = document.getElementById('overlay');

function abrirLogin() {
  telaLogin.classList.add('aberta');
  overlay.classList.add('aberta');
}

function fecharLogin() {
  telaLogin.classList.remove('aberta');
  overlay.classList.remove('aberta');
}

document.getElementById('login').addEventListener('click', abrirLogin);
document.querySelector('.btn-fechar').addEventListener('click', fecharLogin);
overlay.addEventListener('click', fecharLogin);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') fecharLogin();
});