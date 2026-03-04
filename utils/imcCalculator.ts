export type ResultadoIMC = {
  texto: string;
  cor: string;
  imc: number;
  emoji: string;
  classificacao: string;
};

export function calcularIMCService(
  peso: string,
  altura: string,
  colors: any
): ResultadoIMC {
  const pesoNum = parseFloat(peso.replace(',', '.'));
  const alturaNum = parseFloat(altura.replace(',', '.')) / 100;

  if (!pesoNum || !alturaNum) {
    return {
      texto: 'Preencha os campos corretamente 😅',
      cor: colors.warning,
      imc: 0,
      emoji: '🤔',
      classificacao: 'Inválido'
    };
  }

  const imc = pesoNum / (alturaNum * alturaNum);

  let classificacao = '';
  let cor = '';
  let emoji = '';

  if (imc < 18.5) {
    classificacao = 'Abaixo do peso';
    cor = colors.warning;
    emoji = '🍃';
  } else if (imc < 25) {
    classificacao = 'Peso ideal';
    cor = colors.success;
    emoji = '🎉';
  } else if (imc < 30) {
    classificacao = 'Sobrepeso';
    cor = colors.warning;
    emoji = '⚠️';
  } else {
    classificacao = 'Obesidade';
    cor = colors.danger;
    emoji = '🚨';
  }

  return {
    texto: `IMC: ${imc.toFixed(1)}\n${classificacao}`,
    cor,
    imc,
    emoji,
    classificacao
  };
}