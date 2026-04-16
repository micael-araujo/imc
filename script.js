const calculo = document.querySelector('.calculo');

// Função IMC
function imc() {
  const altura = document.querySelector('#altura').value;
  const peso = document.querySelector('#peso').value;
  const resultado = document.querySelector('.resultado');

  // Verificação de valores
  if (altura !== '' && peso !== '') {
    const valorImc = peso / (altura * altura);

    let classificacao = '';
    if (valorImc < 18.5) {
      classificacao = 'abaixo do peso.'
    } else if (valorImc < 25) {
      classificacao = 'com o peso ideal. PARABÉNS!'
    } else if (valorImc < 30) {
      classificacao = 'levemente acima do peso.'
    } else if (valorImc < 35) {
      classificacao = 'Obesidade grau I.'
    } else if (valorImc < 40) {
      classificacao = 'Obesidade grau II.'
    } else {
      classificacao = 'Obesidade grau III. CUIDADO!'
    }

    resultado.textContent = `Seu IMC é ${valorImc.toFixed(1)} e você está ${classificacao}`

  } else {
    resultado.textContent = 'Preencha todos os campos!!'
  }
}

// Botão para calcular o IMC
calculo.addEventListener('click', imc);