export const GLOSSARY = {
  'a.a.': {
    title: 'Ao ano',
    description: 'Indica que a taxa está expressa em base anual, mesmo quando o período analisado tem outra duração.',
  },
  AM: {
    title: 'The Acquirer’s Multiple',
    description: 'Estratégia que prioriza empresas com EBITDA alto em relação ao valor da firma (EV).',
  },
  Backtest: {
    title: 'Simulação histórica',
    description: 'Aplica as regras da carteira a dados do passado para estimar como ela teria se comportado.',
  },
  CAGR: {
    title: 'Taxa composta de crescimento anual',
    description: 'Taxa anual constante que reproduziria o retorno acumulado da cota. Assim como o TWR, não conta aportes como ganhos.',
  },
  CSV: {
    title: 'Arquivo de valores separados por delimitador',
    description: 'Formato de texto tabular que pode ser aberto em programas como Excel ou Google Planilhas.',
  },
  DD: {
    title: 'Drawdown',
    description: 'Queda percentual da cota em relação ao pico anterior. O drawdown máximo é a maior dessas quedas no período.',
  },
  EBITDA: {
    title: 'Lucro antes de juros, impostos, depreciação e amortização',
    description: 'Indicador do resultado operacional antes dessas despesas. Não equivale ao caixa gerado pela empresa.',
  },
  EV: {
    title: 'Valor da firma (Enterprise Value)',
    description: 'Estimativa do valor do negócio como um todo. Em termos simplificados, soma o valor de mercado das ações à dívida líquida.',
  },
  EY: {
    title: 'Earnings Yield',
    description: 'Neste app, é o EBITDA dividido pelo EV. Indica quanto resultado operacional a empresa apresenta em relação ao seu valor.',
  },
  LTM: {
    title: 'Últimos 12 meses (Last Twelve Months)',
    description: 'Para o EBITDA trimestral, o app soma os valores dos 4 últimos trimestres disponíveis.',
  },
  MF: {
    title: 'The Magic Formula',
    description: 'Estratégia que combina as posições da empresa nos rankings de EY e ROIC. A menor soma é a mais bem classificada.',
  },
  MOIC: {
    title: 'Múltiplo sobre o capital investido',
    description: 'Divide o patrimônio final pelo total investido. Exemplo: 1,5x significa R$ 1,50 de patrimônio final por real investido.',
  },
  ON: {
    title: 'Ação ordinária',
    description: 'Ação que normalmente dá direito a voto nas assembleias da empresa.',
  },
  'p.p.': {
    title: 'Pontos percentuais',
    description: 'Diferença direta entre dois percentuais. Por exemplo, de 10% para 12% são 2 pontos percentuais.',
  },
  PN: {
    title: 'Ação preferencial',
    description: 'Ação com preferências previstas no estatuto, como prioridade na distribuição de dividendos. O direito de voto pode ser restrito.',
  },
  ROIC: {
    title: 'Retorno sobre o capital investido',
    description: 'Indica quanto lucro operacional a empresa gera em relação ao capital empregado no negócio.',
  },
  Ticker: {
    title: 'Código de negociação na bolsa',
    description: 'Identifica um ativo negociado em bolsa, como PETR4.',
  },
  TIR: {
    title: 'Taxa interna de retorno (XIRR)',
    description: 'Taxa anual que considera os valores e as datas dos aportes e o patrimônio final. Mede o retorno do dinheiro investido.',
  },
  TWR: {
    title: 'Retorno ponderado pelo tempo',
    description: 'Mede o desempenho da carteira pela variação da cota, sem contar a entrada de dinheiro dos aportes como rentabilidade.',
  },
  UNIT: {
    title: 'Certificado de ações',
    description: 'Pacote de ativos da mesma empresa negociado com um único código, normalmente composto por ações ordinárias e preferenciais.',
  },
} as const;

export type GlossaryKey = keyof typeof GLOSSARY;
