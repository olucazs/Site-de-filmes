const apiKey = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5ZDgzZGUzMTdhNDYyODhkZWRiYmJmZGQ3YzdhNjA1OCIsIm5iZiI6MTc4ODI4MzYyNS44OTEsInN1YiI6IjZhOTcwYWU5NjZmZTQyOGExZmM4NjEwYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.R8zN0SXoJ6rVtwhMTElw9fbNqfNHEH4SqgyHxMxWjFA";

const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_URL = 'https://image.tmdb.org/t/p/w500';

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${apiKey}`
  }
};

const trilhoPrincipal = document.querySelector('.trilho');
const trilhoAclamados = document.getElementById('trilho-aclamados');
const trilhoCartaz = document.getElementById('trilho-cartaz');

const tituloPrincipal = document.querySelector('.secao-topo h2');
const inputPesquisa = document.querySelector('.right > input');

async function carregarCarrossel(endpoint, container) {
  if (!container) return;
  container.innerHTML = '<p class="aviso">Carregando filmes...</p>';

  try {
    const resposta = await fetch(`${BASE_URL}${endpoint}`, options);
    if (!resposta.ok) throw new Error(`Erro HTTP: ${resposta.status}`);

    const dados = await resposta.json();
    renderizarFilmes(dados.results, container);
  } catch (erro) {
    console.error('Detalhe do erro:', erro);
    container.innerHTML = `<p class="aviso">Erro ao carregar filmes (${erro.message}).</p>`;
  }
}

function renderizarFilmes(filmes, container) {
  container.innerHTML = '';

  if (!filmes || filmes.length === 0) {
    container.innerHTML = '<p class="aviso">Nenhum filme encontrado.</p>';
    return;
  }

  filmes.forEach(filme => {
    if (!filme.poster_path) return;

    const nota = filme.vote_average ? filme.vote_average.toFixed(1).replace('.', ',') : 'N/A';
    const ano = filme.release_date ? filme.release_date.split('-')[0] : '---';

    const card = document.createElement('div');
    card.classList.add('card');

    card.innerHTML = `
      <div class="card-img">
        <span class="nota">${nota}</span>
        <img src="${IMG_URL}${filme.poster_path}" alt="${filme.title}" loading="lazy">
        <h3 class="card-titulo-img">${filme.title}</h3>
      </div>
      <p class="card-nome">${filme.title}</p>
      <p class="card-info">${ano}</p>
    `;

    container.appendChild(card);
  });

  container.scrollLeft = 0;
}

let tempoEspera;

if (inputPesquisa) {
  inputPesquisa.addEventListener('input', (evento) => {
    clearTimeout(tempoEspera);
    const termo = evento.target.value.trim();

    tempoEspera = setTimeout(() => {
      if (termo.length > 0) {
        tituloPrincipal.textContent = `Resultados para "${termo}"`;
        carregarCarrossel(`/search/movie?query=${encodeURIComponent(termo)}&language=pt-BR`, trilhoPrincipal);
      } else {
        tituloPrincipal.textContent = 'Em alta nesta semana';
        carregarCarrossel('/trending/movie/week?language=pt-BR', trilhoPrincipal);
      }
    }, 500);
  });
}


document.querySelectorAll('.carrossel').forEach(carrossel => {
  const trilho = carrossel.querySelector('.trilho');
  const btnEsq = carrossel.querySelector('.seta.esq');
  const btnDir = carrossel.querySelector('.seta.dir');

  if (trilho && btnEsq && btnDir) {
    btnDir.addEventListener('click', () => {
      trilho.scrollBy({ left: trilho.clientWidth * 0.8, behavior: 'smooth' });
    });

    btnEsq.addEventListener('click', () => {
      trilho.scrollBy({ left: -trilho.clientWidth * 0.8, behavior: 'smooth' });
    });
  }
});

carregarCarrossel('/trending/movie/week?language=pt-BR', trilhoPrincipal);
carregarCarrossel('/movie/top_rated?language=pt-BR', trilhoAclamados);
carregarCarrossel('/movie/now_playing?language=pt-BR&region=BR', trilhoCartaz);
