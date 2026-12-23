export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  datePublished: string;
  dateModified: string;
  readingMinutes: number;
  answer: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  imageSize?: { width: number; height: number };
  stickers?: string[];
  sections: Array<{ id: string; title: string; paragraphs: string[]; bullets?: string[]; milestones?: Array<{ year: string; title: string; text: string; source: number }> }>;
  faqs: Array<{ q: string; a: string }>;
  sources: Array<{ name: string; url: string }>;
  cta: { label: string; href: string };
  relatedSlugs: string[];
  videos?: Array<{ id: string; title: string }>;
};

export const blogPosts: BlogPost[] = [
{
  "slug": "consumo-carro-usado-cidade-estrada",
  "title": "Consumo de carro usado: como comparar cidade e estrada antes da compra",
  "description": "Aprenda a consultar a tabela do Inmetro pela versão correta e a estimar seu gasto de combustível usando os trajetos que você faz em Curitiba e região.",
  "category": "Compra consciente",
  "datePublished": "2026-11-23",
  "dateModified": "2026-11-23",
  "readingMinutes": 4,
  "answer": "Compare as versões pelo consumo de referência do Inmetro para o mesmo combustível e o mesmo tipo de trajeto. Divida a distância mensal urbana pelo consumo urbano e a rodoviária pelo consumo de estrada; some os litros e multiplique pelo preço que você paga. É uma estimativa: o resultado real depende do uso e do estado do veículo.",
  "image": "/images/editorial/consumo-carro-usado-cidade-estrada.webp",
  "imageAlt": "Carro compacto prateado estacionado ao lado de uma estrada que segue em direção a uma área urbana",
  "imageCaption": "Ilustração gerada por IA. Não representa um veículo do estoque nem um trecho específico de Curitiba.",
  "imageSize": {
    "width": 1200,
    "height": 675
  },
  "stickers": [
    "Cidade e estrada",
    "Tabela do Inmetro",
    "Gasto mensal"
  ],
  "sections": [
    {
      "id": "versao-correta",
      "title": "1. Encontre a linha da versão, não apenas a do modelo",
      "paragraphs": [
        "Dois carros com o mesmo nome podem ter motores, câmbios e versões diferentes. Antes de consultar a tabela do Programa Brasileiro de Etiquetagem Veicular, confirme a versão, a motorização, o combustível e o câmbio do carro anunciado. Busque na edição correspondente ao modelo e ano, quando disponível.",
        "A tabela reúne veículos participantes e serve como referência de comparação. Não encontrou a combinação exata? Não use o número da versão mais parecida como se fosse daquele exemplar. Trate o consumo como uma informação ainda não confirmada."
      ]
    },
    {
      "id": "trajeto",
      "title": "2. Compare o mesmo combustível e o mesmo percurso",
      "paragraphs": [
        "Para deslocamentos com semáforos e trânsito no Portão e em outros bairros de Curitiba, comece pela coluna de cidade. Se sua rotina inclui trechos rodoviários na região metropolitana, reserve uma parte da quilometragem para a coluna de estrada. Num flex, compare gasolina com gasolina ou etanol com etanol; não compare diretamente números em unidades diferentes.",
        "Segundo o Inmetro, as referências vêm de ensaios padronizados e podem diferir do uso real. Carga, ar-condicionado, trânsito, modo de dirigir, pneus e manutenção são alguns dos fatores que interferem no resultado. A nota geral da etiqueta não substitui a leitura das colunas da versão que você está avaliando."
      ]
    },
    {
      "id": "calculo-mensal",
      "title": "3. Transforme quilômetros por litro em litros por mês",
      "paragraphs": [
        "Se você percorre 600 km em cidade e 200 km em estrada no mês, faça duas contas. Num exemplo fictício com 10 km/l na cidade e 14 km/l na estrada, são 60 litros urbanos e cerca de 14,3 litros rodoviários, total de 74,3 litros. Multiplique esse total pelo preço por litro que você utiliza como referência. Não é dado de um carro, cotação ou promessa de consumo.",
        "Repita com a outra versão usando as mesmas distâncias e o mesmo preço de combustível. Some depois os demais gastos que você quiser comparar, como seguro e manutenção. Não tire a média simples entre os dois números de km/l: o que faz diferença é quanto você dirige em cada tipo de trajeto."
      ]
    },
    {
      "id": "visita",
      "title": "4. Na visita, confira o que a tabela não mede",
      "paragraphs": [
        "A etiqueta fala da versão ensaiada; não revela o estado de um carro usado específico. Antes de decidir, confira o histórico de manutenção disponível e peça uma avaliação técnica independente se ainda houver dúvidas. Num test-drive combinado com o vendedor, observe como o carro se comporta em situações parecidas com as suas, mas não tire uma conclusão de consumo com base em poucos quilômetros."
      ],
      "bullets": [
        "Guarde o ano e a versão da tabela consultada para poder conferir a comparação depois.",
        "Use a estimativa de combustível só como uma das colunas ao comparar dois seminovos.",
        "Se o painel mostrar um consumo diferente, verifique qual período ou trajeto está sendo medido antes de tirar conclusões."
      ]
    }
  ],
  "faqs": [
    {
      "q": "O consumo da tabela é garantido no carro usado?",
      "a": "Não. É uma referência de ensaio para a versão. Percurso, manutenção, carga, pneus, clima e forma de conduzir podem mudar o resultado."
    },
    {
      "q": "Posso usar a tabela do modelo novo para estimar o consumo de um usado antigo?",
      "a": "Só use números publicados para a configuração correspondente. Se ano, motor, câmbio ou combustível diferirem, não apresente a estimativa como se fosse do carro em análise."
    },
    {
      "q": "Para quem usa o carro sobretudo em Curitiba, qual coluna olhar primeiro?",
      "a": "Comece pela coluna de cidade se seus deslocamentos ocorrem principalmente em ruas e avenidas. Para viagens frequentes, calcule também os quilômetros rodoviários pela coluna de estrada."
    }
  ],
  "sources": [
    {
      "name": "Inmetro — tabelas do Programa Brasileiro de Etiquetagem Veicular",
      "url": "https://www.gov.br/inmetro/pt-br/assuntos/regulamentacao/avaliacao-da-conformidade/programa-brasileiro-de-etiquetagem/tabelas-de-eficiencia-energetica/veiculos-automotivos-pbe-veicular/"
    },
    {
      "name": "Inmetro — como se calcula o consumo de combustível de referência",
      "url": "https://www.gov.br/inmetro/pt-br/acesso-a-informacao/perguntas-frequentes/avaliacao-da-conformidade/etiquetagem-para-veiculos-leves/como-obter-informacoes-sobre-metodologia-para-calculo-de-consumo-de-combustivel-pbe-veicular"
    }
  ],
  "cta": {
    "label": "Consultar as versões no estoque",
    "href": "/estoque"
  },
  "relatedSlugs": [
    "checklist-comprar-carro-usado-curitiba",
    "financiamento-entrada-cet-custo-total",
    "historia-do-carro-no-brasil-e-do-seminovo"
  ]
},
{
  "slug": "historia-do-carro-no-brasil-e-do-seminovo",
  "title": "Como o carro mudou no Brasil e o que isso ensina ao comprar um seminovo",
  "description": "De 1956 à fábrica no Paraná e ao motor flex: conheça os marcos e saiba o que verificar em um carro usado antes de decidir em Curitiba.",
  "category": "História automotiva",
  "datePublished": "2026-11-22",
  "dateModified": "2026-11-22",
  "readingMinutes": 5,
  "answer": "A indústria brasileira ampliou a produção local, adotou novas tecnologias e chegou ao carro flex. Para escolher um seminovo hoje, descubra qual é a versão de fato, examine o histórico daquele exemplar e confirme documentação e condição mecânica. O ano do carro não responde a essas três perguntas.",
  "image": "/images/editorial/historia-carro-brasil-seminovos.webp",
  "imageAlt": "Carro compacto antigo de cor creme e hatch compacto moderno prata estacionados lado a lado",
  "imageCaption": "Imagem ilustrativa gerada por IA. Não mostra veículos do estoque nem as instalações da Carplus Autos.",
  "imageSize": {
    "width": 1200,
    "height": 675
  },
  "stickers": [
    "Indústria brasileira",
    "Paraná",
    "Compra e venda"
  ],
  "sections": [
    {
      "id": "linha-do-tempo",
      "title": "Quatro momentos da indústria brasileira",
      "paragraphs": [
        "A história não começa com um único modelo. O que mudou por etapas foi a escala com que o Brasil passou a produzir, projetar e adaptar carros para mercados e usos locais."
      ],
      "milestones": [
        {
          "year": "1956",
          "title": "O país organiza a produção local",
          "text": "O Grupo Executivo da Indústria Automobilística, o GEIA, estabeleceu bases para ampliar a produção local de carros e autopeças. A Anfavea também foi fundada nesse ano.",
          "source": 1
        },
        {
          "year": "Fim dos anos 1980",
          "title": "A injeção eletrônica entra na história do carro nacional",
          "text": "A Anfavea registra o Gol GTI como o primeiro automóvel brasileiro com injeção eletrônica. Em vez de escolher um exemplar só pelo apelido do modelo, vale conferir a versão e o sistema que ele realmente usa.",
          "source": 1
        },
        {
          "year": "1998",
          "title": "São José dos Pinhais entra no mapa industrial",
          "text": "A Renault inaugurou sua fábrica brasileira em São José dos Pinhais. A história do automóvel no país também passa pela Região Metropolitana de Curitiba, não apenas pelo ABC paulista.",
          "source": 2
        },
        {
          "year": "Anos 2000",
          "title": "O flex vira parte da rotina",
          "text": "A tecnologia flex permite ao motor projetado para esse fim operar com gasolina, etanol ou mistura, conforme orientação do fabricante. A expansão do flex é um dos marcos apontados pela Anfavea.",
          "source": 1
        }
      ]
    },
    {
      "id": "ano-modelo-versao",
      "title": "Curiosidade: fabricação, ano-modelo e versão não são sinônimos",
      "paragraphs": [
        "Um carro pode ter sido fabricado em um ano e pertencer ao ano-modelo seguinte. A versão identifica o conjunto comercial: motorização, transmissão e equipamentos podem variar dentro do mesmo modelo e do mesmo ano-modelo.",
        "Antes de comparar dois anúncios, confirme os dois anos na documentação e cheque a versão e os equipamentos no veículo. Em especial, não deduza que um item de segurança está presente pelo nome da família do carro."
      ]
    },
    {
      "id": "tres-verificacoes",
      "title": "Antes de comprar um usado, faça três verificações separadas",
      "paragraphs": [
        "Para quem procura um carro na região do Portão, comece pelo tamanho que cabe na garagem e pela rotina real: trânsito, estrada, ocupantes e manutenção prevista. Só depois passe à comparação entre exemplares."
      ],
      "bullets": [
        "Identificação e documentação: confira os dados com o vendedor e consulte o extrato do Detran-PR e os canais de recall da Senatran. Repita a consulta perto do fechamento.",
        "Condição: histórico de manutenção e inspeção independente complementam o extrato. Em eletrificados, confirme se há diagnóstico compatível para os componentes de alta tensão.",
        "Negociação: compare o que está escrito na proposta, confirme quem recebe e deixe claro o que será entregue, quando e com quais pendências resolvidas."
      ]
    },
    {
      "id": "venda-troca-consignacao",
      "title": "Quem vende também precisa comparar mais do que o valor anunciado",
      "paragraphs": [
        "Na venda, separe as informações do veículo, o histórico disponível e o que precisa de reparo. Em uma troca, compare o valor atribuído ao seu carro e o valor total do veículo de destino. Na consignação, leia o prazo, a remuneração, a responsabilidade pela guarda e as regras de desistência antes de decidir.",
        "A Carplus Autos atende no Portão, em Curitiba, para conversar sobre compra, venda, troca e consignação. Confirme com a equipe as condições de cada proposta e a disponibilidade do veículo antes de se deslocar."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Um carro com ano-modelo mais novo é sempre melhor?",
      "a": "Não. Compare o equipamento que a versão efetivamente tem, condição, histórico e custos previstos. Dois exemplares do mesmo ano podem ter conservação bem diferente."
    },
    {
      "q": "O extrato e a consulta de recall substituem a vistoria mecânica?",
      "a": "Não. São verificações complementares. Os canais oficiais informam registros e pendências disponíveis; uma inspeção verifica os componentes que o profissional avaliou."
    },
    {
      "q": "O carro mostrado na capa está à venda?",
      "a": "Não. A capa é uma ilustração gerada por IA. Consulte o estoque atual e confirme disponibilidade com a Carplus Autos."
    }
  ],
  "sources": [
    {
      "name": "Anfavea · Linha do tempo da indústria automotiva brasileira",
      "url": "https://anfavea.com.br/site/institucional/linha-do-tempo/"
    },
    {
      "name": "Renault · História da fábrica brasileira em São José dos Pinhais",
      "url": "https://www.renault.com.br/renault-no-brasil.html"
    },
    {
      "name": "Detran-PR · Consultar extrato de veículo",
      "url": "https://www.detran.pr.gov.br/servicos/Transporte-e-Transito/Veiculos/Consultar-extrato-de-veiculo-0A30boka"
    },
    {
      "name": "Senatran · Consultar recall de veículos",
      "url": "https://www.gov.br/pt-br/servicos/realizar-consulta-sobre-recall-de-veiculos"
    }
  ],
  "cta": {
    "label": "Conversar sobre compra ou venda",
    "href": "/contato"
  },
  "relatedSlugs": [
    "checklist-comprar-carro-usado-curitiba",
    "documentos-transferencia-veiculo-parana",
    "troca-venda-direta-consignacao"
  ]
},
  {
    "slug": "checklist-comprar-carro-usado-curitiba",
    "title": "Checklist para comprar carro usado em Curitiba",
    "description": "Saiba o que conferir na documentação, na avaliação mecânica e no orçamento antes de comprar um carro usado em Curitiba.",
    "category": "Compra segura",
    "datePublished": "2026-11-08",
    "dateModified": "2026-11-08",
    "readingMinutes": 4,
    "answer": "Para comprar um carro usado em Curitiba, confira a documentação e as restrições, examine o histórico de manutenção, faça avaliação mecânica independente e compare o custo completo da compra. Registre por escrito as condições negociadas antes de pagar ou assinar.",
    "image": "/images/vehicles/hyundai-hb20-limited-1-0-flex-manual-2026/01.webp",
    "imageAlt": "Hyundai HB20 prata visto de frente e de lado no pátio da Carplus Autos",
    "imageCaption": "Imagem do acervo do site da Carplus Autos. Uso ilustrativo, sem indicação de disponibilidade atual.",
    "sections": [
      {
        "id": "necessidades",
        "title": "Qual carro combina com a sua rotina?",
        "paragraphs": [
          "Comece pelo uso real: deslocamentos urbanos, viagens, passageiros, garagem e volume de bagagem. Quem circula diariamente por Curitiba pode dar mais peso à facilidade de estacionar e ao conforto no trânsito. Quem viaja com frequência deve avaliar espaço, segurança e comportamento na estrada, sempre dentro dos limites legais.",
          "Anote requisitos indispensáveis e itens apenas desejáveis. Isso ajuda a comparar veículos equivalentes e evita escolher só pela aparência. Experimente a posição de dirigir, a visibilidade e o acesso aos bancos. Se utiliza cadeirinha, confira a compatibilidade e as instruções do fabricante."
        ]
      },
      {
        "id": "documentacao",
        "title": "O que consultar antes de visitar o veículo?",
        "paragraphs": [
          "Peça os dados necessários à consulta oficial e confira se a identificação do veículo corresponde ao anúncio e aos documentos apresentados. O extrato do Detran-PR permite verificar pendências e registros relevantes. Como os dados mudam, faça uma nova consulta perto do fechamento.",
          "Uma consulta documental não revela, por si só, o estado mecânico nem todo o histórico de uso. Trate documentos, inspeção e conversa com o vendedor como verificações complementares. Se houver restrição ou informação divergente, esclareça antes de avançar."
        ],
        "bullets": [
          "Conferir placa, Renavam, ano-modelo e identificação do proprietário ou representante.",
          "Consultar débitos, multas, restrições e registros disponíveis no canal oficial.",
          "Solicitar histórico de manutenção, notas de serviços e manual, quando existentes.",
          "Perguntar sobre reparos anteriores e registrar as informações relevantes."
        ]
      },
      {
        "id": "inspecao",
        "title": "Como avaliar a condição do carro usado?",
        "paragraphs": [
          "Observe o veículo com boa iluminação. Confira pneus, vidros, faróis, cintos, comandos, ar-condicionado e sinais de umidade no interior. Diferenças de acabamento, ruídos ou desgaste merecem avaliação, mas não permitem um diagnóstico seguro por fotografia ou observação isolada.",
          "Combine uma inspeção com profissional independente de sua confiança. Peça que avalie os sistemas adequados ao modelo, incluindo freios, suspensão, motor, transmissão e possíveis vazamentos. Em híbridos e elétricos, procure alguém com capacitação e equipamentos compatíveis.",
          "No teste de condução autorizado, observe partida, resposta dos comandos, frenagem e ruídos. Evite manobras arriscadas. A vistoria documental e uma eventual avaliação cautelar têm escopos próprios: pergunte o que cada relatório cobre e não suponha que substituem um diagnóstico mecânico."
        ]
      },
      {
        "id": "orcamento",
        "title": "Como saber se o preço cabe no orçamento?",
        "paragraphs": [
          "A Fipe apresenta preços médios nacionais e serve como referência, não como preço obrigatório. Consulte a versão e o ano-modelo corretos, com o mês de referência. Conservação e condições de mercado podem explicar diferenças, que devem ser analisadas junto com as demais informações.",
          "Compare o desembolso completo, não apenas o anúncio. Reserve espaço para transferência, seguro, tributos aplicáveis, combustível e manutenção. Uma compra que consome toda a reserva pode deixar despesas previsíveis sem cobertura. Se houver financiamento, compare também entrada, CET e soma das parcelas."
        ]
      },
      {
        "id": "fechamento",
        "title": "O que conferir antes de fechar negócio?",
        "paragraphs": [
          "Releia a proposta com calma. Identifique quem vende, quem recebe e quais serviços estão incluídos. Combine como serão resolvidas pendências e quando ocorrerão entrega e transferência. Não aceite pressão para pular verificações nem envie valores para destinatários sem vínculo esclarecido com a operação.",
          "Na Carplus Autos, no Portão, em Curitiba, use este roteiro para organizar suas perguntas antes de conversar sobre um veículo. As imagens deste artigo são ilustrativas e não indicam disponibilidade atual."
        ],
        "bullets": [
          "Guardar anúncio, proposta, contrato e comprovantes.",
          "Registrar preço, forma de pagamento, itens entregues e condições negociadas.",
          "Confirmar destinatário e compensação do pagamento pelos próprios canais bancários.",
          "Planejar a transferência e conferir o documento final."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Quilometragem baixa basta para escolher um usado?",
        "a": "Não. Histórico de manutenção, tempo de uso, conservação e avaliação mecânica também precisam ser considerados."
      },
      {
        "q": "A consulta do Detran substitui a inspeção?",
        "a": "Não. Ela ajuda a conferir a situação cadastral e os registros disponíveis, mas não diagnostica a mecânica."
      },
      {
        "q": "A Fipe determina o preço da compra?",
        "a": "Não. A Fipe é uma referência média. O preço negociado depende do veículo e das condições da operação."
      }
    ],
    "sources": [
      {
        "name": "Detran-PR: consultar extrato de veículo",
        "url": "https://www.detran.pr.gov.br/servicos/Cidadao/IPVA/Consultar-extrato-de-veiculo-0A30boka"
      },
      {
        "name": "Fipe: como interpretar o preço médio de veículos",
        "url": "https://www.fipe.org.br/pt-br/indices/veiculos"
      }
    ],
    "cta": {
      "label": "Conversar sobre a compra de um usado",
      "href": "/contato"
    },
    "relatedSlugs": [
      "documentos-transferencia-veiculo-parana",
      "financiamento-entrada-cet-custo-total",
      "troca-venda-direta-consignacao"
    ]
  },
  {
    "slug": "documentos-transferencia-veiculo-parana",
    "title": "Documentos e transferência de veículo no Paraná",
    "description": "Vai transferir um carro no Paraná? Saiba quando assinar a ATPV-e pelo app CNH do Brasil, quais alternativas o Detran-PR admite e o que guardar.",
    "category": "Documentação",
    "datePublished": "2026-11-08",
    "dateModified": "2026-12-07",
    "readingMinutes": 5,
    "answer": "Desde 26 de novembro de 2026, o Detran-PR exige assinatura eletrônica avançada ou qualificada nas ATPV-e apresentadas ao órgão. Há exceções para determinados processos anteriores e transferências interestaduais. Emitir ou assinar a autorização não conclui a transferência: acompanhe o registro até a confirmação.",
    "image": "/images/vehicles/renault-kardian-iconic-1-0-turbo-automatico-2026/01.webp",
    "imageAlt": "Renault Kardian preto visto de frente e de lado na Carplus Autos",
    "imageCaption": "Imagem do acervo do site da Carplus Autos. Uso ilustrativo, sem indicação de disponibilidade atual.",
    "sections": [
      {
        "id": "documentos",
        "title": "Quais documentos separar para a transferência?",
        "paragraphs": [
          "O ponto de partida é identificar o documento de transferência aplicável ao veículo e a situação de comprador e vendedor. Pessoa física, empresa, procurador e veículo de outro estado podem ter exigências diferentes. Consulte a lista oficial antes de agendar, porque um checklist genérico não cobre todas as situações.",
          "Como preparação, reúna documento de identificação e CPF, comprovante de endereço aceito, documentação do veículo e instrumento de transferência correspondente. Se houver representação, confirme os poderes e a forma exigida. Separe também os comprovantes e protocolos produzidos durante o processo."
        ],
        "bullets": [
          "Conferir nomes e dados das partes antes de preencher ou assinar.",
          "Identificar se será utilizado CRV físico ou ATPV-e.",
          "Verificar exigências para empresa, procuração ou registro em outro estado.",
          "Consultar débitos e restrições antes de marcar a conclusão."
        ]
      },
      {
        "id": "atpve",
        "title": "Qual é a diferença entre CRLV-e e ATPV-e?",
        "paragraphs": [
          "O CRLV-e é o documento de registro e licenciamento. A ATPV-e é a autorização utilizada para formalizar a transferência. Um arquivo não substitui o outro. O Detran-PR orienta a emissão da ATPV-e para documentos emitidos a partir de 1º de janeiro de 2021.",
          "Antes de emitir, revise a identificação do comprador, os dados do veículo e as informações da venda. No procedimento aplicável ao seu caso, confirme como as assinaturas serão feitas e validadas. Não presuma que qualquer assinatura eletrônica é aceita nem que todo processo pode ser concluído sem atendimento presencial."
        ]
      },
      {
        "id": "assinatura-atpve",
        "title": "O que mudou na assinatura da ATPV-e em 26 de novembro de 2026?",
        "paragraphs": [
          "A Portaria 1.913 do Detran-PR passou a exigir assinatura eletrônica avançada ou qualificada para a ATPV-e apresentada ao órgão. Uma foto da assinatura ou o PDF impresso e assinado à mão não equivalem à assinatura eletrônica aceita. Use os canais indicados pelo Detran-PR e, se alguém assinar em nome de outra pessoa ou de uma empresa, confira a documentação de representação.",
          "As exceções dependem do documento e da situação. O CRV físico antigo válido segue o seu próprio procedimento. Para ATPV-e já assinada, processos em andamento ou transferências entre estados, confira na cartilha a regra aplicável antes de emitir ou assinar novamente. A cartilha do Detran-PR esclarece que, enquanto as plataformas estaduais não puderem trocar dados entre si, a exceção do papel com firmas reconhecidas por autenticidade vale nos dois sentidos: de outro estado para o Paraná e do Paraná para outro estado. Antes de assinar, informe a origem e o destino ao órgão responsável pelo registro e confirme o procedimento da transação. Não combine assinatura física e digital no mesmo documento."
        ],
        "bullets": [
          "Antes de fechar em Curitiba, confirme em qual estado o veículo está registrado e onde será registrado após a venda.",
          "Se a transferência já começou, reúna os protocolos e as datas antes de decidir se precisa emitir uma nova autorização.",
          "Depois da assinatura, guarde o comprovante e acompanhe a conclusão no canal oficial. Assinatura, comunicação de venda e registro final são etapas distintas."
        ]
      },
      {
        "id": "onde-assinar-atpve",
        "title": "Onde assinar a ATPV-e no Paraná sem precisar refazer o documento?",
        "paragraphs": [
          "Antes de assinar, confirme onde o carro está registrado, para onde vai e se o documento é o CRV antigo ou a ATPV-e. Se for ATPV-e, verifique se a operação aparece no aplicativo CNH do Brasil. O Detran-PR orienta que a opção GOV.br seja usada dentro do fluxo habilitado nesse aplicativo, não no assinador avulso.",
          "A cartilha também descreve o uso de assinatura qualificada ICP-Brasil diretamente no PDF no procedimento admitido, assinatura eletrônica de cartório ou e-Notariado e plataformas autorizadas com integração ativa. Se a venda envolver uma empresa, não use e-CNPJ no lugar da identificação da pessoa que assina: confirme os poderes de representação e o meio admitido."
        ],
        "bullets": [
          "Comprando em Curitiba um veículo registrado em outra UF? Informe origem, destino e se o documento já foi assinado ao consultar o Detran-PR.",
          "Guardou o PDF assinado? Preserve o arquivo original e o protocolo. Evite editar ou imprimir e escanear o PDF para substituir o original.",
          "Antes de usar outro método para a segunda assinatura, pergunte se a combinação é aceita no mesmo fluxo. Um PDF assinado por um meio não garante que o próximo passo funcione por outro."
        ]
      },
      {
        "id": "etapas",
        "title": "Como organizar o processo sem perder etapas?",
        "paragraphs": [
          "Monte uma sequência com responsabilidades e datas. Primeiro, verifique o cadastro e o documento aplicável. Depois, combine a formalização, os pagamentos e a entrega. Siga as orientações oficiais para vistoria, atendimento, taxas e conclusão. Ao final, confira se a mudança aparece no registro e se o documento está correto.",
          "Não trate um comprovante de agendamento como confirmação de conclusão. Acompanhe o protocolo até o fim e guarde os documentos em local seguro. Se um terceiro cuidar do procedimento, peça a identificação do serviço, os comprovantes e a informação sobre o que ainda falta."
        ],
        "bullets": [
          "Consultar a lista atualizada do serviço antes de sair de casa.",
          "Confirmar se é necessário agendar atendimento em Curitiba.",
          "Discriminar taxas oficiais e honorários de eventual prestador.",
          "Revisar os dados do documento emitido e solicitar correção se necessário."
        ]
      },
      {
        "id": "prazo",
        "title": "Qual é o prazo de transferência no Paraná?",
        "paragraphs": [
          "A página oficial consultada em 8 de novembro de 2026 apresenta a regra geral de 30 dias e informa, para o Paraná, o prazo de 60 dias conforme o Despacho nº 450/2024. Como a própria página distingue essas referências, confirme com o Detran-PR o prazo aplicável à sua operação, especialmente em casos interestaduais.",
          "Organize o procedimento desde a assinatura e não espere o último dia. Pendências documentais ou necessidade de correção podem exigir novos atendimentos. Este texto é uma orientação geral de organização, não uma análise jurídica do seu caso nem autorização para adiar obrigações."
        ]
      },
      {
        "id": "comunicacao",
        "title": "Quem deve comunicar a venda?",
        "paragraphs": [
          "O Detran-PR atribui a comunicação de venda ao vendedor. O registro da intenção de venda, usado para emitir a ATPV-e, não dispensa essa comunicação. Confira se ela foi efetivada e mantenha o comprovante: entregar as chaves e confiar apenas no compromisso do comprador deixa uma etapa importante sem verificação.",
          "Comprador e vendedor devem combinar como acompanharão cada etapa. Um contrato pode organizar responsabilidades entre as partes, mas não substitui os procedimentos exigidos pelo órgão de trânsito. Na dúvida, use os canais oficiais e explique a situação concreta do veículo."
        ]
      },
      {
        "id": "custos",
        "title": "Como planejar os custos e evitar retrabalho?",
        "paragraphs": [
          "Confira as taxas vigentes no momento da operação. Além dos valores oficiais, podem existir serviços contratados à parte, conforme o procedimento escolhido. Peça a discriminação por escrito e confirme o que está incluído antes de autorizar qualquer serviço.",
          "Leve uma lista de dúvidas à negociação: quem providencia cada documento, quem paga cada despesa, quais pendências precisam ser resolvidas e como será comprovada a conclusão. Essa organização ajuda tanto na compra particular quanto na conversa com uma loja no Portão ou em outro bairro de Curitiba."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Posso assinar a ATPV-e no assinador comum do GOV.br?",
        "a": "Para a ATPV-e apresentada ao Detran-PR, a opção GOV.br é aceita no fluxo habilitado dentro do aplicativo CNH do Brasil. Se a opção não estiver disponível para o seu processo, consulte na cartilha oficial os outros caminhos aceitos."
      },
      {
        "q": "Ainda posso imprimir a ATPV-e e reconhecer firma em cartório?",
        "a": "Não como regra geral para novos processos no Paraná. Desde 26/11/2026, o Detran-PR aceita a ATPV-e com assinatura eletrônica avançada ou qualificada. Confira as exceções para processos anteriores e para transferências entre o Paraná e outros estados, tanto de entrada quanto de saída, quando as plataformas não puderem trocar dados entre si."
      },
      {
        "q": "Emitir a ATPV-e conclui a transferência?",
        "a": "Não. A emissão é uma etapa. É necessário cumprir o procedimento e confirmar a alteração do registro."
      },
      {
        "q": "Intenção de venda e comunicação de venda são iguais?",
        "a": "Não. O próprio Detran-PR esclarece que registrar a intenção não dispensa comunicar a venda."
      },
      {
        "q": "Existe um preço único informado neste guia?",
        "a": "Não. Consulte as taxas oficiais vigentes e separe eventuais serviços contratados à parte."
      }
    ],
    "sources": [
      {
        "name": "Detran-PR: orientações atualizadas e exceções para transferências entre estados",
        "url": "https://www.detran.pr.gov.br/Noticia/Detran-PR-divulga-cartilha-que-orienta-sobre-assinaturas-eletronicas-nas-transferencias-de"
      },
      {
        "name": "Detran-PR: cartilha sobre assinaturas eletrônicas da ATPV-e (PDF)",
        "url": "https://www.parana.pr.gov.br/sites/default/arquivos_restritos/files/documento/2026-11/guia_-_portaria_1.913.2026.pdf"
      },
      {
        "name": "Detran-PR: mudança na assinatura da ATPV-e, publicada em 25/11/2026",
        "url": "https://www.detran.pr.gov.br/Noticia/Apos-atualizacao-do-Contran-Detran-PR-passa-exigir-assinatura-eletronica-nas-transferencias"
      },
      {
        "name": "Detran-PR: transferir propriedade de veículo",
        "url": "https://www.detran.pr.gov.br/servicos/Veiculo/Compra-e-venda/Transferir-propriedade-de-veiculo-ERrZE36k"
      },
      {
        "name": "Detran-PR: registrar intenção de venda e emitir ATPV-e",
        "url": "https://www.detran.pr.gov.br/servicos/Veiculo/Compra-e-venda/Registrar-intencao-de-venda-do-veiculo-K03YMj34"
      },
      {
        "name": "Detran-PR: comunicar venda de veículo",
        "url": "https://www.detran.pr.gov.br/servicos/Veiculo/Compra-e-venda/Comunicar-venda-de-veiculo-jlNDgog1"
      }
    ],
    "cta": {
      "label": "Tirar dúvidas sobre a documentação",
      "href": "/contato"
    },
    "relatedSlugs": [
      "checklist-comprar-carro-usado-curitiba",
      "financiamento-entrada-cet-custo-total",
      "troca-venda-direta-consignacao"
    ]
  },
  {
    "slug": "financiamento-entrada-cet-custo-total",
    "title": "Financiamento de carro: entrada, CET e custo total",
    "description": "Aprenda a comparar propostas de financiamento de veículo olhando entrada, prazo, CET e desembolso total, além do valor da parcela.",
    "category": "Financiamento",
    "datePublished": "2026-11-08",
    "dateModified": "2026-11-08",
    "readingMinutes": 4,
    "answer": "Para comparar financiamentos de carro, peça propostas com o mesmo valor financiado e prazo. Avalie entrada, CET, quantidade de parcelas e desembolso total. Uma prestação menor pode resultar de um prazo maior e não significa, sozinha, uma compra mais barata.",
    "image": "/images/vehicles/toyota-corolla-cross-xrx-1-8-hibrido-automatico-2025/01.webp",
    "imageAlt": "Toyota Corolla Cross cinza em frente à fachada da Carplus Autos",
    "imageCaption": "Imagem do acervo do site da Carplus Autos. Uso ilustrativo, sem indicação de disponibilidade atual.",
    "sections": [
      {
        "id": "entrada",
        "title": "Como escolher o valor da entrada?",
        "paragraphs": [
          "A entrada reduz a parte da compra que será financiada. Mantidas as outras condições, financiar menos tende a reduzir os juros pagos em reais. Mas usar toda a reserva pode comprometer despesas que aparecem logo após a compra, como seguro, documentação e manutenção inicial.",
          "Comece pelo dinheiro disponível depois de preservar uma reserva compatível com sua realidade. Não existe neste guia um percentual de entrada ideal para todos. Compare cenários e peça a proposta efetiva: as condições dependem da instituição, do veículo e da análise de crédito. Simulação não equivale a aprovação."
        ]
      },
      {
        "id": "cet",
        "title": "O que é CET e por que ele importa?",
        "paragraphs": [
          "CET significa Custo Efetivo Total. Segundo o Banco Central, ele considera os encargos e despesas da operação, como juros, tarifas, tributos e outros custos aplicáveis. Por isso, comparar apenas a taxa de juros anunciada pode esconder diferenças importantes entre propostas.",
          "Solicite o CET anual e o demonstrativo de cálculo antes da contratação. A Resolução CMN nº 4.881 trata da apuração e da informação desse custo. Compare propostas equivalentes e verifique também os valores em reais: a taxa ajuda a comparar o crédito, enquanto o desembolso total mostra o impacto no orçamento."
        ]
      },
      {
        "id": "comparacao",
        "title": "O que colocar lado a lado nas propostas?",
        "paragraphs": [
          "Organize uma ficha por proposta e registre a data. Se o prazo ou a entrada mudar, destaque essa diferença antes de concluir qual opção é melhor. Confira também se as parcelas são iguais, quando vencem e se existe algum pagamento final diferente.",
          "Leia cada serviço adicional separadamente. Pergunte quais itens fazem parte do crédito, quais foram contratados à parte e quais são opcionais. Uma explicação verbal não substitui os valores e as condições no documento que você vai assinar."
        ],
        "bullets": [
          "Preço do veículo e valor da entrada.",
          "Valor financiado e despesas incorporadas ao saldo.",
          "Taxa de juros, CET anual e demonstrativo de cálculo.",
          "Número, valor e datas das parcelas, incluindo eventual parcela final.",
          "Custos pagos fora das parcelas e condições de produtos adicionais.",
          "Condições de atraso, liquidação antecipada e garantias do contrato."
        ]
      },
      {
        "id": "custo-total",
        "title": "Como calcular o desembolso total da compra?",
        "paragraphs": [
          "Some a entrada, todas as parcelas e os custos pagos separadamente para realizar a compra. Se as prestações forem iguais, multiplique o valor de uma pelo número de pagamentos. Se forem diferentes, some cada valor. Não conte uma despesa duas vezes quando ela já estiver embutida nas parcelas.",
          "Faça uma segunda conta para manter o carro: combustível, estacionamento, seguro, tributos e manutenção prevista. Esses gastos não são todos componentes do CET do financiamento, mas precisam caber no orçamento mensal. Uma proposta pode ter crédito competitivo e ainda assim ser pesada para sua renda.",
          "Use valores comprovados ou estimativas identificadas como estimativas. Peça cotações e revise a conta caso mude o veículo escolhido. A comparação fica mais útil quando todos os custos estão na mesma folha, em vez de espalhados por mensagens e anúncios."
        ]
      },
      {
        "id": "prazo",
        "title": "Vale a pena alongar o financiamento?",
        "paragraphs": [
          "Um prazo maior pode reduzir a prestação, mas também prolonga o compromisso e pode elevar o total de juros. O resultado depende da taxa e das demais condições de cada proposta. Compare o total final e não escolha automaticamente o maior prazo disponível.",
          "Teste uma situação de renda menor ou de despesa inesperada. Pergunte se a parcela continuaria administrável e quanto sobraria depois das despesas essenciais. Se o orçamento ficar apertado, considere rever a faixa de preço do carro ou aguardar para aumentar a entrada."
        ]
      },
      {
        "id": "assinatura",
        "title": "O que conferir antes de assinar?",
        "paragraphs": [
          "Confira quem é a instituição credora e leia a versão final do contrato. Verifique se entrada, prazo, serviços e valores correspondem à proposta aceita. Peça explicação para qualquer diferença e guarde uma cópia completa, junto com o demonstrativo do CET.",
          "As informações deste artigo são educativas. Não representam oferta de crédito da Carplus Autos, taxa disponível, promessa de aprovação ou recomendação individual. Ao conversar sobre financiamento em Curitiba, solicite as condições concretas e avalie se atendem ao seu orçamento."
        ]
      }
    ],
    "faqs": [
      {
        "q": "O menor juro significa o menor custo?",
        "a": "Não necessariamente. Compare o CET, os custos em reais e o total a pagar em propostas equivalentes."
      },
      {
        "q": "A parcela menor é sempre melhor?",
        "a": "Não. Ela pode vir acompanhada de mais parcelas e maior desembolso total."
      },
      {
        "q": "Simulação garante aprovação?",
        "a": "Não. A contratação depende da análise e das condições da instituição responsável."
      }
    ],
    "sources": [
      {
        "name": "Banco Central: cuidados ao contratar crédito",
        "url": "https://www.bcb.gov.br/meubc/faqs/p/cuidados-na-hora-de-contratar-uma-operacao-de-credito"
      },
      {
        "name": "Banco Central: Resolução CMN nº 4.881, sobre o CET",
        "url": "https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?numero=4881&tipo=Resolu%C3%A7%C3%A3o+CMN"
      }
    ],
    "cta": {
      "label": "Conversar sobre as opções de compra",
      "href": "/contato"
    },
    "relatedSlugs": [
      "checklist-comprar-carro-usado-curitiba",
      "documentos-transferencia-veiculo-parana",
      "troca-venda-direta-consignacao"
    ]
  },
  {
    "slug": "troca-venda-direta-consignacao",
    "title": "Troca, venda direta ou consignação: como escolher?",
    "description": "Compare troca, venda direta e consignação de veículo pelo valor líquido, pelo prazo e pelas responsabilidades antes de decidir.",
    "category": "Venda e troca",
    "datePublished": "2026-11-08",
    "dateModified": "2026-11-08",
    "readingMinutes": 4,
    "answer": "A troca pode simplificar a compra do próximo carro; a venda direta exige conduzir a negociação; e a consignação envolve um intermediário nas condições do contrato. Compare o valor líquido a receber, o tempo disponível e as responsabilidades de cada modalidade antes de escolher.",
    "image": "/images/vehicles/ford-edge-titanium-3-5-v6-awd-automatico-2016/01.webp",
    "imageAlt": "Ford Edge branco visto de frente e de lado no showroom da Carplus Autos",
    "imageCaption": "Imagem do acervo do site da Carplus Autos. Uso ilustrativo, sem indicação de disponibilidade atual.",
    "sections": [
      {
        "id": "troca",
        "title": "Quando faz sentido dar o carro na troca?",
        "paragraphs": [
          "Na troca, o valor atribuído ao veículo atual entra na composição da compra de outro. A conveniência pode estar em coordenar avaliação, pagamento da diferença e entrega na mesma negociação. Isso não significa que qualquer oferta de troca seja a melhor opção financeira.",
          "Peça os números separados: preço do carro desejado, avaliação do seu usado, diferença a pagar e despesas da operação. Se houver financiamento, acrescente o custo do crédito. Uma avaliação aparentemente alta pode perder vantagem se o outro veículo ou os encargos ficarem mais caros.",
          "Compare a proposta completa com um cenário de venda do carro atual e compra posterior. Considere também como você se deslocaria durante um intervalo sem veículo. O custo e o transtorno dessa espera podem ser relevantes na sua rotina em Curitiba."
        ]
      },
      {
        "id": "venda-direta",
        "title": "O que muda na venda direta?",
        "paragraphs": [
          "A expressão pode se referir à venda ao comprador final ou à venda do carro para uma empresa, sem adquirir outro na mesma operação. Identifique qual situação está sendo proposta. Em qualquer caso, preço, forma de pagamento, entrega e documentação precisam ficar claros.",
          "A venda para particular pode exigir anúncio, atendimento, visitas, verificação de propostas e acompanhamento da transferência. A venda para uma loja pode concentrar parte dessas etapas, mas prazo e valor dependem da oferta concreta. Não existe garantia de que uma modalidade sempre pagará mais.",
          "Organize visitas com segurança e proteja documentos pessoais. Antes da entrega, confirme o recebimento pelo seu próprio canal bancário. Imagem de comprovante ou promessa de pagamento não é confirmação de dinheiro disponível. Se houver intermediário, esclareça por escrito quem compra, quem paga e quem receberá o veículo."
        ]
      },
      {
        "id": "consignacao",
        "title": "Como avaliar uma proposta de consignação?",
        "paragraphs": [
          "Na consignação, o veículo é colocado à disposição de um intermediário para venda conforme um contrato. O acordo deve esclarecer preço, remuneração, custódia e repasse. Não confunda deixar o carro em exposição com já ter vendido e recebido.",
          "Leia o contrato antes de entregar chaves e documentos. Se algum ponto estiver ausente, solicite esclarecimento por escrito. Não presuma que seguro, preparação, reparos ou transporte estão incluídos. A oferta e as condições de consignação precisam ser confirmadas com a empresa escolhida."
        ],
        "bullets": [
          "Qual é o valor líquido combinado e como a comissão será calculada?",
          "Quem pode autorizar descontos e serviços pagos?",
          "Quem fica responsável pela guarda, pelos testes e por eventuais danos?",
          "Existe cobertura de seguro e quais são suas condições?",
          "Qual é o prazo de repasse após a venda e como ele será comprovado?",
          "Há exclusividade, prazo mínimo, custo de retirada ou regra de encerramento?"
        ]
      },
      {
        "id": "avaliacao",
        "title": "Como usar a Fipe sem transformar referência em promessa?",
        "paragraphs": [
          "A Fipe informa médias nacionais e ressalta que os preços praticados variam conforme características do veículo e condições de mercado. Use a versão e o ano-modelo corretos no mês consultado. O número ajuda a iniciar a comparação, mas não determina quanto alguém pagará pelo seu carro.",
          "Leve à avaliação os registros de manutenção disponíveis e informe o estado do veículo com precisão. Pergunte como foram considerados conservação, despesas identificadas e condições da oferta. Compare valores líquidos, descontando apenas custos efetivamente informados, sem presumir percentuais de comissão ou descontos padrão."
        ]
      },
      {
        "id": "decisao",
        "title": "Qual modalidade combina com a sua prioridade?",
        "paragraphs": [
          "Se precisa de outro carro e quer coordenar as entregas, compare propostas de troca. Se tem tempo para acompanhar interessados, avalie a venda direta. Se prefere intermediação, examine contratos de consignação e o prazo de recebimento. Nenhuma dessas escolhas dispensa verificar documentos e pagamentos.",
          "O Detran-PR orienta que o vendedor faça a comunicação de venda. Depois da negociação, acompanhe essa etapa e a transferência, guardando os respectivos comprovantes. A modalidade comercial escolhida não substitui a regularização do registro.",
          "Para conversar com a Carplus Autos, no Portão, reúna os dados básicos do carro e suas prioridades de prazo e pagamento. Este guia compara modalidades de mercado; não anuncia aceitação garantida, comissão, prazo de venda ou disponibilidade de um serviço específico."
        ]
      }
    ],
    "faqs": [
      {
        "q": "Consignação garante uma data de venda?",
        "a": "Não. Verifique o que o contrato prevê, sem presumir prazo ou preço garantido."
      },
      {
        "q": "O que devo comparar além da avaliação?",
        "a": "Valor líquido, despesas, prazo de recebimento, segurança do pagamento e responsabilidades durante a negociação."
      },
      {
        "q": "Na troca também preciso cuidar da transferência?",
        "a": "Sim. Confirme as etapas de documentação e comunicação de venda aplicáveis, mesmo que outra parte auxilie no processo."
      }
    ],
    "sources": [
      {
        "name": "Fipe: como interpretar o preço médio de veículos",
        "url": "https://www.fipe.org.br/pt-br/indices/veiculos"
      },
      {
        "name": "Detran-PR: comunicar venda de veículo",
        "url": "https://www.detran.pr.gov.br/servicos/Veiculo/Compra-e-venda/Comunicar-venda-de-veiculo-jlNDgog1"
      }
    ],
    "cta": {
      "label": "Conversar sobre venda ou troca",
      "href": "/contato"
    },
    "relatedSlugs": [
      "checklist-comprar-carro-usado-curitiba",
      "documentos-transferencia-veiculo-parana",
      "financiamento-entrada-cet-custo-total"
    ]
  },
{
  "slug": "carro-automatico-ou-manual-curitiba",
  "title": "Carro automático ou manual: qual escolher para rodar em Curitiba",
  "description": "Automático ou manual? Compare conforto no trânsito, consumo, manutenção e revenda para escolher o câmbio certo para sua rotina em Curitiba e região.",
  "category": "Compra consciente",
  "datePublished": "2026-12-08",
  "dateModified": "2026-12-08",
  "readingMinutes": 5,
  "answer": "Para quem enfrenta trânsito diário em Curitiba, o câmbio automático costuma entregar mais conforto e menos desgaste do motorista. O manual pode custar menos na compra e na manutenção em muitos modelos, mas exige mais do condutor em congestionamentos e ladeiras. A escolha certa depende da sua rotina, do orçamento total e do estado do exemplar avaliado.",
  "image": "/images/editorial/carro-automatico-ou-manual-curitiba.svg",
  "imageAlt": "Foto real da Carplus Autos no Portão, em Curitiba, com veículos seminovos em exposição",
  "imageCaption": "Foto real da Carplus Autos, no Portão, em Curitiba. Não indica disponibilidade de um veículo específico; consulte o estoque atual.",
  "imageSize": {
    "width": 1200,
    "height": 675
  },
  "stickers": [
    "Trânsito de Curitiba",
    "Conforto x custo",
    "Manutenção"
  ],
  "sections": [
    {
      "id": "rotina",
      "title": "1. Comece pela sua rotina, não pela preferência dos outros",
      "paragraphs": [
        "Se o seu trajeto passa todos os dias por vias movimentadas de Curitiba, com paradas frequentes e retomadas em ladeira, o automático reduz o esforço de trocar de marcha e segurar o carro na embreagem. Para quem roda mais em estrada ou em horários livres, essa vantagem pesa menos.",
        "Anote quantos quilômetros você faz por semana, quanto desse percurso é urbano e quantas pessoas vão dirigir o carro. Se mais de um motorista usa o veículo e nem todos têm prática com embreagem, o automático também simplifica a convivência."
      ]
    },
    {
      "id": "consumo",
      "title": "2. Consumo: compare a versão exata, não o câmbio no abstrato",
      "paragraphs": [
        "Não existe uma regra única de que manual sempre consome menos. Câmbios automáticos modernos, CVT e automatizados de dupla embreagem têm comportamentos diferentes, e o resultado depende do conjunto motor e câmbio de cada versão.",
        "A comparação correta usa a tabela do Programa Brasileiro de Etiquetagem Veicular do Inmetro para a versão exata, no mesmo combustível e no mesmo tipo de trajeto. Depois, ajuste a expectativa pelo estado do carro usado: manutenção em dia e pneus calibrados fazem diferença no uso real."
      ]
    },
    {
      "id": "manutencao",
      "title": "3. Manutenção e reparos: onde cada câmbio pede atenção",
      "paragraphs": [
        "No manual, embreagem e atuadores são itens de desgaste conhecidos; o custo varia conforme o modelo e o acesso às peças. No automático, a troca do fluido e dos filtros nos prazos do manual do proprietário é decisiva para a durabilidade, e reparos internos tendem a exigir oficina especializada.",
        "Ao avaliar um seminovo, pergunte pelo histórico de manutenção do câmbio. No test-drive, observe trancos, demora nas trocas, ruídos e patinação. Qualquer sintoma merece avaliação técnica antes da compra, seja qual for o câmbio."
      ],
      "bullets": [
        "Peça notas ou registros de troca de fluido do câmbio automático, quando aplicável.",
        "No manual, sinta o ponto da embreagem e ouça ruídos ao engatar as marchas.",
        "Desconfie de câmbio que só funciona bem depois de quente ou que apresenta trancos repetidos."
      ]
    },
    {
      "id": "revenda",
      "title": "4. Preço de compra e revenda em Curitiba",
      "paragraphs": [
        "Em muitos segmentos, versões automáticas têm procura maior e podem ser mais fáceis de revender, enquanto manuais podem aparecer com preço de entrada menor. Isso varia por modelo, ano e estado de conservação, então compare anúncios equivalentes e a referência da tabela Fipe da versão exata.",
        "Não decida só pelo preço anunciado: some seguro, manutenção prevista e o custo de deixar o carro do seu jeito. Um exemplar bem cuidado, com histórico comprovável, vale mais que uma diferença pequena de câmbio no papel."
      ]
    },
    {
      "id": "decisao",
      "title": "5. Um roteiro simples para decidir na visita",
      "paragraphs": [
        "Faça o test-drive em trajeto parecido com o seu: trânsito, ladeira, estacionamento e um trecho mais livre. No Portão e nos bairros vizinhos dá para simular bem o uso urbano de Curitiba em poucos minutos.",
        "Se os dois câmbios atenderem, escolha pelo estado geral do carro e pelo orçamento total. A Carplus Autos fica na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, e a equipe pode mostrar as opções do estoque atual para você comparar pessoalmente."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Carro automático gasta mais combustível que o manual?",
      "a": "Depende da versão. Compare na tabela do Inmetro a mesma motorização e o mesmo combustível, separando trajeto urbano e rodoviário, e considere o estado do exemplar usado."
    },
    {
      "q": "Automático é melhor para quem dirige em Curitiba todos os dias?",
      "a": "Para trânsito frequente e ladeiras, o automático costuma ser mais confortável. Se o uso é mais rodoviário ou esporádico, o manual pode atender bem e custar menos."
    },
    {
      "q": "A manutenção do câmbio automático é sempre mais cara?",
      "a": "Não necessariamente no dia a dia, mas reparos internos tendem a ser mais complexos. O histórico de troca de fluido e o comportamento no test-drive são os melhores sinais."
    },
    {
      "q": "Qual câmbio revende melhor?",
      "a": "Varia por modelo e ano. Em muitos segmentos o automático tem mais procura; compare anúncios equivalentes e a tabela Fipe da versão exata antes de concluir."
    },
    {
      "q": "Posso testar os dois na Carplus Autos?",
      "a": "Sim, conforme o estoque atual. A loja fica na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba. Confirme a disponibilidade pelo WhatsApp (41) 98874-0258."
    }
  ],
  "sources": [
    {
      "name": "Inmetro: Programa Brasileiro de Etiquetagem Veicular",
      "url": "https://www.gov.br/inmetro/pt-br/assuntos/avaliacao-da-conformidade/programa-brasileiro-de-etiquetagem"
    },
    {
      "name": "Fipe: como interpretar o preço médio de veículos",
      "url": "https://www.fipe.org.br/pt-br/indices/veiculos"
    }
  ],
  "cta": {
    "label": "Ver o estoque atual",
    "href": "/estoque"
  },
  "relatedSlugs": [
    "consumo-carro-usado-cidade-estrada",
    "checklist-comprar-carro-usado-curitiba",
    "financiamento-entrada-cet-custo-total"
  ]
},
{
  "slug": "vistoria-cautelar-carro-usado-curitiba",
  "title": "Vistoria cautelar na compra de carro usado: o que ela mostra",
  "description": "Entenda o que a vistoria cautelar verifica em um carro usado, o que ela não garante e como usar o laudo para comprar com segurança em Curitiba.",
  "category": "Compra consciente",
  "datePublished": "2026-12-08",
  "dateModified": "2026-12-11",
  "readingMinutes": 5,
  "answer": "A vistoria cautelar examina a estrutura, a identificação e o histórico aparente do veículo para apontar sinais de colisão, reparos, adulterações e restrições. Ela não substitui a avaliação mecânica nem garante o futuro do carro: é uma camada de verificação que, somada à documentação e ao test-drive, reduz o risco de comprar um problema escondido.",
  "image": "/images/editorial/vistoria-cautelar-carro-usado-curitiba.svg",
  "imageAlt": "Foto real da Carplus Autos no Portão, em Curitiba, loja de compra e venda de veículos",
  "imageCaption": "Foto real da Carplus Autos, no Portão, em Curitiba. Não indica disponibilidade de um veículo específico; consulte o estoque atual.",
  "imageSize": {
    "width": 1200,
    "height": 675
  },
  "stickers": [
    "Estrutura e identificação",
    "Laudo antes da compra",
    "Menos risco"
  ],
  "sections": [
    {
      "id": "o-que-verifica",
      "title": "1. O que a vistoria cautelar verifica",
      "paragraphs": [
        "A vistoria cautelar compara os pontos de identificação do veículo, como chassi, motor e etiquetas, com os documentos, e examina a estrutura em busca de sinais de colisão, soldas, repinturas e trocas de peças. Também pode apontar indícios de passagem por leilão, sinistro ou restrições, conforme a base consultada pela empresa vistoriadora.",
        "O resultado costuma vir em laudo com fotos e apontamentos por item. Leia o laudo inteiro, não só a conclusão: um reparo estético bem feito é diferente de um dano estrutural, e o documento ajuda a separar uma coisa da outra."
      ]
    },
    {
      "id": "limites",
      "title": "2. O que ela não garante",
      "paragraphs": [
        "A cautelar não é uma revisão mecânica completa. Motor, câmbio, suspensão e eletrônica precisam de avaliação própria, idealmente com test-drive e, quando houver dúvida, mecânico de confiança. Também não prevê defeitos futuros nem substitui a conferência da documentação no Detran-PR.",
        "Trate o laudo como uma fotografia técnica do momento da inspeção. Se o carro rodou muito depois da vistoria ou passou por reparos, o laudo antigo perde valor e uma nova verificação faz sentido."
      ]
    },
    {
      "id": "quando-pedir",
      "title": "3. Quando vale pedir antes de fechar",
      "paragraphs": [
        "Vale especialmente em carros de maior valor, veículos com histórico pouco claro, preços muito abaixo dos equivalentes e compras entre particulares. Em Curitiba e região, onde há muita oferta de seminovos, a cautelar ajuda a comparar exemplares com critério, não só pela aparência.",
        "Combine antes quem paga a vistoria e onde ela será feita. Uma empresa independente, sem vínculo com o vendedor, tende a gerar um laudo mais neutro para a sua decisão."
      ],
      "bullets": [
        "Confira se o laudo traz fotos, data, placa e identificação do veículo vistoriado.",
        "Pergunte quais bases foram consultadas para restrições, leilão e sinistro.",
        "Guarde o laudo junto aos documentos da compra para referência futura."
      ]
    },
    {
      "id": "depois-do-laudo",
      "title": "4. Como usar o laudo na negociação",
      "paragraphs": [
        "Apontamentos no laudo não significam automaticamente que o carro deve ser descartado. Um para-choque repintado pode ser apenas estético; já sinais estruturais, identificação divergente ou restrição ativa pedem cautela redobrada e, em geral, outro exemplar.",
        "Use os apontamentos para ajustar a conversa sobre preço e sobre o que será corrigido antes da entrega. Registre por escrito o que foi combinado, junto com as etapas de transferência e comunicação de venda."
      ]
    },
    {
      "id": "na-carplus",
      "title": "5. Comprando com verificação em Curitiba",
      "paragraphs": [
        "Na Carplus Autos, no Portão, você pode conhecer o estoque atual, fazer test-drive e tirar dúvidas sobre documentação e transferência no Paraná antes de decidir. A loja fica na Av. Pres. Arthur da Silva Bernardes, 1323, em Curitiba.",
        "Se quiser, combine pelo WhatsApp (41) 98874-0258 a visita e pergunte sobre a procedência e as verificações disponíveis para o veículo que você está avaliando. Informação clara antes da assinatura é o que transforma uma boa oferta em uma boa compra."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Vistoria cautelar e avaliação mecânica são a mesma coisa?",
      "a": "Não. A cautelar foca estrutura, identificação e histórico aparente. A avaliação mecânica examina motor, câmbio, suspensão e outros sistemas. As duas se complementam."
    },
    {
      "q": "Um laudo aprovado garante que o carro nunca bateu?",
      "a": "Não garante. Ele registra os sinais encontrados na inspeção e nas bases consultadas. Reparos bem executados podem não deixar vestígios detectáveis."
    },
    {
      "q": "Quem deve pagar a vistoria cautelar?",
      "a": "É uma combinação entre comprador e vendedor. O importante é definir antes, escolher empresa independente e receber o laudo completo com fotos."
    },
    {
      "q": "Laudo antigo ainda vale?",
      "a": "Vale como referência histórica, mas perde força se o carro rodou ou foi reparado depois. Para decidir a compra, prefira vistoria recente do exemplar atual."
    },
    {
      "q": "Onde fica a Carplus Autos em Curitiba?",
      "a": "Na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, Curitiba/PR. O WhatsApp da loja é (41) 98874-0258."
    }
  ],
  "sources": [
    {
      "name": "Detran-PR: serviços de veículo e transferência",
      "url": "https://www.detran.pr.gov.br/servicos/Veiculo"
    },
    {
      "name": "Senatran: serviços e informações do veículo",
      "url": "https://www.gov.br/transportes/pt-br/assuntos/transito"
    }
  ],
  "cta": {
    "label": "Conversar com a loja",
    "href": "/contato"
  },
  "relatedSlugs": [
    "checklist-comprar-carro-usado-curitiba",
    "documentos-transferencia-veiculo-parana",
    "troca-venda-direta-consignacao"
  ],
  "videos": [
    { "id": "Yj18TOV_Row", "title": "Vai comprar ou revender um carro? Veja por que fazer uma vistoria cautelar" },
    { "id": "33uIPlqWy_U", "title": "Vistoria veicular: o que é analisado nos laudos de documentação, pintura e estrutura?" },
    { "id": "w6E_uw1-LGU", "title": "A importância da Vistoria Cautelar da parte mecânica | Carplus" }
  ]
},
{
  "slug": "ipva-2027-parana-calendario-aliquota",
  "title": "IPVA 2027 no Paraná: calendário por placa, alíquota e desconto à vista",
  "description": "A Sefa divulgou o calendário do IPVA 2027 no Paraná: vencimentos de 12 a 18 de janeiro, alíquota de 1,9%, desconto de 6% à vista e parcelamento em até 5 cotas.",
  "category": "Documentação e custos",
  "datePublished": "2026-12-09",
  "dateModified": "2026-12-09",
  "readingMinutes": 5,
  "answer": "No Paraná, o IPVA 2027 vence entre 12 e 18 de janeiro de 2027, conforme o final da placa, com alíquota de 1,9% sobre o valor venal para automóveis. Quem paga à vista tem desconto de 6%; quem parcela paga em até 5 cotas de janeiro a maio, sem o desconto. As guias são emitidas a partir de janeiro pelo Portal do IPVA, sem envio pelos Correios.",
  "image": "/images/editorial/ipva-2027-parana-calendario.svg",
  "imageAlt": "Foto real da Carplus Autos no Portão, em Curitiba, com veículos seminovos em exposição",
  "imageCaption": "Foto real da Carplus Autos, no Portão, em Curitiba. Não indica disponibilidade de um veículo específico; consulte o estoque atual.",
  "imageSize": {
    "width": 1200,
    "height": 675
  },
  "stickers": [
    "IPVA 2027 PR",
    "1,9% + 6% à vista",
    "12 a 18 de janeiro"
  ],
  "sections": [
    {
      "id": "calendario",
      "title": "1. Calendário do IPVA 2027 por final de placa",
      "paragraphs": [
        "A Secretaria de Estado da Fazenda (Sefa) fixou os vencimentos da parcela única ou da primeira cota entre 12 e 18 de janeiro de 2027. Final de placa 1 e 2 vence em 12 de janeiro; 3 e 4 em 13 de janeiro; 5 e 6 em 14 de janeiro; 7 e 8 em 15 de janeiro; e 9 e 0 em 18 de janeiro.",
        "No parcelamento, as demais cotas seguem o mesmo final de placa entre fevereiro e maio. Por exemplo, placas finais 1 e 2 pagam em 12/01, 12/02, 12/03, 12/04 e 12/05, enquanto placas finais 9 e 0 pagam em 18/01, 18/02, 18/03, 16/04 e 18/05. Confira sempre o calendário oficial antes de pagar, pois é ele que vale para o seu veículo."
      ]
    },
    {
      "id": "aliquota",
      "title": "2. Alíquota de 1,9% e desconto de 6% à vista",
      "paragraphs": [
        "O Paraná mantém a alíquota de 1,9% sobre o valor venal para automóveis, caminhonetes, camionetas, utilitários e motocicletas acima de 170 cilindradas, entre outros veículos. Motocicletas de até 170 cilindradas continuam isentas, e ônibus, caminhões, veículos de aluguel ou movidos a GNV são tributados em 1%, conforme as regras da Sefa.",
        "Quem optar pela cota única em janeiro tem desconto de 6% sobre o total. No parcelamento em até cinco cotas, de janeiro a maio, esse desconto não se aplica. Para quem está comparando carros seminovos em Curitiba, vale estimar o IPVA pelo valor venal da versão avaliada: é um custo anual previsível que entra na conta junto com seguro, combustível e manutenção."
      ]
    },
    {
      "id": "como-pagar",
      "title": "3. Como emitir a guia sem cair em golpe",
      "paragraphs": [
        "As guias do IPVA no Paraná não são enviadas pelos Correios. A emissão é feita a partir de janeiro pelo Portal do IPVA, com pagamento inclusive via Pix, pelo aplicativo Serviços Rápidos da Receita Estadual ou informando o Renavam nos canais dos bancos credenciados indicados pela Sefa.",
        "A recomendação oficial é acessar diretamente os canais do governo, conferindo se o endereço termina em pr.gov.br, e verificar o destinatário do pagamento: deve constar Governo do Paraná, Secretaria de Estado da Fazenda. Evite links recebidos por e-mail ou mensagem e sites impulsionados que imitam o portal oficial."
      ]
    },
    {
      "id": "comprando-usado",
      "title": "4. Comprando um usado: confira o IPVA antes de fechar",
      "paragraphs": [
        "Na compra de um seminovo, pergunte como está o IPVA do exercício e dos anos anteriores e confira a situação do veículo nos canais oficiais antes de assinar. Débitos em aberto podem travar o licenciamento e a transferência, e o combinado sobre quem paga o imposto do ano deve ficar registrado por escrito.",
        "Se a compra acontece perto da virada do ano, inclua o IPVA de janeiro no seu planejamento: quem compra em dezembro já precisa reservar o valor da cota única com desconto ou das parcelas. Na Carplus Autos, no Portão, você pode tirar dúvidas sobre documentação e transferência no Paraná ao avaliar um veículo do estoque atual."
      ],
      "bullets": [
        "Anote o final da placa e a data de vencimento correspondente.",
        "Decida entre cota única com 6% de desconto e parcelamento em até 5 cotas.",
        "Emita a guia só em canal oficial pr.gov.br e confira o destinatário do Pix.",
        "Na compra de usado, registre por escrito quem assume o IPVA do exercício."
      ]
    },
    {
      "id": "planejamento",
      "title": "5. Um custo anual para entrar no orçamento do carro",
      "paragraphs": [
        "O IPVA é só uma parte do custo de ter um carro em Curitiba. Some a ele licenciamento, seguro, combustível, manutenção preventiva e eventuais reparos para comparar dois modelos com justiça. Um carro um pouco mais caro na compra, mas com valor venal e manutenção menores, pode custar menos ao longo dos anos.",
        "A Carplus Autos fica na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba. Pelo WhatsApp (41) 98874-0258 você confirma o estoque atual e combina uma visita para comparar as opções pessoalmente, já com o orçamento anual em mente."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Quando vence o IPVA 2027 no Paraná?",
      "a": "Entre 12 e 18 de janeiro de 2027, conforme o final da placa: 1 e 2 no dia 12; 3 e 4 no dia 13; 5 e 6 no dia 14; 7 e 8 no dia 15; 9 e 0 no dia 18."
    },
    {
      "q": "Qual é a alíquota do IPVA 2027 para automóveis no Paraná?",
      "a": "1,9% sobre o valor venal, segundo a Secretaria de Estado da Fazenda. Veículos de aluguel, ônibus, caminhões e movidos a GNV pagam 1%, e motos de até 170 cilindradas são isentas."
    },
    {
      "q": "O desconto à vista continua em 2027?",
      "a": "Sim. Quem paga a cota única em janeiro tem desconto de 6%. No parcelamento em até cinco cotas, de janeiro a maio, o desconto não se aplica."
    },
    {
      "q": "A guia do IPVA chega pelos Correios?",
      "a": "Não. A guia é emitida pelo Portal do IPVA, pelo aplicativo Serviços Rápidos da Receita Estadual ou pelos canais dos bancos credenciados, a partir de janeiro."
    },
    {
      "q": "Vou comprar um usado agora: quem paga o IPVA de janeiro?",
      "a": "É um combinado entre comprador e vendedor, que deve ficar registrado por escrito. Confira débitos em aberto nos canais oficiais e inclua o imposto no seu planejamento de compra."
    }
  ],
  "sources": [
    {
      "name": "Secretaria da Fazenda do Paraná: calendário de vencimentos do IPVA 2027",
      "url": "https://www.fazenda.pr.gov.br/Noticia/Estado-divulga-calendario-de-vencimentos-do-IPVA-2027-confira-datas"
    },
    {
      "name": "Detran-PR: serviços de veículo e transferência",
      "url": "https://www.detran.pr.gov.br/servicos/Veiculo"
    }
  ],
  "cta": {
    "label": "Ver o estoque atual",
    "href": "/estoque"
  },
  "relatedSlugs": [
    "documentos-transferencia-veiculo-parana",
    "financiamento-entrada-cet-custo-total",
    "checklist-comprar-carro-usado-curitiba"
  ]
},
{
  "slug": "suv-ou-hatch-familia-curitiba",
  "title": "SUV ou hatch para a família: como escolher em Curitiba",
  "description": "SUV ou hatch? Compare espaço, porta-malas, consumo, custo de manutenção e uso urbano para escolher o carro certo para a sua família em Curitiba.",
  "category": "Compra consciente",
  "datePublished": "2026-12-09",
  "dateModified": "2026-12-09",
  "readingMinutes": 5,
  "answer": "Para famílias que viajam com frequência, levam cadeirinha e bagagem e encaram estradas da região, o SUV costuma entregar mais espaço e posição de dirigir elevada. Para quem roda sobretudo em Curitiba, estaciona em vagas apertadas e quer custo menor de compra e manutenção, um hatch espaçoso pode resolver melhor. A decisão certa compara o uso real da sua família, não só o tamanho do carro.",
  "image": "/images/editorial/suv-ou-hatch-familia-curitiba.svg",
  "imageAlt": "Foto real da Carplus Autos no Portão, em Curitiba, loja de compra e venda de veículos",
  "imageCaption": "Foto real da Carplus Autos, no Portão, em Curitiba. Não indica disponibilidade de um veículo específico; consulte o estoque atual.",
  "imageSize": {
    "width": 1200,
    "height": 675
  },
  "stickers": [
    "Espaço da família",
    "Porta-malas",
    "Custo total"
  ],
  "sections": [
    {
      "id": "uso-real",
      "title": "1. Comece pelo uso real da família",
      "paragraphs": [
        "Anote uma semana típica: quantas pessoas vão no carro, se há cadeirinha ou bebê conforto, quantas vezes o porta-malas enche de verdade e quantos quilômetros são urbanos em Curitiba contra rodoviários na região metropolitana. É esse retrato que decide entre SUV e hatch, não a foto do anúncio.",
        "Famílias que fazem compras grandes, viajam para o litoral ou para o interior e levam carrinho de bebê tendem a sentir falta de porta-malas num hatch compacto. Já quem usa o carro para trabalho e escola, com vagas apertadas no Centro e em outros bairros, pode achar um SUV grande mais difícil de estacionar e manobrar no dia a dia."
      ]
    },
    {
      "id": "espaco",
      "title": "2. Espaço interno e porta-malas: meça, não imagine",
      "paragraphs": [
        "Leve a cadeirinha e, se possível, o carrinho de bebê na visita. Instale a cadeirinha no banco traseiro e sente na frente para conferir o espaço para as pernas de quem dirige. No porta-malas, teste a abertura e a altura de carregamento: um SUV alto pode cansar quem coloca peso com frequência, enquanto um hatch com boca larga pode surpreender.",
        "Observe também o acesso ao banco traseiro, a largura para três ocupantes e os pontos de fixação Isofix quando a família usa cadeirinha. Espaço útil é o que cabe com todo mundo sentado, não o número isolado da ficha técnica."
      ]
    },
    {
      "id": "custos",
      "title": "3. Consumo, pneus e manutenção no custo total",
      "paragraphs": [
        "SUVs tendem a ser mais pesados e a usar pneus maiores, o que pode elevar consumo e custo de troca de pneus em relação a um hatch equivalente. Mas a comparação correta é entre versões exatas: consulte a tabela do Programa Brasileiro de Etiquetagem Veicular do Inmetro para o mesmo combustível e o mesmo trajeto, e pergunte o preço e a medida dos pneus de cada opção.",
        "Some ainda seguro, IPVA pelo valor venal e manutenção prevista. Em muitos casos, um hatch mais novo e bem cuidado entrega mais segurança e menos dor de cabeça que um SUV mais antigo pelo mesmo orçamento. O estado do exemplar continua valendo mais que a categoria."
      ]
    },
    {
      "id": "dirigibilidade",
      "title": "4. Posição de dirigir, visibilidade e segurança",
      "paragraphs": [
        "A posição elevada do SUV ajuda a enxergar o trânsito e pode dar sensação de segurança, mas o centro de gravidade mais alto pede mais cuidado em curvas e manobras rápidas. O hatch costuma ser mais ágil em ruas estreitas e mais fácil de estacionar em vagas de shopping e de condomínio em Curitiba.",
        "Nos dois casos, confira os itens de segurança da versão exata: airbags, freios ABS, controle de estabilidade e fixações para cadeirinha variam conforme ano e versão. Não presuma que todo SUV é mais seguro que todo hatch: compare o equipamento real dos carros que você está avaliando."
      ],
      "bullets": [
        "Teste a cadeirinha instalada e o espaço de quem vai na frente.",
        "Confira a medida e o preço dos pneus antes de decidir.",
        "Compare consumo na tabela do Inmetro, versão contra versão.",
        "Faça test-drive com a família e com o porta-malas carregado como no uso real."
      ]
    },
    {
      "id": "decisao",
      "title": "5. Decida na visita, com a família junto",
      "paragraphs": [
        "O melhor test-drive para essa dúvida é com quem vai usar o carro: sente todo mundo, instale a cadeirinha, simule a compra do mercado e rode por um trajeto parecido com o da sua rotina, incluindo estacionamento. No Portão e nos bairros vizinhos dá para reproduzir bem o uso urbano de Curitiba.",
        "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, você compara as opções do estoque atual lado a lado. Confirme a disponibilidade pelo WhatsApp (41) 98874-0258 e combine a visita com a família."
      ]
    }
  ],
  "faqs": [
    {
      "q": "SUV é sempre melhor para família com criança?",
      "a": "Não necessariamente. O SUV ajuda em espaço e porta-malas, mas um hatch espaçoso pode atender bem com custo menor. Teste a cadeirinha instalada e o porta-malas com os itens reais da família."
    },
    {
      "q": "SUV gasta mais combustível que hatch?",
      "a": "Em geral, SUVs são mais pesados e podem consumir mais, mas a comparação correta é entre versões exatas na tabela do Inmetro, no mesmo combustível e trajeto."
    },
    {
      "q": "O que pesa mais no custo: SUV ou hatch?",
      "a": "Além do preço de compra, some pneus, seguro, IPVA pelo valor venal, consumo e manutenção. Pneus maiores e valor venal mais alto costumam encarecer o SUV equivalente."
    },
    {
      "q": "Hatch serve para viajar com a família?",
      "a": "Serve, se o porta-malas comportar a bagagem de vocês e o banco traseiro acomodar todo mundo com conforto. Simule a viagem na visita, com cadeirinha e malas."
    },
    {
      "q": "Posso comparar SUV e hatch na Carplus Autos?",
      "a": "Sim, conforme o estoque atual. A loja fica na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba. Confirme pelo WhatsApp (41) 98874-0258."
    }
  ],
  "sources": [
    {
      "name": "Inmetro: Programa Brasileiro de Etiquetagem Veicular",
      "url": "https://www.gov.br/inmetro/pt-br/assuntos/avaliacao-da-conformidade/programa-brasileiro-de-etiquetagem"
    },
    {
      "name": "Fipe: como interpretar o preço médio de veículos",
      "url": "https://www.fipe.org.br/pt-br/indices/veiculos"
    }
  ],
  "cta": {
    "label": "Ver o estoque atual",
    "href": "/estoque"
  },
  "relatedSlugs": [
    "carro-automatico-ou-manual-curitiba",
    "consumo-carro-usado-cidade-estrada",
    "checklist-comprar-carro-usado-curitiba"
  ]
},
{
  "slug": "primeiro-carro-trabalhar-aplicativo-curitiba",
  "title": "Primeiro carro para trabalhar com aplicativo em Curitiba: como escolher",
  "description": "Vai comprar o primeiro carro para rodar com aplicativo em Curitiba? Veja como calcular custo por quilômetro, consumo, manutenção, seguro e reserva antes de fechar.",
  "category": "Compra consciente",
  "datePublished": "2026-12-11",
  "dateModified": "2026-12-11",
  "readingMinutes": 6,
  "answer": "Para trabalhar com aplicativo em Curitiba, o melhor primeiro carro não é o mais barato do anúncio: é o que combina consumo baixo na cidade, manutenção simples e previsível, peças fáceis de encontrar e parcela que cabe mesmo nos meses fracos. Antes de fechar, calcule o custo por quilômetro somando combustível, pneus, revisões, seguro, IPVA e uma reserva para imprevistos, e confira se o veículo atende às exigências atuais da plataforma em que você vai rodar.",
  "image": "/images/editorial/primeiro-carro-trabalhar-aplicativo-curitiba.svg",
  "imageAlt": "Foto real da Carplus Autos no Portão, em Curitiba, com veículos seminovos em exposição",
  "imageCaption": "Foto real da Carplus Autos, no Portão, em Curitiba. Não indica disponibilidade de um veículo específico; consulte o estoque atual.",
  "imageSize": {
    "width": 1200,
    "height": 675
  },
  "stickers": [
    "Custo por km",
    "Consumo na cidade",
    "Reserva p/ imprevistos"
  ],
  "sections": [
    {
      "id": "exigencias",
      "title": "1. Confira as exigências da plataforma antes de escolher o carro",
      "paragraphs": [
        "Cada aplicativo define suas próprias regras de ano, categoria, portas, ar-condicionado e documentação do motorista e do veículo, e essas regras mudam com o tempo. Antes de apaixonar por um modelo, abra a página oficial da plataforma em que você pretende rodar em Curitiba e anote o que ela exige hoje para a categoria que você quer atender.",
        "Também verifique a sua habilitação: para exercer atividade remunerada ao volante, a CNH precisa ter a observação de exercício de atividade remunerada, o chamado EAR, obtida pelos canais oficiais do Detran. Resolver isso antes da compra evita comprar o carro e ficar semanas sem poder trabalhar com ele."
      ]
    },
    {
      "id": "custo-km",
      "title": "2. Calcule o custo por quilômetro, não só a parcela",
      "paragraphs": [
        "Quem roda com aplicativo transforma o carro em ferramenta de trabalho, então a conta certa é o custo por quilômetro. Some o combustível do mês, a troca de óleo e filtros, o desgaste dos pneus, o seguro, o IPVA dividido por doze e uma reserva mensal para freios, suspensão e imprevistos. Divida pelo total de quilômetros que você pretende rodar e compare esse número entre os modelos avaliados.",
        "Um carro um pouco mais caro na compra, mas econômico e com manutenção barata, costuma deixar mais dinheiro no bolso no fim do mês do que o mais barato do anúncio com consumo alto. Faça a simulação com a quilometragem realista da sua rotina em Curitiba e na região metropolitana, incluindo os quilômetros rodados sem passageiro."
      ]
    },
    {
      "id": "consumo",
      "title": "3. Consumo na cidade é o que manda no resultado",
      "paragraphs": [
        "A maior parte das corridas acontece em trânsito urbano, com semáforos, paradas e ar-condicionado ligado. Por isso, compare os candidatos pela coluna de consumo urbano da tabela do Programa Brasileiro de Etiquetagem Veicular do Inmetro, sempre na mesma versão, motorização, câmbio e combustível do carro que você está avaliando.",
        "Lembre que o número da tabela é uma referência de ensaio padronizado: o consumo real varia com o trânsito no Centro, no Portão e nos outros bairros, com a carga e com o estado de manutenção do exemplar. Pneus calibrados, velas e filtros em dia e direção suave ajudam a aproximar o seu resultado do número de referência."
      ]
    },
    {
      "id": "manutencao",
      "title": "4. Manutenção simples e peça fácil valem dinheiro",
      "paragraphs": [
        "Carro parado na oficina é dia sem faturar. Prefira modelos com rede de peças ampla, mecânica conhecida e revisões com preço previsível. Pergunte o preço e a medida dos pneus, o custo da revisão completa e a disponibilidade de itens de desgaste como pastilhas, amortecedores e embreagem antes de decidir.",
        "Na visita, confira o histórico de manutenção do exemplar, o estado dos pneus e dos freios e faça uma vistoria cautelar para conhecer a procedência e a estrutura do veículo. Um seminovo bem cuidado, com revisões em dia, tende a render mais que um carro mais novo, porém negligenciado."
      ],
      "bullets": [
        "Anote as exigências atuais da plataforma e confira o EAR na sua CNH.",
        "Simule o custo por quilômetro com a sua quilometragem mensal realista.",
        "Compare o consumo urbano na tabela do Inmetro, versão contra versão.",
        "Pergunte preço de pneus e revisão antes de fechar negócio.",
        "Guarde uma reserva mensal para manutenção e meses de menor demanda."
      ]
    },
    {
      "id": "financiamento",
      "title": "5. Parcela que cabe nos meses fracos",
      "paragraphs": [
        "Se a compra for financiada, compare o Custo Efetivo Total das propostas, e não apenas o valor da parcela: entrada, prazo, juros, seguros e taxas mudam o total pago. E dimensione a parcela pensando nos meses de menor demanda, não no melhor mês do ano, porque a parcela vence todo mês, com ou sem corrida.",
        "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, você compara as opções do estoque atual e tira dúvidas sobre financiamento, troca e documentação. Confirme a disponibilidade pelo WhatsApp (41) 98874-0258 e combine a visita já com a sua planilha de custo por quilômetro em mãos."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Qual é o melhor primeiro carro para trabalhar com aplicativo?",
      "a": "O que combina consumo urbano baixo, manutenção simples e previsível, peças fáceis e parcela compatível com os meses fracos. Compare os candidatos pelo custo por quilômetro, não só pelo preço do anúncio."
    },
    {
      "q": "Preciso de algo especial na CNH para rodar com aplicativo?",
      "a": "Para atividade remunerada ao volante, a CNH precisa da observação EAR (exercício de atividade remunerada), obtida pelos canais oficiais do Detran. Confira também as exigências atuais de cada plataforma."
    },
    {
      "q": "Como calculo o custo por quilômetro do carro?",
      "a": "Some combustível, revisões, pneus, seguro, IPVA mensalizado e uma reserva para imprevistos, e divida pelo total de quilômetros rodados no mês, incluindo os quilômetros sem passageiro."
    },
    {
      "q": "Carro automático ou manual para aplicativo?",
      "a": "O automático dá conforto no trânsito de Curitiba, mas pode consumir mais e ter manutenção específica; o manual costuma ser mais simples e econômico. Compare consumo e custo de manutenção das versões exatas."
    },
    {
      "q": "Onde vejo opções de seminovos para aplicativo em Curitiba?",
      "a": "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, conforme o estoque atual. Confirme pelo WhatsApp (41) 98874-0258."
    }
  ],
  "sources": [
    {
      "name": "Inmetro: Programa Brasileiro de Etiquetagem Veicular",
      "url": "https://www.gov.br/inmetro/pt-br/assuntos/avaliacao-da-conformidade/programa-brasileiro-de-etiquetagem"
    },
    {
      "name": "Banco Central: cuidados ao contratar uma operação de crédito",
      "url": "https://www.bcb.gov.br/meubc/faqs/p/cuidados-na-hora-de-contratar-uma-operacao-de-credito"
    },
    {
      "name": "Detran-PR: serviços ao cidadão e veículos",
      "url": "https://www.detran.pr.gov.br/servicos/Veiculo"
    }
  ],
  "cta": {
    "label": "Ver o estoque atual",
    "href": "/estoque"
  },
  "relatedSlugs": [
    "consumo-carro-usado-cidade-estrada",
    "financiamento-entrada-cet-custo-total",
    "carro-automatico-ou-manual-curitiba"
  ],
  "videos": [
    {
      "id": "a0C8kpc_eKs",
      "title": "Buchas da suspensão: quando verificar e por que elas são importantes | Carplus"
    }
  ]
},
{
  "slug": "seminovo-ou-zero-km-custo-total-curitiba",
  "title": "Seminovo ou zero km: compare o custo total antes de decidir",
  "description": "Seminovo ou carro zero km? Compare depreciação, IPVA, seguro, revisões, garantia e financiamento para decidir pelo custo total em Curitiba.",
  "category": "Compra consciente",
  "datePublished": "2026-12-11",
  "dateModified": "2026-12-11",
  "readingMinutes": 6,
  "answer": "O seminovo costuma vencer no custo total quando está bem cuidado: ele já passou pela fase mais forte da desvalorização, tem IPVA e seguro calculados sobre um valor menor e pode entregar uma categoria superior pelo mesmo orçamento. O zero km faz mais sentido para quem valoriza garantia de fábrica longa, histórico conhecido desde o primeiro dia e pretende ficar muitos anos com o carro. A decisão certa compara o custo de vários anos, não só o preço da etiqueta.",
  "image": "/images/editorial/seminovo-ou-zero-km-custo-total-curitiba.svg",
  "imageAlt": "Foto real da Carplus Autos no Portão, em Curitiba, loja de compra, venda e troca de veículos",
  "imageCaption": "Foto real da Carplus Autos, no Portão, em Curitiba. Não indica disponibilidade de um veículo específico; consulte o estoque atual.",
  "imageSize": {
    "width": 1200,
    "height": 675
  },
  "stickers": [
    "Depreciação",
    "IPVA e seguro",
    "Custo de vários anos"
  ],
  "sections": [
    {
      "id": "depreciacao",
      "title": "1. A desvalorização dos primeiros anos pesa a favor do seminovo",
      "paragraphs": [
        "Todo carro perde valor com o tempo e com o uso, e essa perda tende a ser mais intensa nos primeiros anos de vida. Quem compra um seminovo de poucos anos deixa essa primeira queda para o dono anterior e, pelo mesmo orçamento, muitas vezes leva uma versão mais completa ou uma categoria acima da que conseguiria no zero km.",
        "Para comparar com justiça, use a tabela Fipe como referência de preço médio do modelo e ano avaliados, lembrando que ela não é o preço de um exemplar específico: estado de conservação, quilometragem, histórico e região fazem o valor real variar para cima ou para baixo."
      ]
    },
    {
      "id": "custos-anuais",
      "title": "2. IPVA, seguro e revisões acompanham o valor do carro",
      "paragraphs": [
        "No Paraná, o IPVA de automóveis é calculado sobre o valor venal do veículo, então um seminovo de valor menor tende a pagar menos imposto todo ano que o zero km equivalente. O seguro segue lógica parecida: o prêmio considera o valor do bem e o perfil do condutor, e vale cotar os dois cenários antes de decidir.",
        "Nas revisões, o zero km pode exigir manutenção na rede autorizada para manter a garantia de fábrica, enquanto o seminovo fora de garantia permite escolher a oficina. Em compensação, o seminovo pode pedir itens de desgaste mais cedo, como pneus, freios e amortecedores, que devem entrar na conta da compra."
      ]
    },
    {
      "id": "garantia",
      "title": "3. Garantia e histórico: o que o zero km entrega",
      "paragraphs": [
        "O zero km entrega histórico conhecido desde o primeiro quilômetro e a garantia de fábrica prevista para aquele modelo, com as condições do manual. Para quem roda muito, fica muitos anos com o carro ou simplesmente não quer surpresas, essa previsibilidade tem valor real e pode justificar o preço maior.",
        "No seminovo, a previsibilidade se constrói com verificação: histórico de revisões, vistoria cautelar, consulta de débitos e de recall e um test-drive cuidadoso. Comprando de uma loja, pergunte quais são as condições de garantia oferecidas para aquele veículo e registre tudo por escrito no contrato."
      ]
    },
    {
      "id": "financiamento",
      "title": "4. Financiamento: compare o total pago, não a parcela",
      "paragraphs": [
        "Taxas e prazos variam conforme o ano do veículo, a entrada e o perfil do comprador. Por isso, compare as propostas pelo Custo Efetivo Total e pelo total pago ao fim do contrato, somando entrada, parcelas, seguros e taxas, em vez de olhar só o valor mensal.",
        "Um seminovo mais barato pode ser quitado em prazo menor, com menos juros no total, enquanto o zero km financiado em prazo longo pode custar bem mais que o preço de etiqueta. Faça as duas simulações completas antes de assinar qualquer proposta."
      ],
      "bullets": [
        "Use a tabela Fipe como referência, ajustando pelo estado do exemplar.",
        "Cote IPVA e seguro dos dois cenários antes de decidir.",
        "No seminovo, some pneus, freios e revisões próximas ao preço de compra.",
        "Compare o financiamento pelo Custo Efetivo Total e pelo total pago.",
        "Registre por escrito as condições de garantia do veículo escolhido."
      ]
    },
    {
      "id": "decisao",
      "title": "5. Decida pelo seu prazo de uso",
      "paragraphs": [
        "Se você troca de carro a cada poucos anos, o seminovo bem escolhido tende a proteger melhor o seu bolso da desvalorização. Se pretende ficar uma década com o mesmo carro e valoriza a garantia de fábrica, o zero km pode compensar. Em Curitiba e na região, considere também o seu trajeto diário: consumo e manutenção pesam mais para quem roda muito.",
        "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, você avalia seminovos do estoque atual, pode dar o seu usado na troca e comparar o custo total com calma. Confirme a disponibilidade pelo WhatsApp (41) 98874-0258."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Seminovo desvaloriza menos que zero km?",
      "a": "Em geral, a desvalorização é mais intensa nos primeiros anos. Quem compra um seminovo de poucos anos deixa essa primeira queda para o dono anterior e tende a perder menos valor por ano."
    },
    {
      "q": "O IPVA do seminovo é menor?",
      "a": "Tende a ser, porque no Paraná o imposto é calculado sobre o valor venal do veículo. Um seminovo de valor menor paga menos IPVA que o zero km equivalente, mantidas as demais condições."
    },
    {
      "q": "Vale a pena pagar mais pelo zero km pela garantia?",
      "a": "Pode valer para quem roda muito, fica muitos anos com o carro e quer histórico conhecido e garantia de fábrica. Compare esse benefício com a economia total do seminovo bem verificado."
    },
    {
      "q": "Como comparo o financiamento dos dois?",
      "a": "Pelo Custo Efetivo Total e pelo total pago ao fim do contrato, somando entrada, parcelas, seguros e taxas. A parcela isolada esconde prazo e juros."
    },
    {
      "q": "Onde comparo seminovos em Curitiba?",
      "a": "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, conforme o estoque atual, com possibilidade de dar o seu usado na troca. WhatsApp (41) 98874-0258."
    }
  ],
  "sources": [
    {
      "name": "Fipe: como interpretar o preço médio de veículos",
      "url": "https://www.fipe.org.br/pt-br/indices/veiculos"
    },
    {
      "name": "Banco Central: cuidados ao contratar uma operação de crédito",
      "url": "https://www.bcb.gov.br/meubc/faqs/p/cuidados-na-hora-de-contratar-uma-operacao-de-credito"
    },
    {
      "name": "Governo federal: consulta sobre recall de veículos",
      "url": "https://www.gov.br/pt-br/servicos/realizar-consulta-sobre-recall-de-veiculos"
    }
  ],
  "cta": {
    "label": "Ver o estoque atual",
    "href": "/estoque"
  },
  "relatedSlugs": [
    "checklist-comprar-carro-usado-curitiba",
    "vistoria-cautelar-carro-usado-curitiba",
    "ipva-2027-parana-calendario-aliquota"
  ],
  "videos": [
    {
      "id": "Yj18TOV_Row",
      "title": "Vai comprar ou revender um carro? Veja por que fazer uma vistoria cautelar"
    }
  ]
},
{
  "slug": "manutencao-preventiva-seminovo-revisao-freios-suspensao-curitiba",
  "title": "Manutenção preventiva do seminovo: revisão, freios e suspensão em Curitiba",
  "description": "Comprou ou vai comprar um seminovo em Curitiba? Veja o plano de manutenção preventiva: revisão, óleo, freios, suspensão, pneus e sinais que pedem oficina sem esperar.",
  "category": "Compra consciente",
  "datePublished": "2026-12-13",
  "dateModified": "2026-12-13",
  "readingMinutes": 6,
  "answer": "A manutenção preventiva de um seminovo começa pelo manual do proprietário e pelo histórico do exemplar: confirme quando foram trocados óleo, filtros, fluido de freio e correias, e revise freios, suspensão, pneus e alinhamento logo após a compra. Quem troca os itens de desgaste no prazo evita que uma peça barata vire um reparo caro e mantém o carro seguro no trânsito de Curitiba.",
  "image": "/images/editorial/manutencao-preventiva-seminovo-revisao-freios-suspensao-curitiba.svg",
  "imageAlt": "Foto real da Carplus Autos no Portão, em Curitiba, com veículos seminovos em exposição",
  "imageCaption": "Foto real da Carplus Autos, no Portão, em Curitiba. Não indica disponibilidade de um veículo específico; consulte o estoque atual.",
  "imageSize": {
    "width": 1200,
    "height": 675
  },
  "stickers": [
    "Revisão em dia",
    "Freios e suspensão",
    "Sem surpresa na oficina"
  ],
  "sections": [
    {
      "id": "historico",
      "title": "1. Comece pelo histórico e pelo manual do proprietário",
      "paragraphs": [
        "Antes de montar qualquer plano, junte o que existe sobre aquele exemplar: notas de revisão, carimbos no manual, etiquetas de troca de óleo e o registro de itens já substituídos. O manual do proprietário indica os intervalos de cada item para aquele motor e aquela versão, e é ele que manda, não uma regra genérica da internet.",
        "Se o histórico estiver incompleto, trate os itens sem comprovação como vencidos e programe a troca. Óleo e filtro de óleo, filtro de ar, fluido de freio e líquido de arrefecimento são os primeiros da lista, porque protegem motor e frenagem e custam pouco perto do reparo que evitam."
      ]
    },
    {
      "id": "revisao",
      "title": "2. O que uma revisão preventiva deve conferir",
      "paragraphs": [
        "Uma boa revisão vai além da troca de óleo: ela inspeciona velas, correias, mangueiras, bateria, sistema de arrefecimento, vazamentos e o estado dos fluidos de câmbio e direção, quando aplicável à versão. Peça o relatório por escrito, com o que foi trocado, o que foi apenas inspecionado e o que deve ser observado no próximo retorno.",
        "Guarde todas as notas e registre a quilometragem de cada serviço. Esse histórico organizado vale dinheiro na revenda, porque o próximo comprador consegue ver que o carro foi cuidado, e ajuda a oficina a não trocar peça boa nem deixar passar item vencido."
      ]
    },
    {
      "id": "freios",
      "title": "3. Freios: pastilha, disco e fluido têm prazo",
      "paragraphs": [
        "Pastilhas e discos são itens de desgaste: a espessura deve ser medida na revisão, e não avaliada só pelo barulho. Ruído ao frear, pedal baixo ou esponjoso, vibração no volante ao reduzir e o carro puxando para um lado são sinais para procurar a oficina sem esperar a próxima revisão programada.",
        "O fluido de freio também envelhece, porque absorve umidade com o tempo, e deve ser substituído no intervalo indicado pelo fabricante. Freio em dia é item de segurança para você, para quem vai com você e para quem está no trânsito ao redor, no Centro, no Portão e em qualquer bairro de Curitiba."
      ]
    },
    {
      "id": "suspensao",
      "title": "4. Suspensão e pneus: conforto, estabilidade e desgaste",
      "paragraphs": [
        "Amortecedores, buchas, bandejas, pivôs e terminais trabalham juntos para manter o pneu em contato com o asfalto. Batidas secas em buracos, balanço excessivo depois de lombadas, desgaste irregular dos pneus e direção imprecisa indicam que algum componente pede inspeção. Rodar com a suspensão cansada aumenta a distância de frenagem e acelera o desgaste dos pneus.",
        "Confira a calibragem dos pneus com frequência, faça rodízio, alinhamento e balanceamento nos intervalos recomendados e respeite a medida indicada para a versão. Pneu careca ou vencido, mesmo com sulco aparente, perde aderência na chuva, situação comum em Curitiba, e deve ser substituído."
      ],
      "bullets": [
        "Confirme o histórico: o que não tem comprovação, trate como vencido.",
        "Siga os intervalos do manual do proprietário da sua versão.",
        "Meça pastilhas e discos; troque o fluido de freio no prazo.",
        "Inspecione amortecedores, buchas e terminais a cada revisão.",
        "Calibre os pneus e faça alinhamento, balanceamento e rodízio."
      ]
    },
    {
      "id": "compra",
      "title": "5. Na compra do seminovo, some a revisão ao orçamento",
      "paragraphs": [
        "Quem está escolhendo um seminovo deve incluir no orçamento uma primeira revisão completa e os itens de desgaste próximos do fim, como pneus e freios. Assim, o preço real do carro fica claro e não aparece como surpresa no primeiro mês. Na visita, pergunte o que já foi revisado, peça os comprovantes e faça uma vistoria cautelar para conhecer procedência e estrutura.",
        "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, você compara os seminovos do estoque atual e tira dúvidas sobre histórico, troca e financiamento. Confirme a disponibilidade pelo WhatsApp (41) 98874-0258 e já leve a sua lista de itens para conferir."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Qual é a primeira manutenção ao comprar um seminovo?",
      "a": "Uma revisão completa com troca dos itens sem comprovação de histórico: óleo e filtros, fluido de freio, líquido de arrefecimento e inspeção de freios, suspensão e pneus, seguindo o manual do proprietário."
    },
    {
      "q": "Como sei se as pastilhas de freio estão no fim?",
      "a": "Pela medição da espessura na revisão. Ruído ao frear, pedal baixo, vibração ou o carro puxando para um lado são sinais para inspecionar sem esperar."
    },
    {
      "q": "Suspensão cansada afeta a segurança?",
      "a": "Sim. Amortecedores e buchas desgastados aumentam a distância de frenagem, reduzem a estabilidade e aceleram o desgaste dos pneus. Batidas e balanço excessivo pedem inspeção."
    },
    {
      "q": "De quanto em quanto tempo devo revisar o carro?",
      "a": "Nos intervalos de tempo ou quilometragem indicados no manual do proprietário da sua versão, o que vencer primeiro. Uso intenso em trânsito urbano pode pedir intervalos menores."
    },
    {
      "q": "Onde vejo seminovos revisados em Curitiba?",
      "a": "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, conforme o estoque atual. Pergunte pelo histórico de cada veículo pelo WhatsApp (41) 98874-0258."
    }
  ],
  "sources": [
    {
      "name": "Inmetro: Programa Brasileiro de Etiquetagem Veicular",
      "url": "https://www.gov.br/inmetro/pt-br/assuntos/avaliacao-da-conformidade/programa-brasileiro-de-etiquetagem"
    },
    {
      "name": "Governo federal: consulta sobre recall de veículos",
      "url": "https://www.gov.br/pt-br/servicos/realizar-consulta-sobre-recall-de-veiculos"
    },
    {
      "name": "Detran-PR: serviços ao cidadão e veículos",
      "url": "https://www.detran.pr.gov.br/servicos/Veiculo"
    }
  ],
  "cta": {
    "label": "Ver o estoque atual",
    "href": "/estoque"
  },
  "relatedSlugs": [
    "checklist-comprar-carro-usado-curitiba",
    "vistoria-cautelar-carro-usado-curitiba",
    "primeiro-carro-trabalhar-aplicativo-curitiba"
  ],
  "videos": [
    {
      "id": "a0C8kpc_eKs",
      "title": "Buchas da suspensão: quando verificar e por que elas são importantes | Carplus"
    },
    {
      "id": "3DCLHYZjBnw",
      "title": "Diagnóstico honesto e transparência para o seu carro | Carplus Curitiba"
    }
  ]
},
{
  "slug": "carro-hibrido-ou-eletrico-usado-curitiba-o-que-avaliar",
  "title": "Carro híbrido ou elétrico usado em Curitiba: o que avaliar antes da compra",
  "description": "Híbrido ou elétrico usado em Curitiba? Avalie bateria, autonomia real, recarga em casa e no condomínio, manutenção, garantia e custo total antes de fechar.",
  "category": "Compra consciente",
  "datePublished": "2026-12-13",
  "dateModified": "2026-12-13",
  "readingMinutes": 6,
  "answer": "Entre um híbrido e um elétrico usado, a decisão em Curitiba depende da sua rotina de recarga e da distância diária: o híbrido dispensa tomada e economiza combustível no trânsito urbano, enquanto o elétrico entrega o menor custo por quilômetro para quem consegue recarregar em casa ou no trabalho. Nos dois casos, o item decisivo é o estado da bateria de tração, que deve ser verificado com diagnóstico e histórico antes da compra.",
  "image": "/images/editorial/carro-hibrido-ou-eletrico-usado-curitiba-o-que-avaliar.svg",
  "imageAlt": "Foto real da Carplus Autos no Portão, em Curitiba, loja de compra, venda e troca de veículos",
  "imageCaption": "Foto real da Carplus Autos, no Portão, em Curitiba. Não indica disponibilidade de um veículo específico; consulte o estoque atual.",
  "imageSize": {
    "width": 1200,
    "height": 675
  },
  "stickers": [
    "Bateria de tração",
    "Recarga na rotina",
    "Custo por km"
  ],
  "sections": [
    {
      "id": "diferenca",
      "title": "1. Híbrido, híbrido plug-in e elétrico: a diferença prática",
      "paragraphs": [
        "O híbrido convencional combina motor a combustão e motor elétrico, recarrega a própria bateria ao rodar e ao frear e não precisa de tomada. O híbrido plug-in tem bateria maior, pode ser recarregado na tomada e roda trechos só no modo elétrico, mantendo o motor a combustão para viagens. O elétrico puro depende totalmente da recarga externa.",
        "Para quem mora em apartamento sem ponto de recarga garantido em Curitiba, o híbrido convencional costuma ser o caminho mais simples. Para quem tem garagem com tomada ou recarga no trabalho e roda uma distância diária previsível, o elétrico pode reduzir bastante o gasto mensal com energia em comparação ao combustível."
      ]
    },
    {
      "id": "bateria",
      "title": "2. A bateria de tração é o coração da avaliação",
      "paragraphs": [
        "Em um híbrido ou elétrico usado, peça a verificação do estado de saúde da bateria de tração, o histórico de revisões e a informação sobre a garantia da bateria daquele modelo e ano, com as condições registradas por escrito. Quilometragem alta, por si só, não condena a bateria; o que importa é o diagnóstico e como o carro foi usado e mantido.",
        "Faça um test-drive longo o bastante para observar o comportamento do conjunto: no híbrido, a alternância suave entre os motores; no elétrico, a autonomia indicada caindo de forma compatível com o trajeto, sem alertas no painel. Qualquer luz de advertência do sistema híbrido ou elétrico deve ser investigada antes da compra, nunca depois."
      ]
    },
    {
      "id": "autonomia",
      "title": "3. Autonomia real e recarga na sua rotina",
      "paragraphs": [
        "A autonomia divulgada vem de ensaios padronizados, como os da tabela do Programa Brasileiro de Etiquetagem Veicular do Inmetro, e o uso real varia com trânsito, ar-condicionado, relevo, carga e temperatura. Compare a sua distância diária típica, com folga para desvios e imprevistos, com a autonomia realista do modelo avaliado.",
        "Se a escolha for um elétrico ou plug-in, confirme antes onde você vai recarregar: instalação no condomínio depende de autorização e de projeto elétrico adequado, e a recarga pública deve entrar no cálculo de tempo e custo. Quem resolve a recarga antes da compra evita o arrependimento mais comum de quem migra para o elétrico."
      ]
    },
    {
      "id": "custos",
      "title": "4. Manutenção, seguro e custo total",
      "paragraphs": [
        "Híbridos e elétricos têm menos itens de desgaste no motor, mas continuam pedindo pneus, freios, suspensão, alinhamento e revisões programadas, além de cuidados específicos com o sistema de alta tensão, que só deve ser mexido por profissionais habilitados. Cote o seguro do modelo exato e some IPVA, revisões e energia ou combustível para comparar o custo de vários anos.",
        "Na revenda, o histórico de revisões e o diagnóstico da bateria pesam a favor. Guarde os comprovantes desde o primeiro dia: eles são a prova de cuidado que o próximo comprador vai pedir, do mesmo jeito que você está pedindo agora."
      ],
      "bullets": [
        "Sem tomada garantida, o híbrido convencional é o caminho simples.",
        "Peça diagnóstico da bateria de tração e as condições de garantia por escrito.",
        "Compare a autonomia realista com a sua distância diária, com folga.",
        "Resolva a recarga em casa ou no condomínio antes de comprar o elétrico.",
        "Cote seguro e some energia, IPVA e revisões no custo total."
      ]
    },
    {
      "id": "decisao",
      "title": "5. Decida pela rotina, não pela moda",
      "paragraphs": [
        "Se a sua rotina é urbana, com trânsito pesado no Centro, no Portão e nos demais bairros, o híbrido entrega economia sem mudar nenhum hábito. Se você recarrega em casa e roda distâncias previsíveis, o elétrico tende a entregar o menor custo por quilômetro. Para viagens longas frequentes sem planejamento de recarga, o híbrido continua mais flexível.",
        "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, você avalia os veículos do estoque atual, pode dar o seu usado na troca e comparar híbridos, elétricos e modelos a combustão com calma. Confirme a disponibilidade pelo WhatsApp (41) 98874-0258."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Híbrido usado precisa de tomada?",
      "a": "O híbrido convencional, não: ele recarrega a própria bateria ao rodar e ao frear. Só o híbrido plug-in e o elétrico puro dependem de recarga externa."
    },
    {
      "q": "O que devo verificar na bateria de um híbrido ou elétrico usado?",
      "a": "O estado de saúde da bateria de tração por diagnóstico, o histórico de revisões e as condições de garantia da bateria daquele modelo, registrados por escrito antes da compra."
    },
    {
      "q": "A autonomia do elétrico é a mesma da divulgação?",
      "a": "Não necessariamente. A autonomia divulgada vem de ensaios padronizados; trânsito, ar-condicionado, relevo e carga mudam o resultado real. Compare com a sua distância diária, com folga."
    },
    {
      "q": "Posso instalar recarga no condomínio?",
      "a": "Depende de autorização do condomínio e de projeto elétrico adequado às normas. Confirme essa possibilidade antes de comprar um elétrico ou plug-in."
    },
    {
      "q": "Onde comparo híbridos e seminovos em Curitiba?",
      "a": "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, conforme o estoque atual, com possibilidade de dar o seu usado na troca. WhatsApp (41) 98874-0258."
    }
  ],
  "sources": [
    {
      "name": "Inmetro: Programa Brasileiro de Etiquetagem Veicular",
      "url": "https://www.gov.br/inmetro/pt-br/assuntos/avaliacao-da-conformidade/programa-brasileiro-de-etiquetagem"
    },
    {
      "name": "Fipe: como interpretar o preço médio de veículos",
      "url": "https://www.fipe.org.br/pt-br/indices/veiculos"
    },
    {
      "name": "Governo federal: consulta sobre recall de veículos",
      "url": "https://www.gov.br/pt-br/servicos/realizar-consulta-sobre-recall-de-veiculos"
    }
  ],
  "cta": {
    "label": "Ver o estoque atual",
    "href": "/estoque"
  },
  "relatedSlugs": [
    "consumo-carro-usado-cidade-estrada",
    "seminovo-ou-zero-km-custo-total-curitiba",
    "carro-automatico-ou-manual-curitiba"
  ],
  "videos": []
},
{
  "slug": "como-consultar-recall-antes-de-comprar-seminovo-curitiba",
  "title": "Como consultar recall antes de comprar um seminovo em Curitiba",
  "description": "Antes de comprar um seminovo em Curitiba, consulte se há recall pendente pelo chassi, entenda o que o recall corrige e o que pedir à loja e à concessionária.",
  "category": "Compra consciente",
  "datePublished": "2026-12-14",
  "dateModified": "2026-12-14",
  "readingMinutes": 6,
  "answer": "Para consultar recall antes de comprar um seminovo, tenha o número do chassi do veículo e faça a consulta gratuita no serviço oficial do governo federal e no canal da montadora. Se houver recall pendente, o reparo é feito sem custo pela rede autorizada da marca, mas você deve confirmar o agendamento e guardar o comprovante de conclusão antes de considerar o assunto encerrado.",
  "image": "/images/editorial/como-consultar-recall-antes-de-comprar-seminovo-curitiba.svg",
  "imageAlt": "Foto real da Carplus Autos no Portão, em Curitiba, com veículos seminovos em exposição",
  "imageCaption": "Foto real da Carplus Autos, no Portão, em Curitiba. Não indica disponibilidade de um veículo específico; consulte o estoque atual.",
  "imageSize": {
    "width": 1200,
    "height": 675
  },
  "stickers": [
    "Consulta pelo chassi",
    "Recall sem custo",
    "Comprovante guardado"
  ],
  "sections": [
    {
      "id": "o-que-e",
      "title": "1. O que é recall e por que ele importa na compra",
      "paragraphs": [
        "Recall é a convocação feita pela montadora quando um defeito de fabricação pode afetar a segurança ou a conformidade do veículo. A correção é realizada pela rede autorizada da marca sem custo para o proprietário, e vale para o veículo, não apenas para o primeiro dono: quem compra o seminovo herda tanto o direito ao reparo quanto a pendência, se ela ainda não foi resolvida.",
        "Por isso, a consulta de recall entra no mesmo roteiro da vistoria cautelar e da conferência de documentos. Um recall pendente não significa, por si só, que o carro é uma má compra, mas significa que existe um reparo de segurança a fazer, com agendamento, deslocamento e comprovante a guardar. Saber disso antes de fechar evita surpresa depois da transferência."
      ]
    },
    {
      "id": "consulta",
      "title": "2. Passo a passo da consulta pelo chassi",
      "paragraphs": [
        "Peça o número do chassi do exemplar que você está avaliando; ele consta no documento do veículo e em pontos de identificação do próprio carro. Com o chassi em mãos, faça a consulta no serviço oficial de consulta sobre recall de veículos do governo federal e, em seguida, confirme no canal oficial da montadora daquele modelo, porque é a marca que mantém o registro de conclusão do reparo.",
        "Se a consulta indicar recall pendente, anote qual é a campanha, o que será corrigido e qual concessionária pode atender em Curitiba e região. Se indicar que não há pendência, guarde a tela ou o comprovante da consulta com a data: esse registro faz parte do histórico do carro e ajuda você, inclusive, numa futura revenda."
      ],
      "bullets": [
        "Tenha o número do chassi do exemplar exato que você vai comprar.",
        "Consulte o serviço oficial do governo federal e o canal da montadora.",
        "Se houver pendência, anote a campanha e onde o reparo pode ser feito.",
        "Guarde o comprovante da consulta e, depois, o de conclusão do reparo."
      ]
    },
    {
      "id": "pendente",
      "title": "3. Achou recall pendente: o que fazer antes de fechar",
      "paragraphs": [
        "Combine com a loja como a pendência será resolvida: o ideal é que o reparo seja agendado e concluído, ou que fique registrado por escrito quem fará o agendamento e em qual prazo após a compra. Como o serviço é gratuito na rede autorizada, o ponto central não é custo, e sim tempo, disponibilidade de peça e o comprovante final.",
        "Não trate recall de item de segurança como detalhe adiável. Freios, airbags, cintos, direção e sistema de combustível são exemplos de conjuntos que já motivaram convocações no Brasil. Rodar com a correção pendente mantém o risco que a montadora identificou; resolver logo após a compra, ou antes dela, é a decisão correta."
      ]
    },
    {
      "id": "diferencas",
      "title": "4. Recall, revisão e vistoria cautelar são coisas diferentes",
      "paragraphs": [
        "A revisão programada cuida do desgaste natural e segue o manual do proprietário. A vistoria cautelar avalia procedência, estrutura e sinais de reparos anteriores. O recall corrige um defeito de fabricação reconhecido pela montadora. Um não substitui o outro: o seminovo ideal passa pelos três olhares, cada um com o seu comprovante.",
        "Na hora de comparar dois exemplares parecidos em Curitiba, o histórico organizado pesa: revisões registradas, vistoria aprovada e recall consultado e resolvido mostram cuidado de quem vende e reduzem a incerteza de quem compra. É esse conjunto que você deve pedir para ver, e não apenas a quilometragem no painel."
      ]
    },
    {
      "id": "compra",
      "title": "5. Leve a consulta de recall para a sua lista de compra",
      "paragraphs": [
        "Monte a sua lista antes da visita: chassi para consultar o recall, documentos para conferir a transferência no Paraná, histórico de revisões e uma vistoria cautelar para procedência e estrutura. Com esses quatro itens, a decisão deixa de ser impressão e vira verificação, seja no Portão, no Centro ou em qualquer bairro de Curitiba.",
        "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, você avalia os seminovos do estoque atual, pode dar o seu usado na troca e tira dúvidas sobre histórico e documentos de cada veículo. Confirme a disponibilidade pelo WhatsApp (41) 98874-0258 e já peça o chassi do exemplar que você quer consultar."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Como consulto se um seminovo tem recall pendente?",
      "a": "Com o número do chassi, faça a consulta gratuita no serviço oficial do governo federal e confirme no canal da montadora do modelo. Guarde o comprovante da consulta com a data."
    },
    {
      "q": "Recall de seminovo é pago pelo comprador?",
      "a": "Não. A correção de recall é feita sem custo pela rede autorizada da marca, e o direito acompanha o veículo, não apenas o primeiro dono."
    },
    {
      "q": "Recall pendente impede a compra do carro?",
      "a": "Não impede, mas deve ser resolvido: combine por escrito o agendamento e a conclusão do reparo, principalmente se envolver item de segurança, e guarde o comprovante."
    },
    {
      "q": "Onde consigo o número do chassi para consultar?",
      "a": "No documento do veículo e nos pontos de identificação do próprio carro. Peça à loja o chassi do exemplar exato que você está avaliando."
    },
    {
      "q": "Onde vejo seminovos com histórico em Curitiba?",
      "a": "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, conforme o estoque atual. Peça o chassi e o histórico pelo WhatsApp (41) 98874-0258."
    }
  ],
  "sources": [
    {
      "name": "Governo federal: consulta sobre recall de veículos",
      "url": "https://www.gov.br/pt-br/servicos/realizar-consulta-sobre-recall-de-veiculos"
    },
    {
      "name": "Detran-PR: serviços ao cidadão e veículos",
      "url": "https://www.detran.pr.gov.br/servicos/Veiculo"
    },
    {
      "name": "Inmetro: Programa Brasileiro de Etiquetagem Veicular",
      "url": "https://www.gov.br/inmetro/pt-br/assuntos/avaliacao-da-conformidade/programa-brasileiro-de-etiquetagem"
    }
  ],
  "cta": {
    "label": "Ver o estoque atual",
    "href": "/estoque"
  },
  "relatedSlugs": [
    "vistoria-cautelar-carro-usado-curitiba",
    "checklist-comprar-carro-usado-curitiba",
    "documentos-transferencia-veiculo-parana"
  ],
  "videos": []
},
{
  "slug": "pneus-do-seminovo-rodizio-alinhamento-balanceamento-curitiba",
  "title": "Pneus do seminovo: rodízio, alinhamento e balanceamento em Curitiba",
  "description": "Pneus do seminovo em Curitiba: como avaliar sulco e idade, quando fazer rodízio, alinhamento e balanceamento e o que conferir antes de comprar.",
  "category": "Compra consciente",
  "datePublished": "2026-12-14",
  "dateModified": "2026-12-14",
  "readingMinutes": 6,
  "answer": "Nos pneus de um seminovo, confira três coisas antes de comprar: a profundidade do sulco, a idade indicada no flanco e o desgaste uniforme entre os quatro pneus. Depois da compra, mantenha a calibragem correta, faça o rodízio nos intervalos recomendados e alinhe e balanceie sempre que trocar pneus, mexer na suspensão ou perceber vibração e desgaste irregular.",
  "image": "/images/editorial/pneus-do-seminovo-rodizio-alinhamento-balanceamento-curitiba.svg",
  "imageAlt": "Foto real da Carplus Autos no Portão, em Curitiba, loja de compra, venda e troca de veículos",
  "imageCaption": "Foto real da Carplus Autos, no Portão, em Curitiba. Não indica disponibilidade de um veículo específico; consulte o estoque atual.",
  "imageSize": {
    "width": 1200,
    "height": 675
  },
  "stickers": [
    "Sulco e idade",
    "Rodízio no prazo",
    "Alinhamento em dia"
  ],
  "sections": [
    {
      "id": "avaliar",
      "title": "1. Como avaliar os pneus do seminovo na visita",
      "paragraphs": [
        "Olhe os quatro pneus, não só os da frente. O sulco precisa estar acima do indicador de desgaste moldado na banda de rodagem; pneu no limite perde aderência, principalmente na chuva, situação frequente em Curitiba. Confira também o flanco: cortes, bolhas, ressecamento e a data de fabricação gravada no pneu contam a história que o sulco sozinho não mostra.",
        "Desgaste desigual é um recado. Um pneu gasto só por dentro ou só por fora sugere desalinhamento ou componente de suspensão cansado; desgaste em manchas sugere balanceamento ou amortecedor. Se os quatro pneus forem de medidas ou modelos muito diferentes, pergunte o motivo e some a eventual troca ao orçamento da compra."
      ]
    },
    {
      "id": "rodizio",
      "title": "2. Rodízio: por que trocar os pneus de posição",
      "paragraphs": [
        "Os pneus dianteiros e traseiros desgastam em ritmos diferentes, porque tração, direção e peso não se distribuem por igual. O rodízio troca os pneus de posição nos intervalos indicados pelo manual do proprietário e pelo fabricante do pneu, para que o conjunto desgaste por igual e dure mais, sem perder o comportamento equilibrado do carro.",
        "Aproveite o rodízio para inspecionar freios, suspensão e o estepe, que muita gente esquece até o dia em que precisa dele. Registre a quilometragem de cada rodízio no histórico do carro: esse cuidado aparece na revenda e ajuda a oficina a decidir a hora certa da troca do conjunto."
      ],
      "bullets": [
        "Confira sulco, flanco e idade dos quatro pneus, não só dos dianteiros.",
        "Desgaste desigual indica alinhamento, balanceamento ou suspensão.",
        "Faça o rodízio nos intervalos do manual e registre a quilometragem.",
        "Não esqueça o estepe: calibre e inspecione junto com o conjunto."
      ]
    },
    {
      "id": "alinhamento",
      "title": "3. Alinhamento e balanceamento: sinais de que está na hora",
      "paragraphs": [
        "Alinhamento é o ajuste dos ângulos das rodas; balanceamento é a distribuição de peso do conjunto roda e pneu. Carro puxando para um lado, volante torto em linha reta, vibração em determinada velocidade e desgaste irregular são sinais clássicos de que um dos dois, ou os dois, pedem atenção.",
        "Faça alinhamento e balanceamento ao trocar pneus, após impacto forte em buraco ou guia, ao substituir componentes de suspensão ou direção e sempre que o desgaste irregular aparecer. Rodar desalinhado encurta a vida do pneu e pode mascarar um problema maior, como buchas e terminais desgastados."
      ]
    },
    {
      "id": "calibragem",
      "title": "4. Calibragem correta: o cuidado mais barato e mais esquecido",
      "paragraphs": [
        "A pressão indicada para a sua versão está no manual e, em muitos modelos, numa etiqueta na porta ou na tampa do combustível. Pneu murcho aumenta o consumo, esquenta, desgasta as bordas e piora a frenagem; pneu cheio demais reduz a área de contato e desgasta o centro. Confira a calibragem com os pneus frios, incluindo o estepe.",
        "Em Curitiba, onde o mesmo dia pode ter chuva forte e trânsito pesado no Centro, no Portão e nos demais bairros, pneu calibrado e com sulco é item de segurança, não de estética. É também o cuidado que mais protege o investimento que você fez no seminovo."
      ]
    },
    {
      "id": "compra",
      "title": "5. Some os pneus ao orçamento real da compra",
      "paragraphs": [
        "Se o seminovo avaliado estiver com pneus no fim da vida, some a troca do conjunto, o alinhamento e o balanceamento ao preço antes de decidir. Assim você compara exemplares pelo custo real dos primeiros meses, e não só pelo valor anunciado, e evita a surpresa de uma troca completa logo após a transferência.",
        "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, você compara os seminovos do estoque atual, pode dar o seu usado na troca e avalia pneus, histórico e revisão de cada veículo com calma. Confirme a disponibilidade pelo WhatsApp (41) 98874-0258."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Como sei se o pneu do seminovo está no fim?",
      "a": "Pelo indicador de desgaste no sulco, por cortes, bolhas e ressecamento no flanco e pela idade gravada no pneu. Desgaste desigual também indica problema de alinhamento ou suspensão."
    },
    {
      "q": "De quanto em quanto tempo devo fazer rodízio de pneus?",
      "a": "Nos intervalos indicados no manual do proprietário e pelo fabricante do pneu. Aproveite para inspecionar freios, suspensão e estepe, e registre a quilometragem."
    },
    {
      "q": "Quando devo alinhar e balancear?",
      "a": "Ao trocar pneus, após impacto forte, ao mexer na suspensão ou direção e quando houver vibração, volante torto, carro puxando ou desgaste irregular."
    },
    {
      "q": "Qual é a calibragem certa dos pneus?",
      "a": "A indicada no manual do proprietário e na etiqueta do veículo para a sua versão, conferida com os pneus frios e incluindo o estepe."
    },
    {
      "q": "Onde comparo seminovos em Curitiba?",
      "a": "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, conforme o estoque atual, com possibilidade de dar o seu usado na troca. WhatsApp (41) 98874-0258."
    }
  ],
  "sources": [
    {
      "name": "Inmetro: Programa Brasileiro de Etiquetagem Veicular",
      "url": "https://www.gov.br/inmetro/pt-br/assuntos/avaliacao-da-conformidade/programa-brasileiro-de-etiquetagem"
    },
    {
      "name": "Governo federal: consulta sobre recall de veículos",
      "url": "https://www.gov.br/pt-br/servicos/realizar-consulta-sobre-recall-de-veiculos"
    },
    {
      "name": "Detran-PR: serviços ao cidadão e veículos",
      "url": "https://www.detran.pr.gov.br/servicos/Veiculo"
    }
  ],
  "cta": {
    "label": "Ver o estoque atual",
    "href": "/estoque"
  },
  "relatedSlugs": [
    "manutencao-preventiva-seminovo-revisao-freios-suspensao-curitiba",
    "checklist-comprar-carro-usado-curitiba",
    "vistoria-cautelar-carro-usado-curitiba"
  ],
  "videos": []
},
{
  "slug": "cambio-automatico-oleo-manutencao-seminovo-curitiba",
  "title": "Câmbio automático do seminovo: óleo, manutenção e sinais de alerta em Curitiba",
  "description": "Câmbio automático de seminovo em Curitiba: por que o óleo importa, o que conferir no histórico, sinais de desgaste e como testar antes de comprar.",
  "category": "Compra consciente",
  "datePublished": "2026-12-16",
  "dateModified": "2026-12-16",
  "readingMinutes": 6,
  "answer": "No câmbio automático de um seminovo, o óleo é item de manutenção, não detalhe: ele lubrifica, refrigera e comanda as trocas de marcha. Antes de comprar, peça o histórico de troca do fluido, faça um teste de rodagem com o carro frio e quente observando trancos, atrasos e patinagem, e some uma eventual troca de óleo e filtro ao orçamento se não houver registro.",
  "image": "/images/editorial/cambio-automatico-oleo-manutencao-seminovo-curitiba.svg",
  "imageAlt": "Foto real da Carplus Autos no Portão, em Curitiba, com veículos seminovos em exposição",
  "imageCaption": "Foto real da Carplus Autos, no Portão, em Curitiba. Não indica disponibilidade de um veículo específico; consulte o estoque atual.",
  "imageSize": {
    "width": 1200,
    "height": 675
  },
  "stickers": [
    "Óleo do câmbio",
    "Histórico registrado",
    "Teste frio e quente"
  ],
  "sections": [
    {
      "id": "oleo",
      "title": "1. Por que o óleo do câmbio automático importa tanto",
      "paragraphs": [
        "Diferente do óleo do motor, que muita gente lembra de trocar, o fluido do câmbio automático costuma ser esquecido — e é ele que lubrifica as peças internas, ajuda a refrigerar o conjunto e transmite a pressão que comanda as trocas de marcha. Com o uso e o calor, esse fluido degrada, escurece e perde as propriedades, e o câmbio passa a trocar de marcha com menos suavidade.",
        "O canal da Carplus mostra isso de forma bem visual num vídeo curto: óleo de câmbio muito escuro, com aspecto de café, é sinal de fluido vencido e de manutenção atrasada. Cor sozinha não é diagnóstico completo, mas é um alerta para investigar o histórico daquele exemplar antes de fechar a compra."
      ]
    },
    {
      "id": "historico",
      "title": "2. O que pedir no histórico do seminovo",
      "paragraphs": [
        "Pergunte se há registro de troca do óleo do câmbio, com data, quilometragem e o tipo de fluido utilizado, sempre conforme a especificação do fabricante daquele modelo. Cada câmbio — automático convencional, CVT ou automatizado — pede fluido e procedimento próprios; usar o produto errado pode criar o problema que a manutenção queria evitar.",
        "Se não houver registro, não descarte o carro automaticamente, mas trate a troca como item do orçamento dos primeiros meses e combine isso por escrito na negociação. O que não dá é comprar no escuro: câmbio é um dos conjuntos mais caros do carro, e prevenção documentada vale mais que promessa verbal."
      ],
      "bullets": [
        "Peça registro de troca de óleo do câmbio com data e quilometragem.",
        "Confirme se o fluido usado segue a especificação do fabricante.",
        "Sem registro, some a troca de óleo e filtro ao orçamento inicial.",
        "Nunca misture tipos de fluido: cada câmbio pede o seu."
      ]
    },
    {
      "id": "sinais",
      "title": "3. Sinais de alerta no teste de rodagem",
      "paragraphs": [
        "Teste o carro frio e depois de aquecido, porque alguns sintomas aparecem só numa das condições. Trancos nas trocas, demora para engatar ao sair do P ou do R, rotação subindo sem o carro ganhar velocidade na mesma proporção (patinagem), ruídos e vibrações são sinais para investigar com um especialista antes de decidir.",
        "Observe também as trocas em subida, em reduções para ultrapassagem e no anda e para do trânsito, situação comum no Centro, no Portão e nos demais bairros de Curitiba. Um câmbio saudável troca de forma quase imperceptível; se você precisa prestar atenção em cada troca, algo merece diagnóstico."
      ]
    },
    {
      "id": "manual",
      "title": "4. Manual do proprietário manda no intervalo",
      "paragraphs": [
        "Não existe um número único de quilometragem que sirva para todos os câmbios. O intervalo e o procedimento corretos estão no manual do proprietário daquela versão, e o uso severo — trânsito pesado diário, reboque, muita subida — pode antecipar a manutenção. Desconfie de regra genérica de internet aplicada ao seu modelo sem conferir o manual.",
        "Depois da compra, registre cada troca no histórico do carro. Esse cuidado protege o câmbio, ajuda o próximo diagnóstico e pesa a seu favor numa futura revenda, porque mostra que o conjunto mais sensível do seminovo foi tratado com critério."
      ]
    },
    {
      "id": "compra",
      "title": "5. Leve o câmbio para a sua lista de compra",
      "paragraphs": [
        "Monte a verificação completa: histórico de revisões e do óleo do câmbio, teste frio e quente, vistoria cautelar para procedência e estrutura, consulta de recall pelo chassi e documentos da transferência no Paraná. Com esse conjunto, a decisão deixa de ser impressão e vira verificação.",
        "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, você avalia os seminovos automáticos do estoque atual, pode dar o seu usado na troca e tira dúvidas sobre histórico e manutenção de cada veículo. Confirme a disponibilidade pelo WhatsApp (41) 98874-0258."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Óleo do câmbio automático precisa trocar?",
      "a": "Sim, conforme o manual do proprietário daquela versão. O fluido degrada com uso e calor, e a troca no prazo protege um dos conjuntos mais caros do carro."
    },
    {
      "q": "Óleo de câmbio escuro significa câmbio condenado?",
      "a": "Não necessariamente, mas é sinal de fluido vencido e manutenção atrasada. Investigue o histórico, teste o carro frio e quente e peça diagnóstico antes de decidir."
    },
    {
      "q": "Quais sinais de câmbio pedem atenção no test drive?",
      "a": "Trancos nas trocas, demora para engatar, patinagem, ruídos e vibrações, tanto com o carro frio quanto aquecido. Câmbio saudável troca de forma quase imperceptível."
    },
    {
      "q": "Posso usar qualquer óleo no câmbio automático?",
      "a": "Não. Cada tipo de câmbio pede fluido com especificação própria do fabricante. Usar o produto errado pode causar o problema que a manutenção queria evitar."
    },
    {
      "q": "Onde vejo seminovos automáticos em Curitiba?",
      "a": "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, conforme o estoque atual. WhatsApp (41) 98874-0258."
    }
  ],
  "sources": [
    {
      "name": "Inmetro: Programa Brasileiro de Etiquetagem Veicular",
      "url": "https://www.gov.br/inmetro/pt-br/assuntos/avaliacao-da-conformidade/programa-brasileiro-de-etiquetagem"
    },
    {
      "name": "Governo federal: consulta sobre recall de veículos",
      "url": "https://www.gov.br/pt-br/servicos/realizar-consulta-sobre-recall-de-veiculos"
    },
    {
      "name": "Detran-PR: serviços ao cidadão e veículos",
      "url": "https://www.detran.pr.gov.br/servicos/Veiculo"
    }
  ],
  "cta": {
    "label": "Ver o estoque atual",
    "href": "/estoque"
  },
  "relatedSlugs": [
    "carro-automatico-ou-manual-curitiba",
    "manutencao-preventiva-seminovo-revisao-freios-suspensao-curitiba",
    "checklist-comprar-carro-usado-curitiba"
  ],
  "videos": [
    {
      "id": "qgwmmtjUeqI",
      "title": "Parece cafezinho, mas é o ÓLEO DO CÂMBIO! #shorts"
    }
  ]
},
{
  "slug": "carro-7-lugares-familia-grande-curitiba-o-que-avaliar",
  "title": "Carro de 7 lugares para família grande em Curitiba: o que avaliar no seminovo",
  "description": "Carro de 7 lugares seminovo em Curitiba: espaço real da terceira fileira, porta-malas, consumo, segurança e custo total para a família grande.",
  "category": "Compra consciente",
  "datePublished": "2026-12-16",
  "dateModified": "2026-12-16",
  "readingMinutes": 6,
  "answer": "Para uma família grande em Curitiba, o carro de 7 lugares seminovo certo é o que acomoda a terceira fileira com segurança de verdade, mantém porta-malas útil com todos os bancos em uso e cabe no custo total da família. Teste com quem vai viajar, confira cintos e Isofix em todas as fileiras e compare consumo e manutenção antes de decidir só pelo número de lugares.",
  "image": "/images/editorial/carro-7-lugares-familia-grande-curitiba-o-que-avaliar.svg",
  "imageAlt": "Foto real da Carplus Autos no Portão, em Curitiba, loja de compra, venda e troca de veículos",
  "imageCaption": "Foto real da Carplus Autos, no Portão, em Curitiba. Não indica disponibilidade de um veículo específico; consulte o estoque atual.",
  "imageSize": {
    "width": 1200,
    "height": 675
  },
  "stickers": [
    "Terceira fileira real",
    "Porta-malas útil",
    "Custo total da família"
  ],
  "sections": [
    {
      "id": "espaco",
      "title": "1. Sete lugares no papel nem sempre são sete lugares de verdade",
      "paragraphs": [
        "Em muitos modelos, a terceira fileira serve bem para crianças e trajetos curtos, mas aperta adultos em viagem longa. Antes de comprar, sente na terceira fileira com o banco da frente na posição de quem dirige, confira espaço para pernas e cabeça e veja como é o acesso: banco que dobra com facilidade faz diferença no uso diário com criança no colo e mochila na mão.",
        "Leve a família no teste, se possível. O uso real em Curitiba — escola, mercado, visita aos avós no fim de semana e a viagem para o litoral paranaense — mostra em minutos o que a ficha técnica não conta."
      ]
    },
    {
      "id": "seguranca",
      "title": "2. Segurança em todas as fileiras",
      "paragraphs": [
        "Confira cinto de três pontos e apoio de cabeça em todos os lugares, inclusive na terceira fileira, e onde ficam os pontos Isofix para cadeirinhas. Nem todo modelo tem Isofix atrás; se a sua rotina tem duas cadeirinhas e um adulto na terceira fileira, esse detalhe muda a escolha.",
        "Observe também airbags de cortina que alcançam a última fileira e a facilidade de instalar a cadeirinha sem bloquear o acesso dos demais. Segurança de família grande é o conjunto funcionando junto, não um item isolado da lista de equipamentos."
      ],
      "bullets": [
        "Cinto de três pontos e apoio de cabeça em todos os lugares.",
        "Confira onde ficam os pontos Isofix de cada fileira.",
        "Airbags de cortina devem alcançar a terceira fileira.",
        "Teste o acesso à última fileira com cadeirinha instalada."
      ]
    },
    {
      "id": "portamalas",
      "title": "3. Porta-malas com os sete lugares em uso",
      "paragraphs": [
        "O número que importa é o porta-malas que sobra com a terceira fileira levantada, porque é assim que a família grande viaja. Carrinho de bebê, mala de fim de semana e compra do mês precisam caber sem empilhar bagagem sobre os passageiros, o que é desconfortável e inseguro.",
        "Se o espaço ficar curto, avalie com honestidade: um bagageiro de teto resolve viagens pontuais, mas não substitui porta-malas no dia a dia. Compare exemplares com a terceira fileira em uso, não rebatida, para decidir pelo uso real."
      ]
    },
    {
      "id": "custo",
      "title": "4. Consumo, manutenção e custo total",
      "paragraphs": [
        "Carro maior e mais pesado tende a consumir mais e a pedir pneus, freios e suspensão de custo mais alto. Compare o consumo urbano na tabela do Programa Brasileiro de Etiquetagem Veicular do Inmetro, sempre na mesma versão e motorização, e some IPVA, seguro e revisões ao orçamento anual da família.",
        "Um seminovo de 7 lugares bem cuidado costuma entregar muito espaço por um custo total menor que um zero km equivalente, porque já passou pela fase mais forte da desvalorização. Use a tabela Fipe como referência de preço médio do modelo e ano, lembrando que estado, histórico e quilometragem fazem o exemplar real variar."
      ]
    },
    {
      "id": "compra",
      "title": "5. Verifique o exemplar, não só o modelo",
      "paragraphs": [
        "Escolhido o modelo, verifique aquele carro: histórico de revisões, vistoria cautelar, consulta de recall pelo chassi, pneus e documentos da transferência no Paraná. Família grande não pode ficar sem carro por surpresa mecânica; histórico organizado é parte da compra.",
        "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, você compara os seminovos do estoque atual, pode dar o seu usado na troca e testa espaço e terceira fileira com calma. Confirme a disponibilidade pelo WhatsApp (41) 98874-0258 e já pergunte pelos modelos de 7 lugares do estoque."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Carro de 7 lugares serve para adultos na terceira fileira?",
      "a": "Depende do modelo. Em muitos, a terceira fileira é melhor para crianças e trajetos curtos. Sente nela com o banco da frente ajustado e teste com a família antes de comprar."
    },
    {
      "q": "O que conferir de segurança num seminovo de 7 lugares?",
      "a": "Cinto de três pontos e apoio de cabeça em todos os lugares, pontos Isofix por fileira, airbags de cortina até a última fileira e acesso fácil com cadeirinha instalada."
    },
    {
      "q": "Quanto porta-malas sobra com sete lugares em uso?",
      "a": "Varia muito por modelo e é o número que importa para a família grande. Compare exemplares com a terceira fileira levantada, pensando em carrinho, malas e compras."
    },
    {
      "q": "Carro de 7 lugares gasta muito mais?",
      "a": "Tende a consumir mais e ter pneus, freios e suspensão mais caros. Compare o consumo no Inmetro e some IPVA, seguro e revisões ao custo total anual."
    },
    {
      "q": "Onde vejo seminovos para família grande em Curitiba?",
      "a": "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, conforme o estoque atual. Pergunte pelos 7 lugares pelo WhatsApp (41) 98874-0258."
    }
  ],
  "sources": [
    {
      "name": "Inmetro: Programa Brasileiro de Etiquetagem Veicular",
      "url": "https://www.gov.br/inmetro/pt-br/assuntos/avaliacao-da-conformidade/programa-brasileiro-de-etiquetagem"
    },
    {
      "name": "Governo federal: consulta sobre recall de veículos",
      "url": "https://www.gov.br/pt-br/servicos/realizar-consulta-sobre-recall-de-veiculos"
    },
    {
      "name": "Detran-PR: serviços ao cidadão e veículos",
      "url": "https://www.detran.pr.gov.br/servicos/Veiculo"
    }
  ],
  "cta": {
    "label": "Ver o estoque atual",
    "href": "/estoque"
  },
  "relatedSlugs": [
    "suv-ou-hatch-familia-curitiba",
    "seminovo-ou-zero-km-custo-total-curitiba",
    "checklist-comprar-carro-usado-curitiba"
  ],
  "videos": []
},
{
  "slug": "ar-condicionado-do-seminovo-o-que-testar-curitiba",
  "title": "Ar-condicionado do seminovo: o que testar antes de comprar em Curitiba",
  "description": "Ar-condicionado de seminovo em Curitiba: como testar o ar gelado e o quente, cheiros e ruídos que denunciam problema e o que somar ao orçamento antes de comprar.",
  "category": "Compra consciente",
  "datePublished": "2026-12-18",
  "dateModified": "2026-12-18",
  "readingMinutes": 6,
  "answer": "Teste o ar-condicionado do seminovo com o carro parado e em movimento: ligue no frio máximo e confira se o ar gela em poucos minutos, alterne para o ar quente, varie as velocidades do ventilador e ouça ruídos ao ligar o compressor. Cheiro de mofo, ar que só gela andando e ruído ao acoplar são sinais para pedir diagnóstico e somar o reparo ao orçamento antes de fechar.",
  "image": "/images/editorial/ar-condicionado-do-seminovo-o-que-testar-curitiba.svg",
  "imageAlt": "Foto real da Carplus Autos no Portão, em Curitiba, com veículos seminovos em exposição",
  "imageCaption": "Foto real da Carplus Autos, no Portão, em Curitiba. Não indica disponibilidade de um veículo específico; consulte o estoque atual.",
  "imageSize": {
    "width": 1200,
    "height": 675
  },
  "stickers": [
    "Ar frio e quente",
    "Sem cheiro de mofo",
    "Compressor sem ruído"
  ],
  "sections": [
    {
      "id": "teste-frio",
      "title": "1. O teste do ar frio: minutos que revelam o sistema",
      "paragraphs": [
        "Com o motor ligado e o carro parado, coloque o ar-condicionado no frio máximo, com a recirculação ligada, e observe: em poucos minutos o ar que sai das bocas precisa estar claramente gelado, e não só fresco. Um sistema saudável mantém esse frio com o carro parado no anda e para; se o ar só gela quando o carro está andando em velocidade, algo no sistema merece investigação.",
        "Repita a observação depois de alguns minutos de teste de rodagem, em subidas e no trânsito do Centro, no Portão e nos demais bairros de Curitiba. Ar que gela no começo e perde força com o uso indica que o problema aparece justamente na condição real de uso, e não na vitrine."
      ]
    },
    {
      "id": "ar-quente",
      "title": "2. Ar quente também faz parte do teste",
      "paragraphs": [
        "Muita gente só testa o frio, mas em Curitiba o ar quente é usado boa parte do ano. Com o motor aquecido, alterne o comando para o quente máximo e confira se o ar esquenta de forma uniforme e sem cheiro estranho. Falha no ar quente pode indicar problema no sistema de arrefecimento do motor, que é bem mais sério que um simples desconforto.",
        "Aproveite e teste o desembaçador do para-brisa e do vidro traseiro. Visibilidade embaçada em manhã fria e chuvosa é questão de segurança, e esses itens entram na mesma rodada de verificação elétrica do exemplar."
      ]
    },
    {
      "id": "cheiros-ruidos",
      "title": "3. Cheiros e ruídos que denunciam problema",
      "paragraphs": [
        "Cheiro de mofo ao ligar o ar costuma indicar sujeira acumulada no sistema de ventilação e no filtro de cabine, item de manutenção relativamente simples, mas que precisa entrar na conta e no combinado da negociação. Já cheiro adocicado dentro do carro pede atenção redobrada, porque pode estar ligado ao sistema de arrefecimento.",
        "Ao ligar o ar, ouça o acoplamento do compressor: um estalo único é normal, mas ruídos repetidos, chiados ou vibração nova com o ar ligado são sinais para diagnóstico com especialista antes de decidir. Ventilador que só funciona em uma velocidade também entra na lista."
      ],
      "bullets": [
        "Ar gelado em poucos minutos, com o carro parado e em movimento.",
        "Ar quente uniforme e sem cheiro estranho.",
        "Sem cheiro de mofo persistente ao ligar a ventilação.",
        "Compressor acopla sem ruídos repetidos, chiados ou vibração nova.",
        "Ventilador funciona em todas as velocidades e desembaçadores operam."
      ]
    },
    {
      "id": "orcamento",
      "title": "4. Sem registro, some a revisão do ar ao orçamento",
      "paragraphs": [
        "Pergunte pelo histórico: troca do filtro de cabine, higienização do sistema e eventuais reparos no compressor ou no condensador, sempre com data e quilometragem quando houver registro. Cada modelo tem o seu tipo de gás e o seu procedimento, conforme o manual do proprietário; completar gás sem investigar a causa não resolve vazamento e costuma virar gasto repetido.",
        "Se não houver histórico, não descarte o carro automaticamente, mas trate a revisão do sistema como item dos primeiros meses e combine isso por escrito. O que não dá é descobrir o problema no primeiro dia de calor ou na primeira viagem com a família."
      ]
    },
    {
      "id": "compra",
      "title": "5. Junte o ar à verificação completa do seminovo",
      "paragraphs": [
        "O ar-condicionado entra na mesma lista da compra consciente: histórico de revisões, teste de rodagem frio e quente, vistoria cautelar de procedência e estrutura, consulta de recall pelo chassi e documentos da transferência no Paraná. Conforto térmico parece detalhe até o dia em que falta — e é justamente por isso que ele se testa antes, e não depois da assinatura.",
        "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, você testa os seminovos do estoque atual com calma, pode dar o seu usado na troca e tira dúvidas sobre histórico e manutenção de cada veículo. Confirme a disponibilidade pelo WhatsApp (41) 98874-0258."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Como testar o ar-condicionado de um seminovo?",
      "a": "Ligue no frio máximo com o carro parado e confira se gela em poucos minutos; depois teste em movimento, alterne para o ar quente com o motor aquecido, varie as velocidades do ventilador e ouça o compressor ao acoplar."
    },
    {
      "q": "Ar que só gela com o carro andando é problema?",
      "a": "É um sinal de alerta. Um sistema saudável mantém o frio também com o carro parado. Peça diagnóstico antes de decidir e some o eventual reparo ao orçamento."
    },
    {
      "q": "Cheiro de mofo no ar-condicionado é grave?",
      "a": "Geralmente indica sujeira no sistema de ventilação e no filtro de cabine, manutenção relativamente simples, mas que deve entrar na negociação. Cheiro adocicado pede investigação do arrefecimento."
    },
    {
      "q": "Completar o gás do ar resolve o problema?",
      "a": "Não, se houver vazamento ou outro defeito. O gás correto e o procedimento são os do manual daquele modelo, e a causa precisa ser investigada para o gasto não se repetir."
    },
    {
      "q": "Onde testo seminovos com calma em Curitiba?",
      "a": "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, conforme o estoque atual. WhatsApp (41) 98874-0258."
    }
  ],
  "sources": [
    {
      "name": "Inmetro: Programa Brasileiro de Etiquetagem Veicular",
      "url": "https://www.gov.br/inmetro/pt-br/assuntos/avaliacao-da-conformidade/programa-brasileiro-de-etiquetagem"
    },
    {
      "name": "Governo federal: consulta sobre recall de veículos",
      "url": "https://www.gov.br/pt-br/servicos/realizar-consulta-sobre-recall-de-veiculos"
    },
    {
      "name": "Detran-PR: serviços ao cidadão e veículos",
      "url": "https://www.detran.pr.gov.br/servicos/Veiculo"
    }
  ],
  "cta": {
    "label": "Ver o estoque atual",
    "href": "/estoque"
  },
  "relatedSlugs": [
    "manutencao-preventiva-seminovo-revisao-freios-suspensao-curitiba",
    "checklist-comprar-carro-usado-curitiba",
    "cambio-automatico-oleo-manutencao-seminovo-curitiba"
  ],
  "videos": []
},
{
  "slug": "carro-para-idosos-mobilidade-curitiba-o-que-avaliar",
  "title": "Carro para idosos e mobilidade em Curitiba: o que avaliar no seminovo",
  "description": "Seminovo para idosos e pessoas com mobilidade reduzida em Curitiba: altura de acesso, portas, câmbio automático, direção leve, sensores e custo total.",
  "category": "Compra consciente",
  "datePublished": "2026-12-18",
  "dateModified": "2026-12-18",
  "readingMinutes": 6,
  "answer": "O melhor seminovo para uma pessoa idosa ou com mobilidade reduzida é o que se entra e sai sem esforço: assoalho e banco em altura confortável, portas que abrem bem, câmbio automático, direção leve e boa visibilidade. Teste entrar, sair, ajustar banco e cinto e colocar compras no porta-malas com a própria pessoa que vai usar o carro, antes de olhar preço e ano.",
  "image": "/images/editorial/carro-para-idosos-mobilidade-curitiba-o-que-avaliar.svg",
  "imageAlt": "Foto real da Carplus Autos no Portão, em Curitiba, loja de compra, venda e troca de veículos",
  "imageCaption": "Foto real da Carplus Autos, no Portão, em Curitiba. Não indica disponibilidade de um veículo específico; consulte o estoque atual.",
  "imageSize": {
    "width": 1200,
    "height": 675
  },
  "stickers": [
    "Entrar e sair fácil",
    "Câmbio automático",
    "Direção leve"
  ],
  "sections": [
    {
      "id": "acesso",
      "title": "1. Entrar e sair do carro é o primeiro teste",
      "paragraphs": [
        "Para quem tem mobilidade reduzida, o esforço de entrar e sair se repete várias vezes por dia e pesa mais que qualquer item de acabamento. Carros muito baixos exigem agachar e levantar com esforço; picapes e SUVs muito altos exigem degrau e impulso. O ponto certo costuma estar no meio: banco em altura próxima à de uma cadeira, assoalho plano e soleira que não obriga a levantar demais a perna.",
        "Teste com a pessoa que vai usar o carro: sentar, girar as pernas para dentro, sair e repetir do lado do passageiro. Portas traseiras que abrem em ângulo amplo facilitam acompanhar um familiar idoso e instalar apoio com segurança."
      ]
    },
    {
      "id": "comandos",
      "title": "2. Comandos que cansam menos: câmbio, direção e freio",
      "paragraphs": [
        "O câmbio automático elimina o esforço repetido da embreagem no anda e para do trânsito de Curitiba e reduz o cansaço em trajetos curtos e frequentes, como farmácia, mercado e consultas. Direção com assistência elétrica costuma ser mais leve em manobras de estacionamento, situação em que o esforço no volante mais aparece.",
        "Confira também a altura e o peso do pedal de freio, a posição dos comandos de vidro e trava e se o painel é legível sem esforço. Botões grandes e comandos no lugar esperado valem mais, nesse perfil, que uma tela cheia de menus."
      ],
      "bullets": [
        "Banco em altura de cadeira e soleira baixa para entrar e sair.",
        "Portas com abertura ampla, inclusive as traseiras.",
        "Câmbio automático para o anda e para sem embreagem.",
        "Direção leve em manobra e painel fácil de ler.",
        "Teste entrar, sair e ajustar banco e cinto com quem vai usar."
      ]
    },
    {
      "id": "visibilidade",
      "title": "3. Visibilidade e ajudas para manobrar",
      "paragraphs": [
        "Boa visibilidade é segurança: área envidraçada ampla, colunas que não escondem pedestres nos cruzamentos e espelhos grandes reduzem o esforço de girar o pescoço, movimento que pode ser limitado para muita gente. Câmera de ré e sensores de estacionamento ajudam de verdade nesse perfil e merecem ser testados no exemplar, não só lidos na ficha.",
        "À noite, confira a iluminação dos comandos e do painel e o estado dos faróis. Em Curitiba, com chuva e neblina frequentes no inverno, farol fraco e palheta vencida viram esforço e risco ao mesmo tempo."
      ]
    },
    {
      "id": "adaptacao",
      "title": "4. Quando a necessidade pede adaptação ou isenção",
      "paragraphs": [
        "Se a pessoa precisa de adaptação veicular — como comandos manuais ou outras soluções para dirigir com segurança —, o caminho correto é o laudo e a avaliação pelos canais oficiais: a habilitação especial e as adaptações seguem regras do órgão de trânsito, e eventuais isenções de impostos para pessoa com deficiência têm critérios e processo próprios nos órgãos fazendários. Nada disso se resolve na loja, e nenhuma promessa nesse sentido deve ser aceita sem confirmação oficial.",
        "O papel da compra, nesses casos, é escolher um modelo que aceite bem a adaptação prevista e tenha rede de manutenção conhecida. Confirme as regras atuais no Detran-PR e nos órgãos oficiais antes de decidir, porque critérios e documentos mudam."
      ]
    },
    {
      "id": "compra",
      "title": "5. Custo total e verificação do exemplar",
      "paragraphs": [
        "Some IPVA, seguro, revisões e pneus ao orçamento anual e compare o consumo urbano na tabela do Programa Brasileiro de Etiquetagem Veicular do Inmetro, sempre na mesma versão e motorização. Um seminovo bem cuidado entrega conforto e equipamentos de categoria superior por custo total menor que um zero km equivalente, porque já passou pela fase mais forte da desvalorização — use a tabela Fipe como referência do modelo e ano.",
        "Verifique aquele exemplar: histórico de revisões, vistoria cautelar, consulta de recall pelo chassi e documentos da transferência no Paraná. Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, você testa acesso, comandos e visibilidade com calma nos seminovos do estoque atual e pode dar o seu usado na troca. Confirme a disponibilidade pelo WhatsApp (41) 98874-0258."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Qual o melhor tipo de carro para uma pessoa idosa?",
      "a": "O que ela entra e sai sem esforço: banco em altura próxima à de uma cadeira, soleira baixa, portas amplas, câmbio automático, direção leve e boa visibilidade. O teste prático com a própria pessoa decide."
    },
    {
      "q": "Carro alto ou baixo: qual cansa menos?",
      "a": "Nenhum extremo. Muito baixo exige agachar e levantar; muito alto exige degrau e impulso. Modelos com assoalho e banco em altura intermediária costumam cansar menos no uso diário."
    },
    {
      "q": "Câmbio automático ajuda quem tem mobilidade reduzida?",
      "a": "Ajuda, porque elimina o esforço repetido da embreagem no anda e para e reduz o cansaço em trajetos curtos e frequentes. Some direção leve e comandos acessíveis ao teste."
    },
    {
      "q": "Carro para pessoa com deficiência tem isenção de imposto?",
      "a": "Pode haver isenções com critérios e processo próprios nos órgãos oficiais, além de regras de habilitação especial no órgão de trânsito. Confirme as condições atuais no Detran-PR e nos órgãos fazendários antes de decidir; a loja não concede isenção."
    },
    {
      "q": "Onde testo seminovos para idosos em Curitiba?",
      "a": "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, conforme o estoque atual. Teste acesso e comandos pelo WhatsApp (41) 98874-0258."
    }
  ],
  "sources": [
    {
      "name": "Detran-PR: serviços ao cidadão e veículos",
      "url": "https://www.detran.pr.gov.br/servicos/Veiculo"
    },
    {
      "name": "Inmetro: Programa Brasileiro de Etiquetagem Veicular",
      "url": "https://www.gov.br/inmetro/pt-br/assuntos/avaliacao-da-conformidade/programa-brasileiro-de-etiquetagem"
    },
    {
      "name": "Governo federal: consulta sobre recall de veículos",
      "url": "https://www.gov.br/pt-br/servicos/realizar-consulta-sobre-recall-de-veiculos"
    }
  ],
  "cta": {
    "label": "Ver o estoque atual",
    "href": "/estoque"
  },
  "relatedSlugs": [
    "carro-automatico-ou-manual-curitiba",
    "carro-7-lugares-familia-grande-curitiba-o-que-avaliar",
    "checklist-comprar-carro-usado-curitiba"
  ],
  "videos": []
},
{
  "slug": "garantia-de-seminovo-o-que-a-lei-cobre-curitiba",
  "title": "Garantia de seminovo: o que a lei cobre na compra em loja em Curitiba",
  "description": "Garantia de seminovo comprado em loja em Curitiba: o que o Código de Defesa do Consumidor cobre, prazos para reclamar de defeitos, garantia contratual por escrito e como documentar o problema.",
  "category": "Compra consciente",
  "datePublished": "2026-12-20",
  "dateModified": "2026-12-20",
  "readingMinutes": 6,
  "answer": "Quem compra seminovo em loja é consumidor protegido pelo Código de Defesa do Consumidor: defeito aparente ou oculto em bem durável pode ser reclamado em até 90 dias da entrega — ou do aparecimento do defeito, quando ele é oculto. Garantia extra da loja é contratual e só vale como está no termo escrito. Documente tudo: nota, termo de garantia, fotos e ordens de serviço.",
  "image": "/images/editorial/garantia-de-seminovo-o-que-a-lei-cobre-curitiba.svg",
  "imageAlt": "Foto real da Carplus Autos no Portão, em Curitiba, com veículos seminovos em exposição",
  "imageCaption": "Foto real da Carplus Autos, no Portão, em Curitiba. Não indica disponibilidade de um veículo específico; consulte o estoque atual.",
  "imageSize": {
    "width": 1200,
    "height": 675
  },
  "stickers": [
    "CDC: 90 dias p/ duráveis",
    "Defeito oculto conta do aparecimento",
    "Garantia extra só por escrito"
  ],
  "sections": [
    {
      "id": "garantia-legal",
      "title": "1. A garantia que a lei já dá na compra em loja",
      "paragraphs": [
        "Comprar seminovo de uma loja é uma relação de consumo: a loja é a fornecedora e o comprador é o consumidor, com a proteção do Código de Defesa do Consumidor (Lei nº 8.078/1990). Isso vale mesmo quando o carro já teve outros donos — o que muda é o estado daquele exemplar, não o direito de reclamar de defeito.",
        "A lei trata de vício do produto: defeito que torna o carro impróprio ao uso ou diminui o seu valor. Freio que falha, câmbio com defeito interno e problema elétrico recorrente entram nessa conversa; desgaste natural compatível com ano, quilometragem e preço, não. Por isso a vistoria e o teste antes da compra continuam indispensáveis."
      ]
    },
    {
      "id": "prazos",
      "title": "2. Prazos: 90 dias e a regra do defeito oculto",
      "paragraphs": [
        "Para bens duráveis, como um automóvel, o prazo para reclamar de defeito aparente ou de fácil constatação é de 90 dias, contados da entrega do carro. Quando o defeito é oculto — aquele que só aparece com o uso, como um problema interno de câmbio —, o prazo começa a contar do momento em que o defeito aparece.",
        "Passado o prazo sem reclamação, o direito de reclamar daquele defeito decai. Na prática: notou algo estranho, comunique a loja por escrito o quanto antes, com data, e guarde a resposta. Reclamação registrada dentro do prazo é o que protege o consumidor depois."
      ],
      "bullets": [
        "Defeito aparente em bem durável: reclamação em até 90 dias da entrega.",
        "Defeito oculto: os 90 dias contam do aparecimento do defeito.",
        "Comunique por escrito, com data, e guarde a resposta da loja.",
        "Guarde nota fiscal, contrato, termo de garantia e ordens de serviço."
      ]
    },
    {
      "id": "garantia-contratual",
      "title": "3. Garantia da loja: só vale o que está no termo",
      "paragraphs": [
        "Além da garantia legal, a loja pode oferecer uma garantia contratual — por exemplo, cobertura de motor e câmbio por um período. Pelo Código de Defesa do Consumidor, essa garantia é complementar à legal, deve ser conferida por termo escrito e precisa deixar claro o que cobre, o prazo e as condições. Promessa só de boca não é termo de garantia.",
        "Antes de fechar, peça o termo, leia o que está incluído e o que está fora, e confirme como acionar a garantia: onde o carro é avaliado, quem aprova o reparo e quais documentos levar. Nunca assuma que um item está coberto sem estar escrito — e desconfie de quem promete cobertura total sem documento."
      ]
    },
    {
      "id": "como-reclamar",
      "title": "4. Defeito apareceu: o passo a passo para resolver",
      "paragraphs": [
        "Pare de rodar com o carro se o defeito afetar a segurança, registre o problema com fotos, vídeo e descrição datada e comunique a loja por escrito. A loja tem o prazo legal para sanar o vício; se não resolver, o consumidor pode exigir, conforme o caso previsto em lei, a substituição do produto, a devolução do valor ou o abatimento proporcional do preço.",
        "Sem acordo, os caminhos oficiais são o Procon do Paraná e o Juizado Especial Cível. Leve nota, contrato, termo de garantia, registros da comunicação e laudos ou ordens de serviço de avaliações técnicas. Documento organizado decide a maioria dessas disputas."
      ]
    },
    {
      "id": "compra",
      "title": "5. Garantia não substitui a verificação antes de comprar",
      "paragraphs": [
        "A melhor garantia é precisar menos dela: histórico de revisões, vistoria cautelar de procedência e estrutura, consulta de recall pelo chassi, teste de rodagem e documentos da transferência no Paraná reduzem o risco antes da assinatura. Pergunte também, por escrito, o que a loja verificou naquele exemplar.",
        "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, você avalia os seminovos do estoque atual com calma, pode dar o seu usado na troca e tira dúvidas sobre documentação e termos antes de fechar. Confirme a disponibilidade pelo WhatsApp (41) 98874-0258."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Seminovo comprado em loja tem garantia por lei?",
      "a": "Sim. A compra em loja é relação de consumo protegida pelo Código de Defesa do Consumidor. Para defeito em bem durável, o prazo de reclamação é de 90 dias da entrega — ou do aparecimento, no caso de defeito oculto."
    },
    {
      "q": "Qual o prazo para reclamar de defeito oculto no seminovo?",
      "a": "90 dias contados do momento em que o defeito aparece, porque antes disso ele não podia ser constatado. Comunique a loja por escrito assim que notar o problema e guarde o registro."
    },
    {
      "q": "Garantia de motor e câmbio vale sem papel?",
      "a": "Garantia contratual da loja deve ser conferida por termo escrito, dizendo o que cobre, o prazo e as condições. Promessa verbal não substitui o termo — peça o documento antes de fechar."
    },
    {
      "q": "A loja não resolveu o defeito. O que fazer?",
      "a": "Registre tudo e, sem acordo, procure o Procon do Paraná ou o Juizado Especial Cível com nota, contrato, termo de garantia, comunicações e laudos. A lei prevê, conforme o caso, substituição, devolução do valor ou abatimento do preço."
    },
    {
      "q": "Onde compro seminovo com documentação clara em Curitiba?",
      "a": "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, conforme o estoque atual. WhatsApp (41) 98874-0258."
    }
  ],
  "sources": [
    {
      "name": "Código de Defesa do Consumidor — Lei nº 8.078/1990 (Planalto)",
      "url": "https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm"
    },
    {
      "name": "Governo federal: consulta sobre recall de veículos",
      "url": "https://www.gov.br/pt-br/servicos/realizar-consulta-sobre-recall-de-veiculos"
    },
    {
      "name": "Detran-PR: serviços ao cidadão e veículos",
      "url": "https://www.detran.pr.gov.br/servicos/Veiculo"
    }
  ],
  "cta": {
    "label": "Ver o estoque atual",
    "href": "/estoque"
  },
  "relatedSlugs": [
    "vistoria-cautelar-carro-usado-curitiba",
    "documentos-transferencia-veiculo-parana",
    "checklist-comprar-carro-usado-curitiba"
  ],
  "videos": []
},
{
  "slug": "custo-de-manter-suv-seminovo-curitiba",
  "title": "Quanto custa manter um SUV seminovo em Curitiba: o cálculo completo",
  "description": "Custo de manter um SUV seminovo em Curitiba: combustível pelo Inmetro, pneus maiores, revisões e peças, seguro, IPVA e a reserva mensal que evita susto no orçamento.",
  "category": "Compra consciente",
  "datePublished": "2026-12-20",
  "dateModified": "2026-12-20",
  "readingMinutes": 6,
  "answer": "Manter um SUV seminovo custa mais que manter um hatch equivalente em quase todos os itens: consome mais combustível, usa pneus maiores e mais caros, tem peças e revisões de categoria superior e costuma pagar seguro e IPVA maiores. Some combustível, pneus, revisões, seguro, IPVA e uma reserva mensal antes de comprar — o preço de compra é só a primeira linha do cálculo.",
  "image": "/images/editorial/custo-de-manter-suv-seminovo-curitiba.svg",
  "imageAlt": "Foto real da Carplus Autos no Portão, em Curitiba, loja de compra, venda e troca de veículos",
  "imageCaption": "Foto real da Carplus Autos, no Portão, em Curitiba. Não indica disponibilidade de um veículo específico; consulte o estoque atual.",
  "imageSize": {
    "width": 1200,
    "height": 675
  },
  "stickers": [
    "Combustível pelo Inmetro",
    "Pneus maiores custam mais",
    "Reserva mensal obrigatória"
  ],
  "sections": [
    {
      "id": "combustivel",
      "title": "1. Combustível: o peso e a altura aparecem no consumo",
      "paragraphs": [
        "SUV é mais alto, mais pesado e menos aerodinâmico que um hatch ou sedã equivalente — e isso aparece no consumo, principalmente na cidade, no anda e para de Curitiba. Compare os candidatos pela coluna urbana da tabela do Programa Brasileiro de Etiquetagem Veicular do Inmetro, sempre na mesma versão, motorização, câmbio e combustível.",
        "Transforme o consumo em litros por mês com os seus trajetos reais entre bairros e região metropolitana. A diferença de 2 ou 3 km/l entre um SUV e um hatch, multiplicada pelos quilômetros do ano, costuma ser o maior item escondido da troca de categoria."
      ]
    },
    {
      "id": "pneus-revisoes",
      "title": "2. Pneus, freios e revisões de categoria superior",
      "paragraphs": [
        "SUVs usam pneus de aro maior e perfil mais alto, que custam mais por unidade e são trocados em conjunto com alinhamento e balanceamento. Freios trabalham com mais peso, e peças de suspensão e transmissão — ainda mais nas versões 4x4 ou automáticas — seguem o preço da categoria, não o do carro compacto.",
        "Peça o histórico de revisões daquele exemplar e confirme no manual os intervalos e itens previstos para a quilometragem atual. Um SUV com revisão grande vencendo pode custar, nos primeiros meses, o que parecia economia na compra."
      ],
      "bullets": [
        "Combustível: compare pela coluna urbana do Inmetro, na versão exata.",
        "Pneus: aro e medida do SUV custam mais; some o jogo ao cálculo anual.",
        "Revisões: confira no manual o que vence na quilometragem atual.",
        "Versões 4x4 e automáticas têm manutenção própria — some à parte."
      ]
    },
    {
      "id": "seguro-ipva",
      "title": "3. Seguro e IPVA acompanham o valor do carro",
      "paragraphs": [
        "Seguro é cotado sobre o valor do veículo, o perfil do condutor e a região de circulação: SUV seminovo de valor maior tende a pagar prêmio maior que o hatch que ele substitui. Faça a cotação daquele modelo e ano antes de fechar, com o seu CEP e perfil — estimativa de outro carro não serve.",
        "O IPVA é calculado sobre o valor venal do veículo, com a alíquota vigente no Paraná; consulte o valor do modelo na tabela de referência e o calendário na Secretaria da Fazenda do Paraná. Some ainda licenciamento e a taxa de transferência no ano da compra."
      ]
    },
    {
      "id": "reserva",
      "title": "4. A reserva mensal que separa custo de susto",
      "paragraphs": [
        "Divida os gastos anuais previsíveis por doze — IPVA, seguro, revisões programadas e uma fração do jogo de pneus — e acrescente uma reserva para itens de desgaste e imprevistos: bateria, freios, suspensão e ar-condicionado. SUV sem reserva vira susto a cada manutenção; com reserva, é só custo planejado.",
        "Compare esse custo mensal total com o do hatch ou sedã que você também avalia, usando a tabela Fipe como referência de valor dos dois. Muitas famílias descobrem nessa conta que o SUV um ou dois anos mais antigo, bem revisado, entrega o espaço que precisam com custo total menor que o SUV mais novo."
      ]
    },
    {
      "id": "compra",
      "title": "5. Quando o SUV seminovo vale a pena em Curitiba",
      "paragraphs": [
        "Vale quando o espaço, a altura de dirigir e a capacidade de carga fazem parte da rotina real — família grande, viagens frequentes, estrada de chão — e o custo mensal calculado cabe no orçamento com a reserva. Não vale quando a conta só fecha ignorando pneu, seguro e revisão.",
        "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, você compara SUVs e outras categorias do estoque atual lado a lado, pode dar o seu usado na troca e monta o cálculo com calma antes de decidir. Confirme a disponibilidade pelo WhatsApp (41) 98874-0258."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Manter um SUV seminovo é muito mais caro que um hatch?",
      "a": "É mais caro na soma dos itens: consumo maior na cidade, pneus de aro maior, peças e revisões da categoria e, em geral, seguro e IPVA maiores por causa do valor do carro. O cálculo item a item mostra quanto, no seu uso."
    },
    {
      "q": "Como estimar o gasto de combustível de um SUV usado?",
      "a": "Use a coluna urbana da tabela do Inmetro para a versão exata, multiplique pelos seus quilômetros mensais de cidade e estrada e converta em litros e reais. Consumo real varia com trânsito, carga e manutenção."
    },
    {
      "q": "Pneu de SUV custa mais?",
      "a": "Em geral, sim: aros maiores e medidas mais largas custam mais por unidade. Confira a medida daquele exemplar, o estado dos quatro pneus e some a troca ao custo do primeiro ano, se estiverem no fim da vida."
    },
    {
      "q": "Quanto reservar por mês para um SUV seminovo?",
      "a": "Some IPVA, seguro, revisões programadas e uma fração anual dos pneus, divida por doze e acrescente uma reserva para desgaste e imprevistos. O valor certo sai dos itens do seu carro e do seu uso, não de uma média genérica."
    },
    {
      "q": "Onde comparo SUV seminovo com outras categorias em Curitiba?",
      "a": "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, conforme o estoque atual. WhatsApp (41) 98874-0258."
    }
  ],
  "sources": [
    {
      "name": "Inmetro: Programa Brasileiro de Etiquetagem Veicular",
      "url": "https://www.gov.br/inmetro/pt-br/assuntos/avaliacao-da-conformidade/programa-brasileiro-de-etiquetagem"
    },
    {
      "name": "Tabela Fipe: consulta de preços médios de veículos",
      "url": "https://veiculos.fipe.org.br"
    },
    {
      "name": "Detran-PR: serviços ao cidadão e veículos",
      "url": "https://www.detran.pr.gov.br/servicos/Veiculo"
    }
  ],
  "cta": {
    "label": "Ver o estoque atual",
    "href": "/estoque"
  },
  "relatedSlugs": [
    "suv-ou-hatch-familia-curitiba",
    "consumo-carro-usado-cidade-estrada",
    "pneus-do-seminovo-rodizio-alinhamento-balanceamento-curitiba"
  ],
  "videos": []
},
{
  "slug": "seguro-de-carro-usado-como-cotar-curitiba",
  "title": "Seguro de carro usado: como cotar e o que a apólice cobre",
  "description": "Seguro de carro usado em Curitiba: como cotar antes de fechar a compra, o que a apólice costuma cobrir (colisão, roubo, terceiros), franquia, assistência 24h e os erros que encarecem o prêmio.",
  "category": "Compra consciente",
  "datePublished": "2026-12-21",
  "dateModified": "2026-12-21",
  "readingMinutes": 6,
  "answer": "Cote o seguro do seminovo antes de fechar a compra, com o modelo, ano e versão exatos e o seu perfil: o prêmio muda conforme o valor do carro na tabela de referência, o CEP de pernoite, a idade do condutor e o uso. Compare cobertura de colisão, roubo e furto, danos a terceiros, franquia e assistência 24h — apólice barata com franquia alta pode sair cara no primeiro sinistro.",
  "image": "/images/editorial/seguro-de-carro-usado-como-cotar-curitiba.svg",
  "imageAlt": "Foto real da Carplus Autos no Portão, em Curitiba, com veículos seminovos em exposição",
  "imageCaption": "Foto real da Carplus Autos, no Portão, em Curitiba. Não indica disponibilidade de um veículo específico; consulte o estoque atual.",
  "imageSize": {
    "width": 1200,
    "height": 675
  },
  "stickers": [
    "Cote antes de fechar a compra",
    "Franquia muda o custo real",
    "Terceiros é cobertura separada"
  ],
  "sections": [
    {
      "id": "cotar-antes",
      "title": "1. Cote antes de fechar: o seguro entra no custo do carro",
      "paragraphs": [
        "O seguro é um dos maiores custos anuais de um seminovo — e varia muito entre modelos do mesmo ano e valor parecido. Um carro com alto índice de roubo ou peças caras pode pagar prêmio bem maior que outro equivalente. Por isso a cotação vem antes da assinatura: com modelo, ano, versão e o seu CEP, o corretor ou a seguradora calcula o valor real para o seu perfil.",
        "Faça a cotação daquele exemplar ou de um idêntico em modelo e versão, nunca de um carro 'parecido'. Informe uso (particular, trabalho, aplicativo), onde o carro pernoita e quem são os condutores. Dado errado na cotação vira prêmio errado — e pode virar problema na hora do sinistro."
      ]
    },
    {
      "id": "coberturas",
      "title": "2. O que a apólice cobre: colisão, roubo e terceiros",
      "paragraphs": [
        "A cobertura compreensiva reúne, em geral, colisão, incêndio, roubo e furto do próprio carro. A cobertura de danos a terceiros (materiais e corporais) é um item à parte, com limite contratado: é ela que paga o conserto do outro veículo e despesas de vítimas em um acidente com culpa sua. Vidros, faróis e lanternas costumam ser coberturas adicionais.",
        "Leia os limites de cada cobertura e o que está excluído. Assistência 24h com guincho, chaveiro e carro reserva varia por plano e por quilometragem — confira o raio de atendimento a partir de Curitiba e da região metropolitana, que é onde o carro roda de verdade."
      ],
      "bullets": [
        "Compreensiva: colisão, incêndio, roubo e furto do próprio carro.",
        "Terceiros: cobertura separada, com limite — confira o valor contratado.",
        "Vidros e acessórios: em geral são coberturas adicionais.",
        "Assistência 24h: confira guincho, raio de atendimento e carro reserva."
      ]
    },
    {
      "id": "franquia",
      "title": "3. Franquia: o valor que sai do seu bolso no sinistro",
      "paragraphs": [
        "Franquia é a parte do conserto que o segurado paga quando aciona a cobertura de colisão. Apólices com franquia reduzida custam mais por mês; com franquia majorada, custam menos — mas o primeiro reparo pesa no bolso. Compare o prêmio anual somado à franquia, não só a parcela do seguro.",
        "Para quem roda pouco e tem reserva, franquia maior pode fazer sentido. Para quem depende do carro todo dia e não tem folga, franquia menor evita que um sinistro vire dívida. A escolha certa depende do seu uso e da sua reserva, não de uma regra geral."
      ]
    },
    {
      "id": "perfil-valor",
      "title": "4. O que muda o preço: perfil, CEP e valor do carro",
      "paragraphs": [
        "A seguradora precifica o risco: idade e tempo de habilitação do condutor, CEP de pernoite e de circulação, uso do veículo, histórico de sinistros e bônus acumulado sem sinistro. O valor segurado acompanha a tabela de referência do modelo — por isso seminovo mais valorizado paga prêmio maior.",
        "Bônus é patrimônio: cada ano sem sinistro reduz o prêmio na renovação. Ao trocar de carro, o bônus acompanha o segurado, não o veículo. Informe a troca à seguradora e faça a endosso da apólice no ato da compra para não rodar descoberto entre a saída da loja e a regularização."
      ]
    },
    {
      "id": "compra",
      "title": "5. Seguro decidido junto com a compra do seminovo",
      "paragraphs": [
        "O roteiro prático: escolha o carro, cote o seguro com os dados exatos dele e do seu perfil, some prêmio e franquia ao custo total do primeiro ano — junto com IPVA, transferência e revisões — e só então feche. Se o seguro daquele modelo estourar o orçamento, outro carro de valor parecido pode custar bem menos para manter.",
        "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, você avalia os seminovos do estoque atual com calma, pode dar o seu usado na troca e monta o custo completo antes de decidir. Confirme a disponibilidade pelo WhatsApp (41) 98874-0258."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Vale a pena fazer seguro de carro usado?",
      "a": "Para a maioria dos donos, sim: roubo, furto e colisão com terceiros geram prejuízos muito maiores que o prêmio anual. A decisão passa pelo valor do carro, onde ele roda e pernoita e pela sua reserva para imprevistos."
    },
    {
      "q": "Quando devo cotar o seguro do seminovo?",
      "a": "Antes de fechar a compra, com modelo, ano e versão exatos e o seu perfil de condutor e CEP. O prêmio varia muito entre modelos e muda o custo total do carro no primeiro ano."
    },
    {
      "q": "O que é franquia do seguro?",
      "a": "É o valor que o segurado paga do próprio bolso no conserto quando aciona a cobertura de colisão. Franquia menor encarece o prêmio; franquia maior barateia o prêmio e pesa mais no sinistro."
    },
    {
      "q": "Seguro cobre dano ao carro de outra pessoa?",
      "a": "Só se a apólice tiver a cobertura de danos a terceiros (responsabilidade civil facultativa), com limite contratado. Confira esse item e o valor dele antes de assinar."
    },
    {
      "q": "Onde compro seminovo em Curitiba para montar o custo completo?",
      "a": "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, conforme o estoque atual. WhatsApp (41) 98874-0258."
    }
  ],
  "sources": [
    {
      "name": "SUSEP: informações ao consumidor sobre seguros de automóveis",
      "url": "https://www.gov.br/susep/pt-br"
    },
    {
      "name": "Tabela Fipe: consulta de preços médios de veículos",
      "url": "https://veiculos.fipe.org.br"
    },
    {
      "name": "Detran-PR: serviços ao cidadão e veículos",
      "url": "https://www.detran.pr.gov.br/servicos/Veiculo"
    }
  ],
  "cta": {
    "label": "Ver o estoque atual",
    "href": "/estoque"
  },
  "relatedSlugs": [
    "custo-de-manter-suv-seminovo-curitiba",
    "financiamento-entrada-cet-custo-total",
    "checklist-comprar-carro-usado-curitiba"
  ],
  "videos": []
},
{
  "slug": "bateria-do-seminovo-sinais-teste-troca-curitiba",
  "title": "Bateria do seminovo: sinais de fim de vida, teste e troca",
  "description": "Bateria de seminovo em Curitiba: sinais de fim de vida (partida pesada, luzes fracas), como testar carga e alternador antes de comprar, vida útil típica e o que conferir na troca.",
  "category": "Manutenção",
  "datePublished": "2026-12-21",
  "dateModified": "2026-12-21",
  "readingMinutes": 6,
  "answer": "Bateria de carro dura, em geral, de 2 a 4 anos conforme uso e clima. Os sinais de fim de vida são partida pesada ou lenta, luzes e painel fracos na partida, necessidade frequente de carga auxiliar e idade avançada sem registro de troca. Antes de comprar um seminovo, peça o teste de carga da bateria e do alternador: é rápido, barato e evita ficar a pé na primeira semana.",
  "image": "/images/editorial/bateria-do-seminovo-sinais-teste-troca-curitiba.svg",
  "imageAlt": "Foto real da Carplus Autos no Portão, em Curitiba, loja de compra, venda e troca de veículos",
  "imageCaption": "Foto real da Carplus Autos, no Portão, em Curitiba. Não indica disponibilidade de um veículo específico; consulte o estoque atual.",
  "imageSize": {
    "width": 1200,
    "height": 675
  },
  "stickers": [
    "Partida pesada é o 1º sinal",
    "Teste de carga antes de comprar",
    "Vida útil típica: 2 a 4 anos"
  ],
  "sections": [
    {
      "id": "sinais",
      "title": "1. Sinais de que a bateria está no fim",
      "paragraphs": [
        "O sintoma clássico é a partida pesada: o motor de arranque gira devagar, com som arrastado, principalmente na primeira partida do dia ou após o carro ficar parado no fim de semana. Luzes internas e do painel enfraquecendo no momento da partida e relógio ou rádio resetando sozinhos apontam na mesma direção.",
        "Outros sinais: necessidade de 'chupeta' mais de uma vez, bornes com zinabre (aquela crosta esbranquiçada ou esverdeada), caixa da bateria estufada e idade desconhecida ou acima de 3 anos sem nota de troca. Um sintoma isolado pode ser outro defeito — por isso o próximo passo é testar, não trocar no escuro."
      ]
    },
    {
      "id": "teste",
      "title": "2. O teste que separa bateria fraca de alternador ruim",
      "paragraphs": [
        "Oficinas e lojas de bateria medem a tensão e a capacidade de partida da bateria com testador eletrônico e conferem se o alternador está carregando dentro da faixa prevista pelo fabricante. O teste é rápido e, em geral, gratuito onde a troca é feita — e distingue três cenários: bateria no fim, alternador sem carregar ou consumo parado (fuga de corrente) descarregando o carro desligado.",
        "Antes de comprar um seminovo, peça esse teste e anote o resultado. Bateria reprovada é item de negociação objetivo: ou a loja troca antes da entrega, ou o valor entra na conta do primeiro mês, como pneu no fim da vida e revisão vencendo."
      ],
      "bullets": [
        "Partida lenta ou pesada, sobretudo na 1ª partida do dia.",
        "Luzes e painel fracos no momento da partida.",
        "Bornes com zinabre, caixa estufada ou idade acima de 3 anos.",
        "Teste eletrônico confirma: bateria, alternador ou fuga de corrente."
      ]
    },
    {
      "id": "vida-util",
      "title": "3. Quanto dura e o que encurta a vida da bateria",
      "paragraphs": [
        "A vida útil típica fica entre 2 e 4 anos. Encurtam esse prazo: trajetos muito curtos e frequentes (o alternador não repõe a carga da partida), carro parado por semanas, calor intenso no cofre do motor, acessórios ligados com o motor desligado e alternador carregando fora da faixa, para mais ou para menos.",
        "Em Curitiba, o inverno com manhãs frias é quando a bateria fraca costuma 'entregar' de vez: o óleo do motor fica mais viscoso, a partida exige mais e a bateria já envelhecida não acompanha. Trocar preventivamente no outono, com teste reprovado, custa menos que guincho e atraso no dia mais frio do ano."
      ]
    },
    {
      "id": "troca",
      "title": "4. Na troca: amperagem certa e registro da data",
      "paragraphs": [
        "A bateria nova deve respeitar a capacidade (Ah) e a corrente de partida previstas no manual daquele modelo — menor que o especificado encurta a vida útil e pode deixar o carro na mão; maior sem necessidade é gasto à toa. Confira também o tamanho físico e a posição dos polos, que variam entre modelos.",
        "Guarde a nota com a data da troca e o certificado de garantia da bateria: é esse registro que comprova a idade do componente na revenda do carro e aciona a garantia se ela falhar cedo. Descarte a bateria velha na própria loja ou em ponto de coleta — ela é resíduo perigoso e tem logística reversa obrigatória do fabricante."
      ]
    },
    {
      "id": "compra",
      "title": "5. Bateria no checklist de compra do seminovo",
      "paragraphs": [
        "Inclua a bateria no teste de rodagem e na avaliação do seminovo: ligue o carro frio, observe a partida, teste faróis, ar-condicionado e vidros com o motor ligado e pergunte a idade da bateria e se há nota da última troca. Item barato de testar, caro de ignorar na primeira semana de uso.",
        "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, você avalia os seminovos do estoque atual com calma, pode dar o seu usado na troca e confere os itens de desgaste antes de fechar. Confirme a disponibilidade pelo WhatsApp (41) 98874-0258."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Quanto tempo dura a bateria de um carro?",
      "a": "Em geral de 2 a 4 anos, conforme uso, clima e estado do alternador. Trajetos muito curtos, carro parado por semanas e calor intenso encurtam esse prazo."
    },
    {
      "q": "Como saber se o problema é bateria ou alternador?",
      "a": "Com o teste eletrônico em oficina ou loja de baterias: ele mede a capacidade de partida da bateria e a carga do alternador. Partida pesada com alternador carregando bem indica bateria no fim."
    },
    {
      "q": "Bateria fraca é motivo para descontar no seminovo?",
      "a": "É item objetivo de negociação: com o teste reprovado, ou a loja troca antes da entrega, ou o custo da troca entra na conta do primeiro mês, como pneu gasto e revisão vencendo."
    },
    {
      "q": "Posso colocar uma bateria de amperagem maior?",
      "a": "Siga a capacidade e a corrente de partida do manual do modelo. Menor que o especificado encurta a vida útil; maior sem previsão não traz benefício e pode não caber no alojamento."
    },
    {
      "q": "Onde avalio seminovo com checklist completo em Curitiba?",
      "a": "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, conforme o estoque atual. WhatsApp (41) 98874-0258."
    }
  ],
  "sources": [
    {
      "name": "Inmetro: Programa Brasileiro de Etiquetagem Veicular",
      "url": "https://www.gov.br/inmetro/pt-br/assuntos/avaliacao-da-conformidade/programa-brasileiro-de-etiquetagem"
    },
    {
      "name": "Governo federal: consulta sobre recall de veículos",
      "url": "https://www.gov.br/pt-br/servicos/realizar-consulta-sobre-recall-de-veiculos"
    },
    {
      "name": "Detran-PR: serviços ao cidadão e veículos",
      "url": "https://www.detran.pr.gov.br/servicos/Veiculo"
    }
  ],
  "cta": {
    "label": "Ver o estoque atual",
    "href": "/estoque"
  },
  "relatedSlugs": [
    "manutencao-preventiva-seminovo-revisao-freios-suspensao-curitiba",
    "checklist-comprar-carro-usado-curitiba",
    "ar-condicionado-do-seminovo-o-que-testar-curitiba"
  ],
  "videos": []
},
{
  "slug": "correia-dentada-ou-corrente-de-comando-seminovo-curitiba",
  "title": "Correia dentada ou corrente de comando: o que conferir no seminovo",
  "description": "Correia dentada ou corrente de comando no seminovo: diferença entre os dois sistemas, intervalos de troca do manual, sinais de desgaste, o prejuízo do rompimento e o que pedir de comprovante antes de comprar em Curitiba.",
  "category": "Manutenção",
  "datePublished": "2026-12-23",
  "dateModified": "2026-12-23",
  "readingMinutes": 6,
  "answer": "Descubra no manual do modelo se o motor usa correia dentada ou corrente de comando antes de comprar o seminovo. A correia tem intervalo de troca definido (em km ou anos) e, sem comprovante da última troca, deve ser substituída preventivamente logo após a compra — se romper com o motor girando, o prejuízo é grande. A corrente não tem troca programada, mas pede óleo em dia e atenção a ruídos na partida a frio.",
  "image": "/images/editorial/correia-dentada-ou-corrente-de-comando-seminovo-curitiba.svg",
  "imageAlt": "Foto real da Carplus Autos no Portão, em Curitiba, com veículos seminovos em exposição",
  "imageCaption": "Foto real da Carplus Autos, no Portão, em Curitiba. Não indica disponibilidade de um veículo específico; consulte o estoque atual.",
  "imageSize": {
    "width": 1200,
    "height": 675
  },
  "stickers": [
    "Confira o manual do modelo",
    "Sem comprovante, troque a correia",
    "Corrente pede óleo em dia"
  ],
  "sections": [
    {
      "id": "diferenca",
      "title": "1. Correia dentada x corrente de comando: a diferença",
      "paragraphs": [
        "Os dois sistemas fazem a mesma função: sincronizar o giro do virabrequim com o comando de válvulas, para pistões e válvulas se moverem no tempo certo. A correia dentada é de borracha reforçada, trabalha fora do bloco (em geral sob capa plástica) e é silenciosa e barata de produzir. A corrente de comando é metálica, trabalha dentro do motor banhada em óleo e foi projetada para durar a vida útil do motor.",
        "Não existe sistema 'melhor' em abstrato: existe o sistema daquele motor, definido pelo fabricante. O que muda para o dono do seminovo é a rotina: correia exige troca programada; corrente exige manutenção do óleo rigorosamente em dia e atenção a ruídos."
      ]
    },
    {
      "id": "intervalo",
      "title": "2. Intervalo de troca da correia: vale o manual daquele motor",
      "paragraphs": [
        "Cada motor tem seu intervalo de troca da correia dentada, em quilômetros ou em anos — o que vier primeiro — definido no manual do proprietário. Não use número de outro modelo como referência: motores da mesma marca podem ter intervalos bem diferentes, e a troca costuma incluir tensionador e, em muitos casos, a bomba d'água quando ela é movida pela correia.",
        "Em carro que roda pouco, o prazo em anos manda: a borracha envelhece mesmo com o carro parado. Seminovo com quilometragem baixa, mas com anos de uso e sem registro de troca, está com a correia vencida pelo tempo do mesmo jeito."
      ],
      "bullets": [
        "Intervalo é do manual daquele motor, em km ou anos — o que vier primeiro.",
        "Troca completa: correia + tensionador (e bomba d'água quando aplicável).",
        "Carro que roda pouco também vence a correia pelo tempo.",
        "Sem nota ou registro da troca, considere a correia vencida."
      ]
    },
    {
      "id": "rompimento",
      "title": "3. Se a correia romper: por que o prejuízo é grande",
      "paragraphs": [
        "Na maioria dos motores atuais, o rompimento da correia com o motor girando faz pistões e válvulas se chocarem: válvulas empenam, o cabeçote precisa de retífica e, em casos piores, pistões e o próprio motor são danificados. O conserto custa muitas vezes o valor da troca preventiva — por isso a correia é item de checklist, não detalhe.",
        "Os sinais de alerta nem sempre aparecem: correia ressecada ou com trincas só se vê desmontando a capa de proteção, e muitos motores nem permitem inspeção visual simples. Ruído de chiado na região da correia, vazamento de óleo ou de água sobre ela e partida difícil pedem avaliação imediata, sem esperar o prazo."
      ]
    },
    {
      "id": "corrente",
      "title": "4. Corrente de comando: sem troca programada, mas não 'eterna'",
      "paragraphs": [
        "A corrente não tem intervalo de troca no plano de manutenção, mas depende do óleo do motor: óleo vencido, fora da especificação ou com nível baixo acelera o desgaste da corrente, dos tensionadores hidráulicos e das guias. Motor com corrente e manutenção negligenciada pode apresentar ruído metálico de 'chocalho' nos primeiros segundos da partida a frio — sinal clássico de folga no conjunto.",
        "Corrente esticada ou tensionador falhando tira o motor do ponto e acende a luz de injeção; ignorado, o problema evolui para dano interno. Antes de comprar um seminovo com corrente, ouça a partida a frio com o capô aberto e confira o histórico de trocas de óleo: ele vale mais que a quilometragem no painel."
      ]
    },
    {
      "id": "compra",
      "title": "5. Correia e corrente no checklist de compra do seminovo",
      "paragraphs": [
        "Pergunte objetivamente: este motor usa correia ou corrente? Se correia, quando foi a última troca e há nota fiscal ou registro no manual? Se corrente, como está o histórico de trocas de óleo e há ruído na partida a frio? Resposta vaga sobre correia é custo certo no primeiro mês: some a troca completa ao preço do carro antes de comparar com outro exemplar.",
        "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, você avalia os seminovos do estoque atual com calma, pode dar o seu usado na troca e confere os itens de desgaste e manutenção antes de fechar. Confirme a disponibilidade pelo WhatsApp (41) 98874-0258."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Como sei se meu carro usa correia dentada ou corrente de comando?",
      "a": "Pelo manual do proprietário daquele modelo e ano, ou consultando a ficha do motor. Não dá para concluir olhando por fora: o mesmo modelo pode ter motores com sistemas diferentes conforme a versão."
    },
    {
      "q": "De quanto em quanto tempo troca a correia dentada?",
      "a": "No intervalo do manual daquele motor, em quilômetros ou anos — o que vier primeiro. Sem comprovante da última troca em um seminovo, o seguro é trocar preventivamente logo após a compra."
    },
    {
      "q": "O que acontece se a correia dentada romper?",
      "a": "Na maioria dos motores atuais, pistões e válvulas se chocam: válvulas empenam e o cabeçote precisa de retífica. O conserto custa muitas vezes a troca preventiva da correia."
    },
    {
      "q": "Corrente de comando precisa trocar?",
      "a": "Não há troca programada, mas ela depende de óleo correto e em dia. Ruído metálico na partida a frio indica folga no conjunto e pede avaliação — ignorado, pode tirar o motor do ponto."
    },
    {
      "q": "Onde avalio seminovo com checklist de manutenção em Curitiba?",
      "a": "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, conforme o estoque atual. WhatsApp (41) 98874-0258."
    }
  ],
  "sources": [
    {
      "name": "Inmetro: Programa Brasileiro de Etiquetagem Veicular",
      "url": "https://www.gov.br/inmetro/pt-br/assuntos/avaliacao-da-conformidade/programa-brasileiro-de-etiquetagem"
    },
    {
      "name": "Governo federal: consulta sobre recall de veículos",
      "url": "https://www.gov.br/pt-br/servicos/realizar-consulta-sobre-recall-de-veiculos"
    },
    {
      "name": "Detran-PR: serviços ao cidadão e veículos",
      "url": "https://www.detran.pr.gov.br/servicos/Veiculo"
    }
  ],
  "cta": {
    "label": "Ver o estoque atual",
    "href": "/estoque"
  },
  "relatedSlugs": [
    "manutencao-preventiva-seminovo-revisao-freios-suspensao-curitiba",
    "cambio-automatico-oleo-manutencao-seminovo-curitiba",
    "checklist-comprar-carro-usado-curitiba"
  ],
  "videos": []
},
{
  "slug": "diesel-ou-flex-quem-roda-muito-curitiba",
  "title": "Diesel ou flex para quem roda muito: como decidir no seminovo",
  "description": "Diesel ou flex para quem roda muito em Curitiba: autonomia e torque do diesel, custo e simplicidade do flex, DPF e fluido de escape (Arla) nos diesel modernos, conta de custo por quilômetro e o que avaliar no seminovo.",
  "category": "Compra consciente",
  "datePublished": "2026-12-23",
  "dateModified": "2026-12-23",
  "readingMinutes": 6,
  "answer": "Para quem roda muito, a decisão entre diesel e flex é conta de custo por quilômetro somada ao tipo de uso: o diesel costuma gastar menos combustível e ter mais autonomia e torque, mas o seminovo diesel custa mais caro, a manutenção é mais especializada e os modelos modernos pedem fluido de escape (Arla 32) e cuidados com o filtro de partículas (DPF). Quem roda muito em estrada tende a aproveitar o diesel; quem mistura cidade e estrada com rodagem moderada costuma ficar melhor no flex.",
  "image": "/images/editorial/diesel-ou-flex-quem-roda-muito-curitiba.svg",
  "imageAlt": "Foto real da Carplus Autos no Portão, em Curitiba, loja de compra, venda e troca de veículos",
  "imageCaption": "Foto real da Carplus Autos, no Portão, em Curitiba. Não indica disponibilidade de um veículo específico; consulte o estoque atual.",
  "imageSize": {
    "width": 1200,
    "height": 675
  },
  "stickers": [
    "Decida pelo custo por km",
    "Diesel moderno pede Arla 32",
    "Estrada favorece o diesel"
  ],
  "sections": [
    {
      "id": "conta",
      "title": "1. A conta certa: custo por quilômetro, não só o preço do litro",
      "paragraphs": [
        "Comparar só o preço do litro engana: o que importa é quanto o carro gasta para rodar 1 km com cada combustível, somado a manutenção, seguro, IPVA e desvalorização. Motores diesel costumam consumir menos litros por quilômetro e ter tanques com maior autonomia — vantagem que cresce com a rodagem mensal alta.",
        "Faça a conta com a sua rodagem real: quilômetros por mês, proporção cidade/estrada e o consumo daquele modelo na etiqueta do Inmetro e em uso real. Rodagem baixa dilui a economia do diesel e não compensa o preço maior do seminovo diesel; rodagem alta faz o contrário."
      ]
    },
    {
      "id": "diesel",
      "title": "2. Diesel: autonomia, torque e os cuidados dos modelos modernos",
      "paragraphs": [
        "O diesel entrega torque forte em baixa rotação — bom para estrada, carga e reboque — e revisões em geral mais espaçadas. Em compensação, injeção de alta pressão, turbo e periféricos têm manutenção mais cara e pedem oficina familiarizada com diesel e combustível de boa procedência.",
        "Os diesel modernos têm dois itens que o comprador de seminovo precisa conhecer: o filtro de partículas (DPF), que precisa de rodagem em estrada para regenerar e sofre com uso só urbano de trajetos curtos, e o fluido de escape (Arla 32), cujo aviso de nível baixo no painel não pode ser ignorado — sem ele, o sistema limita o funcionamento do veículo. No vídeo do canal oficial, a Carplus explica o que significa esse aviso."
      ],
      "bullets": [
        "Autonomia maior e torque forte: perfil de estrada e carga.",
        "Manutenção mais especializada e peças mais caras.",
        "DPF sofre com uso exclusivamente urbano e curto.",
        "Aviso de fluido de escape (Arla 32) baixo exige reposição — não ignore."
      ]
    },
    {
      "id": "flex",
      "title": "3. Flex: simplicidade, rede ampla e etanol na conta",
      "paragraphs": [
        "O seminovo flex é mais barato de comprar e de manter, qualquer oficina atende e a oferta de modelos é muito maior. Quem roda muito pode usar o etanol quando a relação de preço com a gasolina compensar pelo consumo maior do etanol — a conta clássica compara o preço do litro do etanol com o da gasolina considerando que o consumo com etanol é maior.",
        "Para uso misto cidade/estrada e rodagem moderada, o flex costuma vencer no custo total: preço de compra menor, seguro em geral mais baixo e manutenção simples pesam mais que a diferença de consumo."
      ]
    },
    {
      "id": "perfil",
      "title": "4. Decida pelo seu perfil de rodagem",
      "paragraphs": [
        "Roda muito em estrada, com carga ou reboque, e pretende ficar anos com o carro? O diesel tende a se pagar — desde que o exemplar tenha histórico de manutenção comprovado. Roda muito, mas quase tudo dentro de Curitiba e da região metropolitana, com trajetos curtos? O flex evita os problemas de DPF e custa menos para manter. Uso misto com rodagem média? Compare o custo por quilômetro dos dois com os preços atuais antes de decidir.",
        "Evite decidir pelo 'diesel dura mais' ou pelo 'flex é mais barato' sem números: durabilidade depende da manutenção que o carro recebeu, e seminovo diesel mal cuidado é o mais caro dos dois mundos."
      ]
    },
    {
      "id": "compra",
      "title": "5. O que avaliar no seminovo diesel ou flex antes de fechar",
      "paragraphs": [
        "No diesel: histórico de revisões, procedência do combustível quando possível, funcionamento do turbo, fumaça anormal no escapamento, avisos de DPF e de fluido de escape no painel e partida a frio. No flex: consumo coerente com o modelo, sistema de partida a frio (nos modelos que o têm), velas e cabos e histórico de trocas de óleo. Nos dois: some seguro, IPVA e a primeira revisão ao custo do primeiro ano.",
        "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, você avalia os seminovos do estoque atual com calma, pode dar o seu usado na troca e monta a conta do custo por quilômetro antes de decidir. Confirme a disponibilidade pelo WhatsApp (41) 98874-0258."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Diesel vale a pena para quem roda muito?",
      "a": "Tende a valer para rodagem alta em estrada: menor consumo por quilômetro, mais autonomia e torque. Mas o seminovo diesel custa mais e a manutenção é mais cara — a conta é o custo total por quilômetro, não só o combustível."
    },
    {
      "q": "O que é o aviso de fluido de escape diesel baixo?",
      "a": "É o alerta do sistema que usa Arla 32 para tratar os gases nos diesel modernos. Com o nível baixo, é preciso repor o fluido; ignorar o aviso pode limitar o funcionamento do veículo, conforme o manual do modelo."
    },
    {
      "q": "Carro diesel pode rodar só na cidade?",
      "a": "Pode, mas o filtro de partículas (DPF) precisa de rodagem em estrada para regenerar; uso só urbano e curto favorece entupimento e manutenção extra. Quem roda só na cidade costuma ficar melhor no flex."
    },
    {
      "q": "Etanol compensa para quem roda muito?",
      "a": "Quando o preço do litro do etanol, comparado ao da gasolina, compensa o consumo maior do etanol naquele modelo. Faça a conta com o consumo real do carro, não com uma regra fixa."
    },
    {
      "q": "Onde compro seminovo diesel ou flex em Curitiba?",
      "a": "Na Carplus Autos, na Av. Pres. Arthur da Silva Bernardes, 1323, no Portão, em Curitiba, conforme o estoque atual. WhatsApp (41) 98874-0258."
    }
  ],
  "sources": [
    {
      "name": "Inmetro: Programa Brasileiro de Etiquetagem Veicular (consumo por modelo)",
      "url": "https://www.gov.br/inmetro/pt-br/assuntos/avaliacao-da-conformidade/programa-brasileiro-de-etiquetagem"
    },
    {
      "name": "Tabela Fipe: consulta de preços médios de veículos",
      "url": "https://veiculos.fipe.org.br"
    },
    {
      "name": "Detran-PR: serviços ao cidadão e veículos",
      "url": "https://www.detran.pr.gov.br/servicos/Veiculo"
    }
  ],
  "cta": {
    "label": "Ver o estoque atual",
    "href": "/estoque"
  },
  "relatedSlugs": [
    "primeiro-carro-trabalhar-aplicativo-curitiba",
    "custo-de-manter-suv-seminovo-curitiba",
    "seminovo-ou-zero-km-custo-total-curitiba"
  ],
  "videos": [
    {
      "id": "rgWHAasHG4M",
      "title": "Aviso de fluido de escape diesel baixo: o que significa? | Carplus"
    }
  ]
}
];
