/* Pre-orcamento (sem valores) e passo a passo. As quantidades vem de g/quant.js */
{
const Q = window.QUANT, n2 = v => v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' m²';
const pecas = n => n + (n > 1 ? ' peças' : ' peça');
const it = g => Q.itens.filter(r => r[0] === g).map(r => [r[2], r[3] + '. ' + r[1], pecas(r[4])]);
const forro = Q.ambientes.filter(r => r[1] === 'Forro' && r[2].startsWith('Forro amadeirado')).reduce((s, r) => s + r[4], 0);
/* quando: 'ja' = da para pedir uma primeira estimativa; 'depois' = esperar o detalhamento */
window.PACOTES = [
  { t: 'Demolição e obra', quem: 'Pedreiro ou construtora', quando: 'depois', pq: 'Antes, um profissional habilitado confirma em obra que nenhum trecho é estrutural.', l: [
    ['Parede do fundo da cozinha', 'Retirar', '3,22 m'], ['Frente da varanda', 'Retirar acima da mureta de 1 m', '3,74 m'], ['Fundo, na futura lavanderia', 'Retirar acima de 1 m do piso', '1,61 m'],
    ['Lavabo, ducha e lavanderia', 'Construir, com parede curva', 'a detalhar'], ['Janela da lavanderia', 'Abrir e instalar', '1 peça'], ['Elétrica e hidráulica', 'Pontos novos e mudança de pontos', 'a detalhar']] },
  { t: 'Pisos e revestimentos', quem: 'Loja de acabamentos', quando: 'ja', pq: 'Dá para pedir uma estimativa. A compra só depois de medir de novo na obra.', l: Q.total.map(r => [r[0] + (r[5] === 'spa' ? ' (só com spa)' : ''), r[1], r[4]]) },
  { t: 'Pedras', quem: 'Marmoraria', quando: 'ja', pq: 'Dá para pedir uma estimativa. O corte só depois da medição no local.', l: Q.pedras.map(r => [r[0], r[1], n2(r[2])]) },
  { t: 'Marcenaria', quem: 'Marceneiro', quando: 'depois', pq: 'O preço depende do desenho de cada móvel, que vem na próxima etapa.', l: Q.marcenaria.map(r => [r[0], r[1] + '. ' + r[2] + ': ' + r[3], '']) },
  { t: 'Brise e portão', quem: 'Marceneiro ou serralheiro', quando: 'depois', pq: 'Precisa do detalhe das ripas, da estrutura e da abertura do portão.', l: [['Brise da varanda', 'Ripas de madeira', '6,94 m'], ['Portão no mesmo desenho', 'Folha de 1,04 m, 2,80 m de altura', '1 peça']] },
  { t: 'Pintura e forro', quem: 'Pintor e gesseiro', quando: 'ja', pq: 'Dá para pedir uma estimativa por metro quadrado.', l: [...Q.tintas.map(r => ['Tinta ' + r[0], r[3] + ' litros', n2(r[2])]), ['Forro amadeirado, tom brun', 'Lazer, hall, varanda e apoios', n2(forro)]] },
  { t: 'Louças e metais', quem: 'Loja de acabamentos', quando: 'ja', pq: 'O que está como "marca a definir" a gente escolhe junto.', l: it('Louças e metais') },
  { t: 'Vidros', quem: 'Vidraçaria', quando: 'depois', pq: 'O box é medido com o revestimento já assentado.', l: it('Vidros') },
  { t: 'Eletros', quem: 'Loja de eletros', quando: 'ja', pq: 'Risquem da lista o que vocês já têm e vão levar.', l: it('Eletros') },
  { t: 'Iluminação', quem: 'Loja de iluminação', quando: 'ja', pq: 'Potência e cor da luz são definidas na próxima etapa.', l: it('Iluminação') }
];
window.PASSOS = [
  ['Vejam o projeto com calma', 'Abram o caderno juntos. Anotem o que emocionou e o que incomodou, mesmo sem saber explicar.', 'Vocês'],
  ['Escolham: com spa ou sem spa', 'É a decisão que mais muda a lista de compras. O spa ainda depende de validar estrutura, água e energia.', 'Vocês'],
  ['Vejam as amostras', 'Pedra, madeira, revestimento e cor, na mão e na luz da casa. Aqui também se define o que está "a definir".', 'Vocês e Alice'],
  ['Peçam as primeiras estimativas', 'Usem a aba Pré-orçamento. Mandem a mesma lista para mais de um fornecedor, para comparar igual com igual.', 'Vocês'],
  ['Conferência das medidas na casa', 'Tudo é medido de novo antes de detalhar, comprar ou encomendar.', 'Alice'],
  ['Projeto detalhado', 'Medidas, marcenaria, iluminação e pontos de elétrica e água, prontos para quem vai executar.', 'Alice'],
  ['Orçamento final e contratação', 'Com o projeto detalhado, os fornecedores fecham preço e prazo por escrito. Definam também o responsável técnico pela obra.', 'Vocês'],
  ['A obra começa', 'Só depois da confirmação de que nenhum trecho a demolir é estrutural.', 'Responsável pela obra']
];
window.ORDEM = [['Proteger e demolir', 'Proteger o que fica e fazer as três retiradas.'], ['Paredes e janela', 'Lavabo, ducha, lavanderia e a janela nova.'], ['Elétrica e água', 'Os pontos ficam prontos antes de fechar paredes e forro.'], ['Impermeabilizar', 'Banheiros, ducha, lavanderia e área de lazer.'], ['Pisos e revestimentos', 'Depois de assentar, proteger o piso até o fim da obra.'], ['Forro e pintura', 'A última demão fica para o final.'], ['Pedras, marcenaria e vidros', 'Cada um mede no local antes de produzir.'], ['Louças, luzes e eletros', 'Instalar e testar tudo.'], ['Brise, portão e limpeza', 'Arremates, limpeza e a casa pronta.']];
window.ESPERAR = [['Não quebrem nenhuma parede', 'Falta a confirmação do profissional habilitado.'], ['Não comprem piso nem revestimento', 'As quantidades ainda são de estudo.'], ['Não encomendem marcenaria', 'As medidas finais saem da obra.']];
}
