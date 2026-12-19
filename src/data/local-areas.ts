export const citySource = 'https://www.curitiba.pr.gov.br/noticias/populacao-recebe-noticias-personalizadas-dos-bairros-via-whatsapp/50663';
export const metroSource = 'https://www.amep.pr.gov.br/FAQ/Municipios-da-Regiao-Metropolitana-de-Curitiba';
export const regions = [
  ['Portão', 'Água Verde, Campo Comprido, Fazendinha, Guaíra, Parolin, Portão, Santa Quitéria, Seminário, Vila Izabel'],
  ['Pinheirinho', 'Capão Raso, Fanny, Lindóia, Novo Mundo, Pinheirinho'],
  ['CIC', 'Augusta, Cidade Industrial de Curitiba, Riviera, São Miguel'],
  ['Matriz', 'Ahú, Alto da Glória, Alto da Rua XV, Batel, Bigorrilho, Bom Retiro, Cabral, Centro, Centro Cívico, Cristo Rei, Hugo Lange, Jardim Botânico, Jardim Social, Juvevê, Mercês, Prado Velho, Rebouças, São Francisco'],
  ['Bairro Novo', 'Ganchinho, Sítio Cercado, Umbará'],
  ['Boqueirão', 'Alto Boqueirão, Boqueirão, Hauer, Xaxim'],
  ['Boa Vista', 'Abranches, Atuba, Bacacheri, Bairro Alto, Barreirinha, Boa Vista, Cachoeira, Pilarzinho, Santa Cândida, São Lourenço, Taboão, Tingui'],
  ['Cajuru', 'Cajuru, Capão da Imbuia, Guabirotuba, Jardim das Américas, Tarumã, Uberaba'],
  ['Santa Felicidade', 'Butiatuvinha, Campina do Siqueira, Campo Comprido, Cascatinha, Lamenha Pequena, Mossunguê, Orleans, Santa Felicidade, Santo Inácio, São Braz, São João, Vista Alegre'],
  ['Tatuquara', 'Campo de Santana, Caximba, Tatuquara'],
] as const;
export const metro = 'Adrianópolis, Agudos do Sul, Almirante Tamandaré, Araucária, Balsa Nova, Bocaiúva do Sul, Campina Grande do Sul, Campo do Tenente, Campo Largo, Campo Magro, Cerro Azul, Colombo, Contenda, Curitiba, Doutor Ulysses, Fazenda Rio Grande, Itaperuçu, Lapa, Mandirituba, Piên, Pinhais, Piraquara, Quatro Barras, Quitandinha, Rio Branco do Sul, Rio Negro, São José dos Pinhais, Tijucas do Sul, Tunas do Paraná';
export type GuideGroup = 'compra' | 'venda' | 'popular' | 'onibus' | 'linha' | 'bairro' | 'vila' | 'municipio';
export type LocalPage = {
  route: string; title: string; description: string; answer: string;
  sections: readonly (readonly [string, string])[];
  group?: GuideGroup; locality?: string; lastmod?: string;
  sources?: readonly (readonly [string, string])[];
};
export const guidePrefix = '/guias-locais/';
export const guideRoute = (slug: string) => guidePrefix + slug;

