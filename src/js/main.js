(function () {
  const formulario = document.querySelector('form');
  const inicio = document.querySelector('#inicio');
  const fim = document.querySelector('#fim');
  const resultado = document.querySelector('output');
  const legenda = document.querySelector('#legenda');
  const historico = document.querySelector('ol');
  const limpar = document.querySelector('#limpar');

  function validarIntervalo() {
    const invertido = inicio.valueAsNumber > fim.valueAsNumber;
    fim.setCustomValidity(invertido ? 'O limite final deve ser igual ou maior que o inicial.' : '');
  }

  formulario.addEventListener('input', validarIntervalo);
  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    validarIntervalo();
    if (!formulario.reportValidity()) return;

    const menor = inicio.valueAsNumber;
    const maior = fim.valueAsNumber;
    const numero = menor + Math.floor(Math.random() * (maior - menor + 1));
    resultado.value = numero;
    legenda.textContent = 'Sorteio de ' + menor + ' a ' + maior;

    const item = document.createElement('li');
    item.textContent = numero;
    historico.prepend(item);
    if (historico.children.length > 8) historico.lastElementChild.remove();
    limpar.disabled = false;
  });

  limpar.addEventListener('click', function () {
    historico.replaceChildren();
    limpar.disabled = true;
    resultado.value = '?';
    legenda.textContent = 'Aguardando sorteio';
  });
})();
