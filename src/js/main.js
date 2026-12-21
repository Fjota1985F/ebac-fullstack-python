const filtros = document.querySelectorAll('nav button');
const obras = document.querySelectorAll('[data-grupo]');
const janela = document.querySelector('dialog');
const ampliacao = janela.querySelector('img');

for (const filtro of filtros) {
  filtro.addEventListener('click', () => {
    const grupo = filtro.textContent;
    for (const botao of filtros) {
      botao.setAttribute('aria-pressed', String(botao === filtro));
    }
    for (const obra of obras) {
      obra.hidden = grupo !== 'Todas' && obra.dataset.grupo !== grupo;
    }
  });
}

for (const obra of obras) {
  obra.addEventListener('click', () => {
    const foto = obra.querySelector('img');
    ampliacao.src = foto.src;
    ampliacao.alt = foto.alt;
    document.querySelector('#legenda').textContent = obra.querySelector('span').textContent;
    janela.showModal();
  });
}