export const localPages: readonly LocalPage[] = [
  { route: '/carros-seminovos-portao-curitiba', locality: 'Portão', group: 'bairro', lastmod: '2026-12-19', title: 'Compra e venda de carros no Portão, Curitiba', description: 'Veja o estoque de seminovos da Carplus Autos no Portão ou peça uma avaliação para vender ou trocar seu carro. Confira o endereço antes de visitar.', answer: 'A Carplus Autos compra, vende e avalia veículos na Av. Presidente Arthur da Silva Bernardes, 1323, no bairro Portão, em Curitiba. Quem quer comprar pode consultar o estoque atual. Quem quer vender ou trocar pode iniciar a avaliação pelo telefone ou WhatsApp (41) 98874-0258.', sections: [
    ['Para levar um seminovo para casa', 'Abra a ficha do veículo e confira ano-modelo, versão, quilometragem e fotos. Pergunte se ele continua disponível e combine a visita antes de sair. Na loja, compare o que está descrito na ficha com o carro que vai ver.'],
    ['Para vender ou trocar o seu carro', 'Comece com marca, modelo, ano, quilometragem e fotos recentes do exterior e interior. Informe se há financiamento ativo ou algum reparo relevante. A loja analisa o veículo antes de confirmar uma proposta.'],
    ['Vem da Regional Portão?', 'Se busca a partir de Água Verde, Fazendinha, Guaíra, Parolin, Santa Quitéria, Seminário, Vila Izabel ou Campo Comprido, use o endereço da loja no Portão para montar a rota. Regional Portão é uma divisão administrativa de Curitiba, não uma rede de filiais.'],
  ] },
  { route: '/carros-curitiba-bairros', lastmod: '2026-12-19', title: 'Seminovos em Curitiba: guia por bairros', description: 'Encontre seu bairro no guia de Curitiba e saiba como consultar seminovos ou iniciar a avaliação do seu carro na Carplus Autos, no Portão.', answer: 'O estoque e a avaliação de veículos da Carplus Autos ficam no Portão. Consulte o guia de bairros para planejar a visita, não para procurar uma unidade em cada localidade.', sections: [
    ['Se você está na CIC ou no sul de Curitiba', 'Antes de dirigir até a loja, envie o link do seminovo que chamou sua atenção e confirme se está disponível. Se procura a partir de Novo Mundo, Capão Raso ou Pinheirinho, não use apenas “Carplus” no mapa: confira o endereço da unidade de veículos no Portão.'],
    ['Como comparar duas opções sem fazer duas viagens', 'Anote o que não é negociável: faixa de preço, espaço para passageiros e tipo de câmbio. Abra duas fichas do estoque, coloque as diferenças lado a lado e pergunte se os veículos podem ser vistos na mesma visita.'],
  ] },
  { route: '/carros-regiao-metropolitana-curitiba', lastmod: '2026-12-19', title: 'Comprar ou vender carro na Grande Curitiba: guia para visitar o Portão', description: 'Mora na Região Metropolitana de Curitiba? Consulte carros disponíveis, peça avaliação antes de sair e confira o endereço da loja no Portão.', answer: 'Quem mora na Grande Curitiba pode iniciar a conversa com a Carplus Autos pela internet e combinar uma visita à loja no Portão, em Curitiba. O endereço para ver os veículos é Av. Presidente Arthur da Silva Bernardes, 1323.', sections: [
    ['Vai comprar e está vindo de outro município?', 'Confirme o veículo exato pelo link, a disponibilidade e o horário da visita. Se estiver considerando financiamento, peça as condições da proposta antes de tomar a decisão e compare o custo total, não só a parcela.'],
    ['Quer vender e evitar uma viagem desnecessária?', 'Envie ano-modelo, versão, quilometragem e fotos recentes para a conversa inicial. Mencione pendências que possam influenciar a avaliação. Antes de sair da sua cidade, pergunte quais documentos levar e confirme se haverá avaliação presencial.'],
    ['Na hora de fechar', 'Confirme o que a proposta inclui, quem ficará responsável por cada etapa da transferência e quais prazos se aplicam. Não considere o deslocamento uma obrigação de fechar negócio.'],
  ] },
  { route: guideRoute("comprar-seminovo"), title: "Comprar carro seminovo em Curitiba e região", group: "compra", locality: "",
    description: "Compare seminovos pelo estoque e confirme a disponibilidade antes de ir à Carplus Autos, no Portão.",
    answer: "Se você está começando a busca, monte uma lista curta de carros pelo tipo de uso, pelo orçamento total e pelas necessidades da família. Depois, confirme quais estão disponíveis para ver na loja do Portão.",
    sections: [
      ["Compare o custo de ter o carro, não só o preço da ficha","Além do valor anunciado, considere combustível, seguro e manutenção. Se pretende financiar, compare o custo total da proposta e não só o valor da parcela."],
      ["Antes da visita","Salve os links de até três veículos, confira versão e ano-modelo e combine a visita com a loja. Pergunte pelo histórico e verifique as condições do carro presencialmente."],
    ],
    sources: [], lastmod: '2026-12-19' },
  { route: guideRoute("vender-ou-trocar-carro"), title: "Vender ou trocar seu carro em Curitiba e região", group: "venda", locality: "",
    description: "Prepare os dados do seu carro e peça uma avaliação à Carplus Autos antes de ir ao Portão.",
    answer: "Para começar uma avaliação, envie marca, modelo, versão, ano-modelo, quilometragem e fotos atuais. Informe se há financiamento ativo; a proposta depende da análise do veículo.",
    sections: [
      ["Venda e troca são conversas diferentes","Na venda, pergunte qual é a proposta pelo seu veículo. Na troca, peça que a avaliação, o preço do outro carro e a diferença a pagar sejam apresentados separadamente."],
      ["O que separar antes da avaliação","Reúna registros de manutenção e informe reparos relevantes. Não envie documentos pessoais ou dados bancários no primeiro contato. Confirme pela conversa oficial o que precisa levar."],
    ],
    sources: [], lastmod: '2026-12-19' },
  { route: guideRoute("vilas-e-nomes-populares"), title: "Vilas e nomes populares de Curitiba: como localizar seu ponto de partida", group: "popular", locality: "",
    description: "Diferencie bairro oficial, vila e referência de endereço antes de sair para a Carplus Autos no Portão.",
    answer: "Uma vila pode ser conhecida pelo nome no bairro sem ser um bairro oficial. Use rua, número e município para localizar a origem da visita; a Carplus Autos fica no Portão.",
    sections: [
      ["Uma referência não é uma segunda unidade","Use as páginas de vila para achar o ponto de partida e confirmar a rota até o endereço da loja. O destino é o mesmo, independentemente de como seu bairro é chamado."],
      ["Aliases que não viram páginas duplicadas","CIC e Cidade Industrial de Curitiba indicam o mesmo bairro oficial. Alto da XV e Alto da Rua XV são variantes usadas para a mesma área."],
    ],
    sources: [["Prefeitura de Curitiba: bairros por regional","https://www.curitiba.pr.gov.br/noticias/populacao-recebe-noticias-personalizadas-dos-bairros-via-whatsapp/50663"]], lastmod: '2026-12-19' },
  { route: guideRoute("onibus-para-carplus-no-portao"), title: "Como chegar de ônibus à Carplus Autos no Portão", group: "onibus", locality: "",
    description: "Consulte os guias das linhas 611, 203 e H12 e planeje o trecho entre o Terminal Portão e a loja.",
    answer: "Use o Terminal Portão como referência de conexão. A loja fica na Av. Presidente Arthur da Silva Bernardes, 1323, no Portão. Confira a linha no sentido certo, a operação do dia e o trecho final antes de sair.",
    sections: [
      ["Escolha a origem e o sentido","A 611 conecta Fazendinha e Portão; a 203 liga Santa Cândida e Capão Raso passando pelo Portão; a H12 é uma opção metropolitana entre Araucária e Portão."],
      ["Organize ida e volta juntas","Confira a tabela de cada sentido e se há alteração de operação. O horário de volta pode ser diferente. Se vai ver um carro, confirme a disponibilidade e a visita antes de embarcar."],
    ],
    sources: [["Consulta oficial de linhas da URBS","https://www.urbs.curitiba.pr.gov.br/portal/horario-de-onibus"],["Terminais da URBS","https://www.urbs.curitiba.pr.gov.br/portal/equipamentos/terminais-de-onibus/"],["Linhas metropolitanas da AMEP","https://www.amep.pr.gov.br/linhasehorarios"]], lastmod: '2026-12-19' },
  { route: guideRoute("linha-611-fazendinha-portao"), title: "Linha 611 Fazendinha–Portão: guia para chegar à Carplus Autos", group: "linha", locality: "",
    description: "Consulte o sentido Terminal Portão da linha 611 e o trecho final até a loja de seminovos.",
    answer: "Saindo do Terminal Fazendinha, procure a linha 611 no sentido Terminal Portão. A partir do terminal, trace o trecho até a Av. Presidente Arthur da Silva Bernardes, 1323.",
    sections: [
      ["Ida e retorno não são o mesmo percurso","Confira o sentido de embarque no painel e no itinerário oficial. Para a volta, consulte separadamente o sentido Fazendinha e a tabela do dia."],
      ["Vai visitar o estoque?","Envie antes o link do carro que quer ver. Assim você pode confirmar que vale a pena fazer o deslocamento sem depender de uma segunda viagem."],
    ],
    sources: [["Itinerário descritivo da URBS, linha 611","https://www.urbs.curitiba.pr.gov.br/pdf/transporte/itinerarios/DescritivodeItiner%C3%A1riosAbril2026.pdf#page=209"],["Horários e operação da URBS","https://www.urbs.curitiba.pr.gov.br/portal/horario-de-onibus"]], lastmod: '2026-12-19' },
  { route: guideRoute("linha-203-santa-candida-capao-raso"), title: "Linha 203 Santa Cândida–Capão Raso via Portão: guia Carplus Autos", group: "linha", locality: "",
    description: "Veja como usar a linha 203 no sentido correto para desembarcar no Terminal Portão e ir à Carplus Autos.",
    answer: "A linha 203 passa pelo Terminal Portão. Partindo do norte ou centro pelo itinerário da linha, confira o sentido Capão Raso; partindo do Terminal Capão Raso, confira o sentido Santa Cândida.",
    sections: [
      ["Desembarque no Portão, não no terminal final","No painel do veículo, o nome mostrado pode ser o do destino final. Confirme no mapa oficial que a viagem passa pelo Portão e ajuste o trecho até o número 1323."],
      ["Se vai avaliar um carro","Você pode iniciar a conversa pelo WhatsApp antes de sair. Se for necessária avaliação presencial do veículo, combine o horário e confirme se precisa levá-lo."],
    ],
    sources: [["Terminais e linhas atendidas, URBS","https://www.urbs.curitiba.pr.gov.br/portal/equipamentos/terminais-de-onibus/"],["Consulta de horários da URBS","https://www.urbs.curitiba.pr.gov.br/portal/horario-de-onibus"]], lastmod: '2026-12-19' },
  { route: guideRoute("linha-h12-araucaria-portao"), title: "Linha H12 Araucária–Portão: como ir à Carplus Autos", group: "linha", locality: "",
    description: "Confira na AMEP o sentido Portão, a tabela do dia e o ponto de embarque da linha H12 em Araucária.",
    answer: "Para viajar de Araucária ao Portão, busque H12 Araucária–Portão na AMEP. Confirme o sentido, o ponto de embarque e a tabela do dia no site oficial.",
    sections: [
      ["Confira o código, não só o destino do letreiro","A H12 e a H13 são linhas diferentes. Compare o mapa do seu ponto de saída com o itinerário H12 antes de escolher a viagem."],
      ["Do terminal ao endereço da loja","Monte o trecho final até a Av. Presidente Arthur da Silva Bernardes, 1323. Para voltar, confirme o sentido Araucária, a tabela e se o trecho planejado exige outra tarifa."],
    ],
    sources: [["Horários e mapas metropolitanos, AMEP","https://www.amep.pr.gov.br/linhasehorarios"]], lastmod: '2026-12-19' },
  { route: guideRoute("fazendinha-curitiba"), title: "Comprar ou vender carro saindo do Fazendinha, Curitiba", group: "bairro", locality: "Fazendinha",
    description: "Guia do Fazendinha para comparar seminovos e iniciar avaliação na Carplus Autos, no bairro Portão.",
    answer: "Fazendinha é um bairro oficial de Curitiba. Para visitar a loja no Portão, consulte a linha 611 se for embarcar no Terminal Fazendinha, ou monte a rota pelo seu endereço.",
    sections: [
      ["Se você vai de ônibus para ver um carro","Salve a ficha e confirme a disponibilidade. Confira ida e volta da 611 e, se precisar visitar mais de um veículo, peça para ver os dois na mesma ida."],
      ["Se o carro que quer vender está no Fazendinha","Comece pelas fotos e pelos dados do veículo. Pergunte se a loja precisa vê-lo presencialmente antes de escolher como vai se deslocar."],
    ],
    sources: [["Lista municipal de bairros","https://www.curitiba.pr.gov.br/noticias/populacao-recebe-noticias-personalizadas-dos-bairros-via-whatsapp/50663"],["Horários e operação da URBS","https://www.urbs.curitiba.pr.gov.br/portal/horario-de-onibus"]], lastmod: '2026-12-19' },
  { route: guideRoute("novo-mundo-curitiba"), title: "Comprar ou vender carro saindo do Novo Mundo, Curitiba", group: "bairro", locality: "Novo Mundo",
    description: "Guia do Novo Mundo para consultar o estoque da Carplus Autos, pedir avaliação e planejar a visita ao Portão.",
    answer: "Novo Mundo é um bairro de Curitiba. Dentro dele, Vila Formosa é uma referência de endereço, não outra loja. Confirme o ponto de partida e trace a rota até a Carplus Autos, no Portão.",
    sections: [
      ["Pense no uso do carro antes de comparar modelos","Se precisa acomodar passageiros e compras no dia a dia, compare o espaço do banco traseiro e do porta-malas nas fichas. Depois, confirme na visita."],
      ["Vai negociar a troca?","Separe a avaliação do seu veículo do preço do carro que pretende comprar. Isso ajuda a comparar propostas pelo valor final a pagar."],
    ],
    sources: [["Prefeitura: referência à Vila Formosa no Novo Mundo","https://www.curitiba.pr.gov.br/noticias/limpeza-no-corrego-vila-formosa-evita-novos-alagamentos/21817"]], lastmod: '2026-12-19' },
  { route: guideRoute("capao-raso-curitiba"), title: "Comprar ou vender carro saindo do Capão Raso, Curitiba", group: "bairro", locality: "Capão Raso",
    description: "Compare seminovos e peça avaliação antes de sair do Capão Raso. A loja fica no Portão, em Curitiba.",
    answer: "O Terminal Capão Raso é uma referência útil para quem pretende pegar a linha 203 no sentido Santa Cândida e descer no Portão. Confirme o itinerário e o trecho final.",
    sections: [
      ["Se vai ver um seminovo sem levar outro carro","Confirme pelo WhatsApp o veículo e a disponibilidade. Compare o ano-modelo da ficha com o que espera antes de marcar a visita."],
      ["Se pretende vender, comece pela avaliação","Informe se o carro está em uso e se tem financiamento ativo. A loja orienta se será preciso levar o veículo para análise presencial."],
    ],
    sources: [["Terminais da URBS","https://www.urbs.curitiba.pr.gov.br/portal/equipamentos/terminais-de-onibus/"],["Lista municipal de bairros","https://www.curitiba.pr.gov.br/noticias/populacao-recebe-noticias-personalizadas-dos-bairros-via-whatsapp/50663"]], lastmod: '2026-12-19' },
  { route: guideRoute("vila-rigoni-fazendinha"), title: "Vila Rigoni, Fazendinha: guia de visita à Carplus Autos", group: "vila", locality: "Vila Rigoni",
    description: "Identifique a Vila Rigoni no Fazendinha, confirme a rota ao Portão e consulte estoque ou avaliação da Carplus Autos.",
    answer: "A Prefeitura descreve Vila Rigoni como comunidade do Fazendinha e cita a Rua Adelino Vessossi e o Parque Guairacá na referência territorial. Use seu endereço real, não o nome da comunidade sozinho, para calcular a ida à loja.",
    sections: [
      ["A referência no mapa não é o endereço de embarque","Se sair da região do parque, abra o planejador com rua e número. Só use o Terminal Fazendinha e a linha 611 se forem convenientes para seu ponto de partida."],
      ["Evite levar o carro à toa","Antes de marcar deslocamento para vender, informe versão, ano-modelo e quilometragem. Pergunte à Carplus se o próximo passo é uma avaliação presencial."],
    ],
    sources: [["Prefeitura: Vila Rigoni no Fazendinha","https://www.curitiba.pr.gov.br/noticias/comunidade-e-prefeitura-preparam-nova-horta-no-fazendinha/54289"]], lastmod: '2026-12-19' },
  { route: guideRoute("vila-formosa-novo-mundo"), title: "Vila Formosa, Novo Mundo: guia de visita à Carplus Autos", group: "vila", locality: "Vila Formosa",
    description: "Confira a referência Vila Formosa no Novo Mundo e organize uma visita à Carplus Autos para comprar ou avaliar um carro.",
    answer: "Vila Formosa é uma referência no Novo Mundo; o município identifica pelo nome tanto a área do córrego quanto o CMEI. Para traçar a rota, complete a origem com a sua rua e número.",
    sections: [
      ["Use o bairro junto do nome popular","No planejador, confira se a origem está no Novo Mundo, em Curitiba. O destino da visita é o endereço da Carplus Autos no Portão, não o CMEI ou o córrego."],
      ["Organize a visita pelo veículo que quer comparar","Envie o link da ficha à equipe e pergunte pela disponibilidade. Se estiver considerando uma troca, já inclua os dados básicos do seu carro para iniciar a avaliação."],
    ],
    sources: [["Prefeitura: córrego Vila Formosa","https://www.curitiba.pr.gov.br/noticias/limpeza-no-corrego-vila-formosa-evita-novos-alagamentos/21817"],["Município: CMEI Vila Formosa","https://locais.curitiba.pr.gov.br/centro-municipal-de-educacao-infantil-vila-formosa/1295"]], lastmod: '2026-12-19' },
  { route: guideRoute("araucaria-pr"), title: "Comprar ou vender carro saindo de Araucária, PR", group: "municipio", locality: "Araucária",
    description: "Da cidade de Araucária à loja no Portão: consulte seminovos, organize uma avaliação e confira a opção de ônibus H12.",
    answer: "A Carplus Autos atende na loja do Portão, em Curitiba, sem anunciar filial em Araucária. Se for de ônibus, consulte o itinerário metropolitano H12 com embarque perto do seu endereço.",
    sections: [
      ["Planeje a ida a partir do seu bairro ou localidade","A cidade tem bairros e localidades rurais. Planeje a rota por rua e número e confirme o ponto da H12 no mapa oficial, sem presumir que a linha passa por todo o município."],
      ["Organize a avaliação antes de decidir como vai chegar","Se quiser vender o carro, envie os dados e pergunte se precisa levar o veículo. Se vai apenas olhar o estoque, combine a visita e confira os horários de ida e volta antes de sair."],
      ["Bairros urbanos listados pela Prefeitura","Barigüi, Boqueirão, Cachoeira, Campina da Barra, Capela Velha, Centro, Chapada, Costeira, Estação, Fazenda Velha, Iguaçu, Passauna, Porto das Laranjeiras, Sabiá, São Miguel, Thomas Coelho, Tindiquera e Vila Nova. Guajuvira e General Lúcio são distritos de expansão na fonte municipal, não itens dessa lista de bairros."],
    ],
    sources: [["Prefeitura: dados de Araucária","https://wiki.araucaria.pr.gov.br/books/turismo-araucaria/page/dados-sobre-araucaria"],["Linha H12 no catálogo da AMEP","https://www.amep.pr.gov.br/linhasehorarios"]], lastmod: '2026-12-19' },
  { route: guideRoute("colombo-pr"), title: "Comprar ou vender carro saindo de Colombo, PR", group: "municipio", locality: "Colombo",
    description: "Guia para quem sai de Colombo para ver seminovos ou avaliar um carro na Carplus Autos, no Portão, em Curitiba.",
    answer: "Quem sai de Colombo pode consultar o estoque ou iniciar a avaliação pela internet. A loja fica no Portão; use a origem exata em Colombo para comparar as rotas antes de agendar.",
    sections: [
      ["Escolha a origem certa em Colombo","Guaraituba, Maracanã e São Gabriel são referências diferentes no município. A Prefeitura separa bairros de loteamentos; use a rua e o número em vez de traçar a rota só pelo nome da cidade."],
      ["Se vai comparar compra e troca na mesma visita","Confirme primeiro a disponibilidade do seminovo. Passe os dados do veículo que quer dar na troca e confirme se é possível reunir avaliação e visita na mesma ida."],
    ],
    sources: [["Prefeitura: dados de Colombo","https://prefeitura.colombo.pr.gov.br/dados-gerais-colombo/"]], lastmod: '2026-12-19' },
  { route: guideRoute("pinhais-pr"), title: "Comprar ou vender carro saindo de Pinhais, PR", group: "municipio", locality: "Pinhais",
    description: "Saindo de Pinhais, confira o estoque da Carplus Autos ou solicite avaliação antes de agendar uma ida à loja do Portão.",
    answer: "A loja fica no Portão, em Curitiba. Se você está em Pinhais, use o guia de ruas municipal para confirmar a origem do deslocamento antes de combinar a visita.",
    sections: [
      ["Use o endereço, não apenas o nome do bairro","Centro, Pineville, Vargem Grande e Weissópolis são pontos de partida diferentes em Pinhais. Preencha a rua e o número e confira se o município no mapa está correto."],
      ["Não saia antes de confirmar o motivo da viagem","Se for ver um carro, confirme que está disponível. Se for vender, mande os dados e confira se a avaliação presencial já pode ser marcada."],
    ],
    sources: [["GeoPinhais: guia municipal de ruas","https://geo.pinhais.pr.gov.br/geo/download/GuiadeRuas.pdf#page=18"]], lastmod: '2026-12-19' },
  { route: guideRoute("fazenda-rio-grande-pr"), title: "Comprar ou vender carro saindo de Fazenda Rio Grande, PR", group: "municipio", locality: "Fazenda Rio Grande",
    description: "Veja os 14 bairros definidos pela Lei 1813/2024 e prepare a visita à loja de seminovos no Portão, em Curitiba.",
    answer: "A loja da Carplus Autos fica no Portão, Curitiba. Use seu endereço em Fazenda Rio Grande para planejar a visita; não há filial local anunciada neste guia.",
    sections: [
      ["Os 14 bairros do mapa legal do município","Centro, Campo do Rio, Estados, Eucaliptos, Gralha Azul, Iguaçu, Industrial I, Campo da Cruz, Nações, Olaria, Parque Tecnológico, Pioneiros, Santa Terezinha e Veneza."],
      ["Antes de sair em direção a Curitiba","Confira a disponibilidade pelo link do seminovo. Para vender, envie fotos atuais e a quilometragem e confirme se a análise presencial pode ser feita na mesma viagem."],
    ],
    sources: [["Lei Municipal 1813/2024, art. 5º","https://ecrie.com.br/sistema/conteudos/arquivo/a_61_15_1_16122024102140.pdf#page=2"]], lastmod: '2026-12-19' },
  { route: guideRoute("sao-jose-dos-pinhais-pr"), title: "Comprar ou vender carro saindo de São José dos Pinhais, PR", group: "municipio", locality: "São José dos Pinhais",
    description: "Compare o estoque e peça avaliação antes de visitar a Carplus Autos no Portão, saindo de São José dos Pinhais.",
    answer: "São José dos Pinhais tem ponto de partida urbano, rural e regional. A Carplus Autos fica no Portão, Curitiba. Confirme seu endereço e o horário da visita antes de sair.",
    sections: [
      ["Localize a origem com o mapa do município","Quem sai de Afonso Pena, Centro ou São Pedro pode abrir a referência municipal, conferir a rua e depois planejar a ida ao Portão. Regionais e áreas institucionais não devem ser confundidas com os bairros."],
      ["Prepare a visita para o que você quer fazer","Se vai comprar, confirme a ficha exata e pergunte pelo histórico do carro. Se vai vender ou trocar, informe o estado geral e verifique se será preciso levar o veículo para avaliar."],
    ],
    sources: [["Prefeitura: mapas do Município","https://www.sjp.pr.gov.br/mapas-do-municipio/"]], lastmod: '2026-12-19' },
];

