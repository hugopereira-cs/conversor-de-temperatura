// Variáveis Globais e Seleção de Elementos
const scaleTitle = document.getElementById('fToC');
const tempInput = document.getElementById('temp');
const resultDiv = document.getElementById('res');
const toggleButton = document.getElementById('toggleScale');

// Estado Atual da Conversão
let isFahrenheitToCelsius = true;

/**
 * Inverte a escala de conversão de temperatura.
 * Altera o título, o placeholder do input e limpa os valores anteriores.
 */
function changeScale() {
  // Inverte o estado
  isFahrenheitToCelsius = !isFahrenheitToCelsius;

  if (isFahrenheitToCelsius) {
    scaleTitle.textContent = 'Fahrenheit Para Celsius';
    tempInput.placeholder = 'Temperatura em °F';
  } else {
    scaleTitle.textContent = 'Celsius Para Fahrenheit';
    tempInput.placeholder = 'Temperatura em °C';
  }

  tempInput.value = '';
  resultDiv.innerHTML = '';
};

/**
 * Faz com que o placeholder desapareça quando o campo de input for clicado, 
 * e apareça novamente quando o focus não estiver mais no elemento.
 */
tempInput.addEventListener('focus', function() {
  this.placeholder = '';
});

tempInput.addEventListener('blur', function() {
  if (isFahrenheitToCelsius) {
    this.placeholder = 'Temperatura em °F';
  } else {
    this.placeholder = 'Temperatura em °C';
  }
});

/**
 * Converte a temperatura baseado no estado atual
 */
function convert() {
  const tempValue = Number(tempInput.value);

  // Valida se o usuário realmente digitou um número, por segurança
  if (isNaN(tempValue)) {
    resultDiv.innerHTML = '<p>Por favor, insira um valor válido.</p>';
    return;
  }

  let result;
  let outputUnit;
  let inputUnit;

  if (isFahrenheitToCelsius) {
    result = ((tempValue - 32) * 5) / 9;
    inputUnit = '°F';
    outputUnit = '°C';
  } else {
    result = (tempValue * 9) / 5 + 32;
    inputUnit = '°C';
    outputUnit = '°F';
  }

  // Mostra o resultado formatado, com uma casa decimal
  resultDiv.innerHTML = `<p>${tempValue}${inputUnit} = ${result.toFixed(1)}${outputUnit}</p>`;
}