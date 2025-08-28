import express from 'express';

const app = express();
const port = 3000;

// O porra do seu manual de moral de combate.
const frases = [
  "O sucesso é a soma de pequenos esforços repetidos dia após dia.",
  "O maior de todos os erros é não fazer nada, porque só se pode fazer um pouco.",
  "A única maneira de fazer um ótimo trabalho é amar o que você faz.",
  "A vida é 10% do que acontece comigo e 90% de como eu reajo a isso.",
  "Acredite que você pode e você já está no meio do caminho.",
  "O sucesso não é a chave para a felicidade. A felicidade é a chave para o sucesso.",
  "O único limite para a nossa realização de amanhã são as nossas dúvidas de hoje.",
  "A disciplina é a ponte entre metas e realizações.",
  "Não espere porra de oportunidades, crie-as.",
  "A persistência é o caminho do êxito.",
  "Seu tempo é limitado, então não o desperdice vivendo a vida de outra pessoa.",
  "A porra da diferença entre o que você é e o que você quer ser é o que você faz.",
  "A porra de um caminho para o sucesso não é fácil de ser encontrado.",
  "A única porra de coisa que impede você de conseguir o que você quer é você mesmo.",
  "A porra de uma atitude é uma pequena coisa que faz uma grande porra de uma diferença."
];

// Rota para a porra do número aleatório.
app.get('/random', (req, res) => {
  const numeroAleatorio = Math.floor(Math.random() * 999999) + 1;
  res.status(200).json({ number: numeroAleatorio });
});

// Rota para a porra da frase de moral de combate.
app.get('/inspiration', (req, res) => {
  const indiceAleatorio = Math.floor(Math.random() * frases.length);
  const fraseAleatoria = frases[indiceAleatorio];
  res.status(200).json({ quote: fraseAleatoria });
});

app.listen(port, () => {
  console.log(`O quartel-general está em operação na porta ${port}. Prepare os porras dos mísseis!`);
});