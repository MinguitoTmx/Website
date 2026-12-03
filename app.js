const topics = [
  {
    id: "citologia", title: "Citologia", icon: "◉", tone: "green", count: "04 assuntos",
    short: "Descubra como as células organizam a vida e realizam funções essenciais.",
    intro: "Citologia é o ramo da Biologia que estuda as células, as menores unidades capazes de realizar as funções características da vida. Embora invisíveis a olho nu, elas estão por toda parte: no seu corpo, nas plantas e até nos microrganismos.",
    explain: "A teoria celular resume três ideias fundamentais: todos os seres vivos são formados por uma ou mais células; a célula é a unidade estrutural e funcional dos seres vivos; e toda célula surge de outra célula preexistente. Células procariontes, como as bactérias, não possuem núcleo delimitado por membrana. Nas eucariontes, como as células animais e vegetais, o material genético fica no núcleo e há organelas especializadas. A membrana plasmática envolve a célula e controla a entrada e a saída de substâncias. No citoplasma ocorrem muitas reações, enquanto organelas como as mitocôndrias liberam energia e, nas plantas, os cloroplastos realizam fotossíntese. Na divisão celular, a mitose origina células geneticamente semelhantes para crescimento e reparo; a meiose produz gametas com metade do número de cromossomos.",
    key: [["Membrana plasmática", "controla trocas entre célula e ambiente."], ["Núcleo", "armazena o DNA nas células eucariontes."], ["Mitocôndria", "participa da respiração celular e da obtenção de energia."], ["Mitose e meiose", "divisões com resultados e funções diferentes."]],
    example: "Quando um corte cicatriza, células da pele se dividem por mitose para repor as que foram danificadas. Em uma folha, cloroplastos capturam luz para produzir açúcares.",
    fact: "Uma gota de sangue pode conter milhões de hemácias. Em humanos, essas células maduras não têm núcleo e transportam oxigênio pelo corpo.",
    recap: "A célula é a unidade básica da vida. Membrana, citoplasma, material genético e organelas trabalham juntos. Mitose ajuda no crescimento; meiose forma gametas.",
    diagram: "A célula eucarionte", diagramText: "A membrana delimita a célula; o núcleo guarda o material genético; organelas como mitocôndrias desempenham tarefas específicas."
  },
  {
    id: "genetica", title: "Genética", icon: "⌘", tone: "blue", count: "06 assuntos",
    short: "Entenda DNA, genes e como características podem passar entre gerações.",
    intro: "A Genética investiga a hereditariedade: como a informação biológica é armazenada, expressa e transmitida entre gerações. Ela ajuda a compreender tanto semelhanças familiares quanto a diversidade entre indivíduos.",
    explain: "O DNA é uma molécula que contém instruções para o funcionamento e o desenvolvimento dos seres vivos. Um gene é um trecho de DNA associado à produção de um RNA ou de uma proteína. O DNA, junto a proteínas, forma os cromossomos; seres humanos geralmente têm 46 cromossomos em células do corpo. O RNA participa da expressão da informação genética, por exemplo levando instruções para a produção de proteínas. Para cada gene, podemos herdar variantes chamadas alelos. Em seus experimentos com ervilhas, Gregor Mendel observou padrões de herança: a primeira lei descreve a segregação dos alelos na formação dos gametas. A segunda lei trata da distribuição independente de pares de fatores quando os genes não estão ligados. Nem todas as características seguem padrões mendelianos simples: ambiente, muitos genes e interações celulares também influenciam o fenótipo.",
    key: [["DNA", "molécula que armazena informação genética."], ["Gene", "região do DNA com informação funcional."], ["Cromossomo", "DNA organizado com proteínas."], ["Alelo", "uma versão de um gene."], ["Genótipo e fenótipo", "conjunto de alelos e característica observável, respectivamente."]],
    example: "A cor de uma flor pode depender de alelos herdados, mas luz, água e nutrientes também influenciam o crescimento e a aparência da planta.",
    fact: "O DNA de uma única célula humana, se esticado, teria cerca de dois metros. Ele cabe no núcleo porque é cuidadosamente compactado em cromossomos.",
    recap: "O DNA contém genes; genes podem ter diferentes alelos. Cromossomos organizam o DNA. Herança explica padrões, mas o ambiente também contribui para características.",
    diagram: "Da informação à característica", diagramText: "O DNA se organiza em cromossomos; genes são trechos do DNA. A expressão genética influencia proteínas e, junto ao ambiente, características."
  },
  {
    id: "ecologia", title: "Ecologia", icon: "♧", tone: "green", count: "05 assuntos",
    short: "Explore as relações entre seres vivos, ambiente, energia e sustentabilidade.",
    intro: "Ecologia estuda como os seres vivos interagem entre si e com o ambiente. De uma poça d'água a uma floresta, tudo está conectado por relações e fluxos de matéria e energia.",
    explain: "Um ecossistema inclui uma comunidade de organismos e fatores não vivos, como água, luz, solo e temperatura. Indivíduos da mesma espécie formam uma população; diferentes populações compõem uma comunidade. Nas cadeias alimentares, produtores (como plantas) capturam energia, consumidores alimentam-se de outros organismos e decompositores reciclam nutrientes. Várias cadeias conectadas formam uma teia alimentar. Em cada transferência, parte da energia se dissipa como calor, por isso há menos energia disponível nos níveis tróficos mais altos. Relações ecológicas podem ocorrer entre indivíduos da mesma espécie ou de espécies diferentes, com efeitos positivos, negativos ou neutros. Biomas são grandes conjuntos de ecossistemas associados a condições climáticas e formas de vida. Conservação e uso responsável dos recursos ajudam a manter serviços ecossistêmicos essenciais.",
    key: [["Ecossistema", "organismos e fatores não vivos interagindo."], ["Produtores", "formam matéria orgânica usando energia, geralmente solar."], ["Teia alimentar", "conjunto de cadeias alimentares interligadas."], ["Biodiversidade", "variedade de vida em diferentes níveis."]],
    example: "Em um jardim, abelhas visitam flores em busca de néctar e transportam pólen. A planta se reproduz e o inseto obtém alimento — uma interação benéfica para ambos.",
    fact: "Florestas, manguezais e solos saudáveis armazenam carbono e ajudam a regular o clima, além de abrigar inúmeras espécies.",
    recap: "Organismos e ambiente formam ecossistemas conectados. Energia flui pelas teias alimentares; nutrientes são reciclados. Biodiversidade e sustentabilidade são fundamentais.",
    diagram: "Fluxo de energia", diagramText: "A energia passa dos produtores aos consumidores e decompositores. A matéria circula, enquanto parte da energia se dissipa como calor."
  },
  {
    id: "evolucao", title: "Evolução", icon: "↗", tone: "purple", count: "04 assuntos",
    short: "Conheça as evidências e os processos que explicam a diversidade da vida.",
    intro: "Evolução biológica é a mudança das características hereditárias de populações ao longo das gerações. É um processo que explica a diversidade e o parentesco entre os seres vivos.",
    explain: "As ideias de Charles Darwin e Alfred Russel Wallace ajudaram a explicar a evolução pela seleção natural. Em uma população, indivíduos variam; parte dessa variação é herdável. Se uma característica favorece sobrevivência ou reprodução em certo ambiente, seus portadores podem deixar mais descendentes. Ao longo das gerações, a frequência dessa característica pode aumentar. A seleção atua sobre indivíduos, mas a população evolui. Mutações geram novas variantes, e migração e deriva genética também alteram frequências de alelos. Adaptações são características que se tornaram comuns por favorecerem o sucesso reprodutivo em determinado contexto — não surgem porque um organismo precisa delas. Fósseis, anatomia comparada, biogeografia e semelhanças moleculares oferecem evidências de evolução e ancestralidade comum.",
    key: [["Seleção natural", "diferenças herdáveis no sucesso reprodutivo alteram populações."], ["Adaptação", "característica que favorece reprodução em um contexto."], ["Mutação", "alteração no material genético que pode criar variação."], ["Ancestralidade comum", "parentesco evolutivo compartilhado entre linhagens."]],
    example: "Em uma população de insetos, alguns podem resistir a um pesticida devido a variantes hereditárias. Se o produto for usado, os resistentes podem deixar mais descendentes.",
    fact: "As asas de morcegos e as mãos humanas têm ossos organizados de modo semelhante. São estruturas homólogas, evidência de ancestralidade comum com funções diferentes.",
    recap: "Populações mudam ao longo das gerações. Variação, herança e reprodução diferencial sustentam a seleção natural; mutação, migração e deriva também contribuem.",
    diagram: "Variação ao longo das gerações", diagramText: "Variantes herdáveis já presentes na população podem se tornar mais comuns quando seus portadores deixam mais descendentes naquele ambiente."
  },
  {
    id: "anatomia", title: "Anatomia e Fisiologia", icon: "♡", tone: "coral", count: "06 sistemas",
    short: "Veja como os sistemas do corpo trabalham juntos para manter a vida.",
    intro: "Anatomia descreve as estruturas do corpo; fisiologia explica como elas funcionam. Os sistemas corporais atuam em conjunto, mantendo condições internas adequadas e respondendo ao ambiente.",
    explain: "O sistema digestório transforma alimentos em moléculas que podem ser absorvidas, principalmente no intestino delgado; o intestino grosso absorve água e participa da formação das fezes. No sistema respiratório, a troca de gases ocorre nos alvéolos pulmonares: oxigênio passa ao sangue e gás carbônico segue para ser eliminado. O sistema circulatório distribui gases, nutrientes, hormônios e resíduos por meio do sangue, coração e vasos. O sistema nervoso recebe estímulos e coordena respostas rápidas usando impulsos e neurotransmissores. O sistema endócrino libera hormônios no sangue e regula processos como crescimento e metabolismo. O sistema reprodutor produz gametas e possibilita a reprodução sexuada; saúde e reprodução também envolvem aspectos sociais, afetivos e de acesso à informação. Sistemas trabalham juntos: a respiração fornece oxigênio que a circulação leva às células.",
    key: [["Digestório", "digere alimentos e absorve nutrientes."], ["Respiratório", "realiza trocas de oxigênio e gás carbônico."], ["Circulatório", "transporta substâncias pelo corpo."], ["Nervoso e endócrino", "coordenam respostas rápidas e regulação hormonal."]],
    example: "Ao correr, os músculos consomem mais oxigênio. A respiração e os batimentos cardíacos aumentam para levar mais oxigênio e remover gás carbônico.",
    fact: "O coração humano bate cerca de 100 mil vezes em um dia, embora a frequência varie com idade, atividade e condições de saúde.",
    recap: "Sistemas digestório, respiratório e circulatório obtêm e distribuem substâncias; nervoso e endócrino coordenam funções. Nenhum sistema atua isoladamente.",
    diagram: "Sistemas em parceria", diagramText: "O sistema respiratório faz trocas gasosas; a circulação leva oxigênio às células e transporta gás carbônico de volta aos pulmões."
  },
  {
    id: "botanica", title: "Botânica", icon: "❋", tone: "green", count: "04 assuntos",
    short: "Estude as plantas, suas estruturas, reprodução e produção de alimento.",
    intro: "Botânica é o estudo das plantas: organismos essenciais para a maioria dos ecossistemas e para a vida humana. Plantas produzem matéria orgânica, liberam oxigênio e oferecem alimentos, fibras e abrigo.",
    explain: "Nas plantas, raízes absorvem água e sais minerais e ajudam na fixação; caules sustentam partes aéreas e transportam seiva; folhas realizam grande parte da fotossíntese. Nesse processo, energia luminosa é usada para produzir açúcares a partir de água e gás carbônico, com liberação de oxigênio. O xilema transporta água e sais; o floema distribui açúcares e outras substâncias orgânicas. Briófitas, como musgos, não têm vasos condutores verdadeiros; pteridófitas, como samambaias, têm vasos, mas não sementes. Gimnospermas possuem sementes não envolvidas por frutos; angiospermas formam flores e frutos, que protegem e ajudam a dispersar sementes. A reprodução pode ser sexuada ou assexuada.",
    key: [["Fotossíntese", "converte energia luminosa em energia química armazenada."], ["Xilema", "transporta água e sais minerais."], ["Floema", "distribui açúcares produzidos pela planta."], ["Angiospermas", "plantas com flores e frutos."]],
    example: "Uma planta perto da janela tende a crescer em direção à luz. É o fototropismo, uma resposta de crescimento que ajuda a captar mais luz.",
    fact: "A maior parte da massa seca de uma planta vem do carbono do gás carbônico absorvido do ar, não do solo.",
    recap: "Raiz, caule e folhas desempenham funções complementares. Fotossíntese produz açúcares. Plantas se diferenciam por vasos, sementes, flores e frutos.",
    diagram: "Como a planta se alimenta", diagramText: "A folha usa luz, água e gás carbônico para produzir açúcares. A raiz absorve água; o xilema conduz essa água até as folhas."
  },
  {
    id: "zoologia", title: "Zoologia", icon: "♧", tone: "yellow", count: "05 grupos",
    short: "Conheça a diversidade animal, suas características e relações evolutivas.",
    intro: "Zoologia estuda os animais e a enorme diversidade de suas formas, comportamentos e adaptações. Comparar características ajuda a compreender como os grupos se relacionam e ocupam ambientes diferentes.",
    explain: "Animais são seres eucariontes, pluricelulares e heterótrofos: obtêm alimento de outros organismos ou de matéria orgânica. Muitos grupos são invertebrados, como artrópodes e moluscos; vertebrados incluem peixes, anfíbios, répteis, aves e mamíferos. As classificações científicas se apoiam em características compartilhadas e relações de parentesco evolutivo, não apenas na aparência. Por exemplo, aves são dinossauros terópodes sobreviventes e compartilham ancestralidade com outros répteis. Características como simetria, segmentação, esqueleto e forma de reprodução ajudam a comparar grupos. Adaptações permitem explorar diferentes nichos, mas dependem do ambiente e da história evolutiva de cada linhagem.",
    key: [["Invertebrados", "animais sem coluna vertebral."], ["Vertebrados", "animais com coluna vertebral."], ["Artrópodes", "grupo diverso com exoesqueleto e apêndices articulados."], ["Classificação", "organiza a diversidade considerando parentesco e características."]],
    example: "A pata palmada de um pato amplia a área de contato com a água e ajuda na natação; suas penas também contribuem para isolamento térmico e voo em muitas espécies.",
    fact: "Polvos têm três corações: dois impulsionam sangue pelas brânquias e um pelo restante do corpo.",
    recap: "Animais são eucariontes, pluricelulares e heterótrofos. A zoologia compara seus grupos e características para entender diversidade, adaptação e parentesco.",
    diagram: "Diversidade e parentesco", diagramText: "Grupos de animais compartilham ancestrais em diferentes pontos da história evolutiva; semelhanças ajudam a reconstruir esses parentescos."
  },
  {
    id: "microbiologia", title: "Microbiologia", icon: "✺", tone: "blue", count: "04 grupos",
    short: "Explore microrganismos: bactérias, fungos, protozoários e vírus.",
    intro: "Microbiologia estuda organismos e agentes microscópicos. Microrganismos são diversos e têm papéis importantes no ambiente, na produção de alimentos e na saúde — muitos são benéficos, outros podem causar doenças.",
    explain: "Bactérias são seres unicelulares procariontes; algumas participam da decomposição e outras vivem no corpo humano sem causar danos. Fungos são eucariontes, como leveduras e bolores, e podem ser unicelulares ou pluricelulares; absorvem nutrientes e muitos são decompositores. Protozoários são eucariontes unicelulares, com modos de vida variados. Vírus não são células e não se reproduzem sozinhos: precisam usar a maquinaria de uma célula hospedeira. Antibióticos atuam contra bactérias, não contra vírus; seu uso inadequado favorece resistência bacteriana. Higiene, vacinação, saneamento, diagnóstico e orientação profissional são estratégias importantes de prevenção e saúde pública.",
    key: [["Bactéria", "organismo unicelular procarionte."], ["Fungo", "eucarionte que absorve nutrientes; inclui leveduras e bolores."], ["Protozoário", "organismo eucarionte geralmente unicelular."], ["Vírus", "agente acelular que depende de células hospedeiras para se replicar."]],
    example: "Leveduras são fungos usados para fazer pão: ao fermentar açúcares, liberam gás carbônico, que forma bolhas na massa.",
    fact: "O corpo humano abriga comunidades de microrganismos. A composição varia entre pessoas e regiões do corpo e pode influenciar processos como digestão.",
    recap: "Bactérias, fungos e protozoários são formas celulares muito diferentes. Vírus são acelulares. Microrganismos podem ser úteis ou causar doenças.",
    diagram: "Microscópicos, mas diferentes", diagramText: "Bactérias são células procariontes; fungos e protozoários têm células eucariontes. Vírus não são células e dependem de hospedeiros."
  }
];

const quizBank = {
  citologia: [
    { q: "Qual estrutura controla a entrada e a saída de substâncias da célula?", a: ["Parede celular", "Membrana plasmática", "Nucléolo", "Ribossomo"], correct: 1, why: "A membrana plasmática delimita a célula e regula as trocas com o ambiente." },
    { q: "Qual organela está associada à respiração celular e à obtenção de energia?", a: ["Mitocôndria", "Complexo golgiense", "Cloroplasto", "Lisossomo"], correct: 0, why: "A mitocôndria participa de etapas da respiração celular, que libera energia dos nutrientes." },
    { q: "Qual tipo de divisão celular forma gametas com metade do número de cromossomos?", a: ["Mitose", "Bipartição", "Meiose", "Brotamento"], correct: 2, why: "A meiose reduz à metade o número de cromossomos e forma células reprodutivas." },
    { q: "O que diferencia uma célula procarionte de uma eucarionte?", a: ["Procariontes não têm DNA", "Eucariontes não têm membrana", "Procariontes não têm núcleo delimitado por membrana", "Eucariontes são sempre unicelulares"], correct: 2, why: "Nas procariontes, o DNA não fica dentro de um núcleo delimitado por membrana." },
    { q: "Qual estrutura realiza fotossíntese nas células vegetais?", a: ["Mitocôndria", "Cloroplasto", "Ribossomo", "Centríolo"], correct: 1, why: "Cloroplastos capturam energia luminosa e realizam a fotossíntese." }
  ],
  genetica: [
    { q: "Em qual molécula está armazenada a maior parte da informação genética?", a: ["Glicose", "DNA", "Amido", "Hemoglobina"], correct: 1, why: "O DNA armazena a informação genética da maioria dos seres vivos." },
    { q: "O que é um gene?", a: ["Uma célula reprodutiva", "Um trecho de DNA com informação funcional", "Um tipo de proteína", "Um cromossomo inteiro"], correct: 1, why: "Genes são regiões do DNA associadas a produtos funcionais, como RNAs ou proteínas." },
    { q: "Como se chama uma versão de um gene?", a: ["Alelo", "Tecido", "Gameta", "Enzima"], correct: 0, why: "Alelos são versões diferentes de um mesmo gene." },
    { q: "Qual é uma função do RNA mensageiro?", a: ["Armazenar gordura", "Levar instruções para a produção de proteínas", "Formar a membrana celular", "Duplicar os cromossomos sozinho"], correct: 1, why: "O RNA mensageiro leva uma cópia da informação genética que orienta a produção de proteínas." },
    { q: "Quantos cromossomos, em geral, há em uma célula somática humana?", a: ["23", "46", "44", "92"], correct: 1, why: "As células somáticas humanas geralmente possuem 46 cromossomos, organizados em 23 pares." }
  ],
  ecologia: [
    { q: "Qual organismo costuma iniciar uma cadeia alimentar como produtor?", a: ["Um fungo decompositor", "Uma planta", "Um carnívoro", "Um parasita"], correct: 1, why: "Plantas produzem matéria orgânica usando energia luminosa e sustentam muitos níveis tróficos." },
    { q: "O que é um ecossistema?", a: ["Apenas os animais de uma floresta", "Organismos e fatores não vivos interagindo", "Somente o clima de uma região", "Um conjunto de indivíduos de uma espécie"], correct: 1, why: "Ecossistema inclui a comunidade de seres vivos e fatores abióticos em interação." },
    { q: "Qual é o papel dos decompositores?", a: ["Produzir luz", "Reciclar nutrientes da matéria orgânica", "Impedir a fotossíntese", "Consumir apenas produtores"], correct: 1, why: "Decompositores transformam matéria orgânica e devolvem nutrientes ao ambiente." },
    { q: "O que tende a acontecer com a energia disponível ao subir níveis tróficos?", a: ["Aumenta sempre", "Permanece igual", "Diminui", "Transforma-se toda em matéria"], correct: 2, why: "Parte da energia é dissipada como calor a cada transferência alimentar." },
    { q: "Qual exemplo representa uma relação benéfica para ambas as espécies?", a: ["Abelha e flor durante a polinização", "Carrapato e cachorro", "Leão e zebra", "Planta sombreada por árvore"], correct: 0, why: "A abelha obtém néctar e a flor pode ser polinizada — ambos podem se beneficiar." }
  ],
  evolucao: [
    { q: "Em que nível ocorre a evolução por seleção natural?", a: ["No indivíduo durante sua vida", "Na população ao longo das gerações", "Em uma célula isolada", "No ecossistema inteiro de uma vez"], correct: 1, why: "A seleção atua sobre indivíduos, mas a população muda ao longo das gerações." },
    { q: "O que pode gerar novas variantes genéticas?", a: ["Mutação", "Digestão", "Respiração", "Fotossíntese"], correct: 0, why: "Mutações são alterações no material genético e podem criar novas variantes." },
    { q: "O que é uma adaptação evolutiva?", a: ["Uma mudança voluntária feita por necessidade", "Uma característica herdável que favorece reprodução em um contexto", "Qualquer comportamento aprendido", "Uma característica sempre útil em qualquer ambiente"], correct: 1, why: "Adaptação é uma característica que favorece sucesso reprodutivo em certo ambiente e contexto." },
    { q: "Qual evidência pode indicar ancestralidade comum?", a: ["Semelhança na organização dos ossos de membros", "A cor do céu", "A idade de uma rocha sem fósseis", "O tamanho de um indivíduo"], correct: 0, why: "Estruturas homólogas com organização semelhante são evidências de ancestralidade comum." },
    { q: "O que é seleção natural?", a: ["A escolha consciente de características pelos animais", "Mudança na frequência de características herdáveis ligada ao sucesso reprodutivo", "A criação de novas espécies em uma geração", "O desaparecimento de toda variação"], correct: 1, why: "Variantes herdáveis associadas a mais descendentes podem se tornar mais frequentes." }
  ],
  anatomia: [
    { q: "Em qual parte do sistema respiratório ocorrem as trocas gasosas?", a: ["Traqueia", "Alvéolos pulmonares", "Laringe", "Diafragma"], correct: 1, why: "Nos alvéolos, oxigênio e gás carbônico difundem-se entre o ar e o sangue." },
    { q: "Qual sistema transporta oxigênio e nutrientes pelo corpo?", a: ["Digestório", "Nervoso", "Circulatório", "Esquelético"], correct: 2, why: "O sistema circulatório distribui sangue, que transporta gases, nutrientes e outras substâncias." },
    { q: "Onde ocorre a maior parte da absorção de nutrientes da digestão?", a: ["Estômago", "Intestino delgado", "Esôfago", "Boca"], correct: 1, why: "O intestino delgado tem grande área de absorção para nutrientes digeridos." },
    { q: "Qual é a principal forma de comunicação do sistema endócrino?", a: ["Impulsos luminosos", "Hormônios transportados pelo sangue", "Movimento dos ossos", "Ar nos pulmões"], correct: 1, why: "Glândulas endócrinas liberam hormônios, que são transportados pela corrente sanguínea." },
    { q: "Ao correr, por que a respiração e os batimentos aumentam?", a: ["Para levar mais oxigênio aos músculos e remover gás carbônico", "Para parar a digestão", "Para diminuir a temperatura a zero", "Para produzir mais ossos"], correct: 0, why: "A atividade muscular aumenta a demanda por oxigênio e a produção de gás carbônico." }
  ],
  botanica: [
    { q: "Qual processo usa luz para produzir açúcares na planta?", a: ["Fermentação", "Fotossíntese", "Digestão", "Transpiração"], correct: 1, why: "Na fotossíntese, energia luminosa ajuda a formar açúcares a partir de água e gás carbônico." },
    { q: "Qual tecido conduz água e sais minerais na planta?", a: ["Floema", "Xilema", "Epiderme", "Meristema"], correct: 1, why: "O xilema conduz água e sais minerais das raízes para outras partes da planta." },
    { q: "Qual grupo de plantas forma flores e frutos?", a: ["Briófitas", "Pteridófitas", "Gimnospermas", "Angiospermas"], correct: 3, why: "Angiospermas produzem flores e sementes protegidas por frutos." },
    { q: "Qual é uma função da raiz?", a: ["Absorver água e sais minerais", "Realizar a polinização", "Produzir frutos", "Transportar oxigênio aos pulmões"], correct: 0, why: "Raízes absorvem água e sais minerais e ajudam a fixar a planta no solo." },
    { q: "De onde vem a maior parte do carbono da massa seca de uma planta?", a: ["Do gás carbônico do ar", "Da luz solar", "Do oxigênio da água", "Da areia do solo"], correct: 0, why: "A planta incorpora carbono do gás carbônico durante a fotossíntese." }
  ],
  zoologia: [
    { q: "Qual característica define os vertebrados?", a: ["Não têm células", "Possuem coluna vertebral", "Têm sempre seis patas", "São todos aquáticos"], correct: 1, why: "Vertebrados são animais que possuem coluna vertebral." },
    { q: "Qual grupo possui exoesqueleto e apêndices articulados?", a: ["Artrópodes", "Anfíbios", "Moluscos", "Anelídeos"], correct: 0, why: "Artrópodes, como insetos e crustáceos, possuem exoesqueleto e apêndices articulados." },
    { q: "O polvo é um animal que possui quantos corações?", a: ["Um", "Dois", "Três", "Quatro"], correct: 2, why: "Polvos têm três corações: dois associados às brânquias e um ao restante do corpo." },
    { q: "Animais são, em geral, organismos...", a: ["Procariontes e produtores", "Eucariontes, pluricelulares e heterótrofos", "Acelulares", "Unicelulares e fotossintetizantes"], correct: 1, why: "Animais têm células eucariontes, são pluricelulares e obtêm alimento de outros organismos." },
    { q: "O que a classificação evolutiva procura representar?", a: ["Apenas o tamanho dos organismos", "Relações de parentesco e características compartilhadas", "A ordem em que animais foram descobertos", "Somente a cor dos animais"], correct: 1, why: "A classificação biológica ajuda a representar semelhanças e relações de parentesco evolutivo." }
  ],
  microbiologia: [
    { q: "Qual destes agentes não é formado por células?", a: ["Bactéria", "Fungo", "Protozoário", "Vírus"], correct: 3, why: "Vírus são acelulares e dependem de uma célula hospedeira para se replicar." },
    { q: "Antibióticos são usados principalmente contra...", a: ["Bactérias", "Vírus", "Todas as alergias", "Fungos e vírus igualmente"], correct: 0, why: "Antibióticos combatem bactérias; não tratam infecções virais." },
    { q: "A levedura usada para fazer pão é um...", a: ["Vírus", "Fungo", "Protozoário", "Arqueano"], correct: 1, why: "Leveduras são fungos unicelulares que fermentam açúcares e liberam gás carbônico." },
    { q: "Bactérias são organismos...", a: ["Eucariontes multicelulares", "Procariontes unicelulares", "Acelulares", "Sempre causadores de doenças"], correct: 1, why: "Bactérias são seres unicelulares procariontes; muitas não causam doenças." },
    { q: "Por que não se deve usar antibióticos sem orientação?", a: ["Eles sempre causam gripe", "O uso inadequado favorece resistência bacteriana", "Eles agem contra qualquer vírus", "Impedem a digestão de água"], correct: 1, why: "O uso inadequado seleciona bactérias resistentes e pode tornar infecções mais difíceis de tratar." }
  ]
};

const facts = [
  { title: "Seu corpo é feito de muitas células.", text: "Uma pessoa adulta tem dezenas de trilhões de células. Elas variam muito em forma e função: neurônios transmitem sinais, hemácias transportam oxigênio e células da pele formam uma barreira protetora.", topic: "Corpo humano" },
  { title: "Polvos têm três corações.", text: "Dois corações bombeiam sangue pelas brânquias, onde ocorrem trocas gasosas. O terceiro envia sangue para o restante do corpo.", topic: "Animais" },
  { title: "Plantas também percebem o ambiente.", text: "Elas respondem à luz, à gravidade, ao toque e à disponibilidade de água usando sinais químicos e mecanismos de crescimento — sem possuir sistema nervoso.", topic: "Plantas" },
  { title: "Compartilhamos boa parte do nosso DNA.", text: "Humanos compartilham grande parte do DNA entre si e também têm semelhanças genéticas com outros primatas. Essas semelhanças ajudam pesquisadores a estudar ancestralidade e evolução.", topic: "Genética" },
  { title: "O solo é um ecossistema cheio de vida.", text: "Uma pequena porção de solo pode abrigar uma comunidade diversa de bactérias, fungos e pequenos animais que decompõem matéria orgânica e participam da ciclagem de nutrientes.", topic: "Meio ambiente" },
  { title: "A penicilina mudou a medicina.", text: "Em 1928, Alexander Fleming observou que um fungo do gênero Penicillium impedia o crescimento de bactérias próximas. Pesquisas posteriores permitiram desenvolver a penicilina como medicamento.", topic: "Descobertas" }
];

const flashcards = [
  { topic: "CITOLOGIA", q: "Qual é a unidade básica estrutural e funcional dos seres vivos?", a: "A célula: unidade que realiza funções essenciais à vida." },
  { topic: "GENÉTICA", q: "O que é um alelo?", a: "Uma versão de um gene, que pode variar entre indivíduos." },
  { topic: "ECOLOGIA", q: "O que fazem os decompositores?", a: "Transformam matéria orgânica e devolvem nutrientes ao ambiente." },
  { topic: "EVOLUÇÃO", q: "Em que nível ocorre a evolução?", a: "Populações mudam ao longo de gerações; indivíduos não evoluem durante a vida." },
  { topic: "CORPO HUMANO", q: "Onde ocorrem as trocas gasosas nos pulmões?", a: "Nos alvéolos pulmonares, entre o ar e o sangue." },
  { topic: "BOTÂNICA", q: "O que a fotossíntese produz?", a: "Açúcares a partir de água e gás carbônico, usando energia luminosa." },
  { topic: "ZOOLOGIA", q: "O que caracteriza os vertebrados?", a: "A presença de coluna vertebral." },
  { topic: "MICROBIOLOGIA", q: "Antibióticos combatem vírus?", a: "Não. Antibióticos atuam contra bactérias, não contra vírus." }
];

const glossary = [
  ["Adaptação", "Característica herdável que pode favorecer a reprodução em determinado ambiente."],
  ["Alelos", "Versões diferentes de um mesmo gene."],
  ["Biodiversidade", "Variedade de seres vivos, genes e ecossistemas."],
  ["Célula", "Unidade estrutural e funcional básica dos seres vivos."],
  ["Cromossomo", "Estrutura formada por DNA e proteínas que organiza o material genético."],
  ["Ecossistema", "Conjunto de seres vivos e fatores não vivos que interagem."],
  ["Enzima", "Molécula, geralmente uma proteína, que acelera reações químicas."],
  ["Eucarionte", "Célula que possui núcleo delimitado por membrana."],
  ["Fenótipo", "Características observáveis resultantes da interação entre genes e ambiente."],
  ["Fotossíntese", "Processo que usa energia luminosa para produzir matéria orgânica."],
  ["Gene", "Trecho de DNA associado à produção de um RNA ou proteína funcional."],
  ["Genótipo", "Conjunto de variantes genéticas de um organismo."],
  ["Homeostase", "Manutenção de condições internas relativamente estáveis."],
  ["Meiose", "Divisão celular que reduz à metade o número de cromossomos e forma gametas."],
  ["Membrana plasmática", "Estrutura que delimita a célula e controla trocas com o ambiente."],
  ["Mitose", "Divisão celular que, em geral, origina duas células geneticamente semelhantes."],
  ["Mutação", "Alteração no material genético que pode gerar variação."],
  ["Organelas", "Estruturas celulares especializadas em determinadas funções."],
  ["Seleção natural", "Processo pelo qual diferenças herdáveis no sucesso reprodutivo alteram populações."],
  ["Teia alimentar", "Conjunto de cadeias alimentares interligadas em um ecossistema."]
];

const topicGrid = document.querySelector("#topic-grid");
const popularList = document.querySelector("#popular-list");
const summaryGrid = document.querySelector("#summary-grid");
const topicDialog = document.querySelector("#topic-dialog");
const topicDetail = document.querySelector("#topic-detail");
const toast = document.querySelector("#toast");
let toastTimer;

function renderTopics() {
  topicGrid.innerHTML = topics.map((topic) => `
    <button class="topic-card" type="button" data-topic="${topic.id}" aria-label="Estudar ${topic.title}">
      <span class="topic-icon tone-${topic.tone}" aria-hidden="true">${topic.icon}</span>
      <span class="card-arrow" aria-hidden="true">↗</span>
      <h3>${topic.title}</h3><p>${topic.short}</p><span class="topic-count">${topic.count}</span>
    </button>`).join("");
  popularList.innerHTML = topics.slice(0, 6).map((topic) => `
    <button class="popular-item" type="button" data-topic="${topic.id}">
      <span class="topic-icon tone-${topic.tone}" aria-hidden="true">${topic.icon}</span>
      <span><strong>${topic.title}</strong><small>${topic.count}</small></span><span class="popular-arrow" aria-hidden="true">↗</span>
    </button>`).join("");
  summaryGrid.innerHTML = topics.map((topic) => `
    <button class="summary-card" type="button" data-topic="${topic.id}">
      <span class="summary-icon tone-${topic.tone}" aria-hidden="true">${topic.icon}</span>
      <span><strong>${topic.title}</strong><span class="summary-text">${topic.recap}</span></span>
      <span class="summary-arrow" aria-hidden="true">↗</span>
    </button>`).join("");
}

function diagramSvg(index) {
  const drawings = [
    `<circle cx="50" cy="50" r="37" fill="#b6dfc1"/><circle cx="50" cy="50" r="31" fill="#f3fbf5" stroke="#62a879" stroke-width="1.5"/><circle cx="50" cy="50" r="12" fill="#8bc3df"/><ellipse cx="30" cy="48" rx="7" ry="4" fill="#f0c66f"/><ellipse cx="65" cy="67" rx="7" ry="4" fill="#edaa96"/><circle cx="50" cy="50" r="3" fill="#e6f4fa"/><text x="38" y="12" class="diagram-label">núcleo</text>`,
    `<path d="M17 25h64v48H17z" fill="#d9ebf5" stroke="#73a8c0" rx="6"/><path d="M29 34h40v29H29z" fill="#fff"/><path d="M36 42h24M36 49h17M36 56h22" stroke="#5795b0" stroke-width="3" stroke-linecap="round"/><text x="36" y="88" class="diagram-label">DNA → gene</text>`,
    `<circle cx="50" cy="17" r="11" fill="#80b98b"/><circle cx="27" cy="72" r="11" fill="#98c9a0"/><circle cx="74" cy="72" r="11" fill="#9ccbe0"/><path d="M48 30 31 60M53 30l17 30" stroke="#659878" stroke-width="3" marker-end="url(#arr)"/><text x="33" y="19" class="diagram-label">produtor</text>`,
    `<circle cx="19" cy="50" r="10" fill="#b8d7c0"/><circle cx="50" cy="50" r="10" fill="#9ecba9"/><circle cx="81" cy="50" r="10" fill="#81b78e"/><path d="M30 50h9m22 0h9" stroke="#579568" stroke-width="3" marker-end="url(#arr)"/><text x="20" y="77" class="diagram-label">gerações</text>`,
    `<circle cx="50" cy="50" r="34" fill="#f4d8cb"/><path d="M25 51h20l8-16 9 31 8-15h7" fill="none" stroke="#b65c51" stroke-width="3" stroke-linecap="round"/><text x="33" y="14" class="diagram-label">organismo</text>`,
    `<path d="M50 78V46M50 59 30 41M50 52l20-18" fill="none" stroke="#51835e" stroke-width="3"/><ellipse cx="29" cy="38" rx="13" ry="7" fill="#a2cda5" transform="rotate(35 29 38)"/><ellipse cx="72" cy="32" rx="13" ry="7" fill="#80b88d" transform="rotate(-35 72 32)"/><circle cx="47" cy="38" r="7" fill="#f1ca64"/><text x="25" y="91" class="diagram-label">luz + água</text>`,
    `<circle cx="50" cy="50" r="34" fill="#fff" stroke="#c58e41" stroke-width="3"/><path d="M50 19v62M19 50h62" stroke="#c58e41" stroke-width="2"/><circle cx="50" cy="50" r="7" fill="#8bb591"/><text x="28" y="91" class="diagram-label">diversidade</text>`,
    `<circle cx="50" cy="50" r="24" fill="#cfe2f0" stroke="#6099bc" stroke-width="2"/><path d="M37 50c5-13 12 13 26 0" fill="none" stroke="#6099bc" stroke-width="2"/><circle cx="50" cy="50" r="33" fill="none" stroke="#e0a16c" stroke-width="2" stroke-dasharray="3 4"/><text x="33" y="92" class="diagram-label">microscópio</text>`
  ];
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><marker id="arr" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0 0 6 3 0 6Z" fill="#579568"/></marker></defs>${drawings[index]}</svg>`;
}

function openTopic(id) {
  const topic = topics.find((item) => item.id === id);
  if (!topic) return;
  const index = topics.indexOf(topic);
  topicDetail.innerHTML = `
    <article class="dialog-content">
      <div class="dialog-heading"><span class="topic-icon tone-${topic.tone}" aria-hidden="true">${topic.icon}</span><div><span class="eyebrow">GUIA DE ESTUDO</span><h2 id="dialog-title">${topic.title}</h2></div></div>
      <p class="dialog-intro">${topic.intro}</p>
      <div class="diagram-panel"><div class="diagram-art">${diagramSvg(index)}</div><div class="diagram-copy"><strong>${topic.diagram}</strong><p>${topic.diagramText}</p></div></div>
      <div class="detail-sections">
        <section class="detail-block"><h3>Entenda o assunto</h3><p>${topic.explain}</p></section>
        <section class="detail-block key-block"><h3>Conceitos importantes</h3><ul>${topic.key.map(([term, definition]) => `<li><strong>${term}:</strong> ${definition}</li>`).join("")}</ul></section>
        <section class="detail-block"><h3>No dia a dia</h3><p>${topic.example}</p></section>
        <section class="detail-block"><h3>Você sabia?</h3><p>${topic.fact}</p></section>
        <section class="detail-block recap-block"><h3>Resumo para revisar</h3><p>${topic.recap}</p></section>
      </div>
    </article>`;
  topicDialog.showModal();
}

function renderQuizOptions() {
  const select = document.querySelector("#quiz-subject");
  select.innerHTML = topics.map((topic) => `<option value="${topic.id}">${topic.title}</option>`).join("");
}

function startQuiz() {
  const subject = document.querySelector("#quiz-subject").value;
  const questions = quizBank[subject];
  if (!questions) return;
  const active = document.querySelector("#quiz-active");
  let index = 0;
  let score = 0;
  document.querySelector(".quiz-card-head").hidden = true;
  document.querySelector("#quiz-subject").hidden = true;
  document.querySelector("#quiz-card label").hidden = true;
  document.querySelector("#start-quiz").hidden = true;
  document.querySelector("#quiz-meta").hidden = true;
  active.hidden = false;

  const showQuestion = () => {
    const item = questions[index];
    active.innerHTML = `
      <div class="quiz-progress"><span>Questão ${index + 1} de ${questions.length}</span><span>${score} ${score === 1 ? "acerto" : "acertos"}</span></div>
      <div class="progress-track"><div class="progress-fill" style="width:${(index / questions.length) * 100}%"></div></div>
      <p class="question-text">${item.q}</p>
      <div class="answer-list">${item.a.map((answer, answerIndex) => `<button class="answer-button" type="button" data-answer="${answerIndex}">${String.fromCharCode(65 + answerIndex)}. ${answer}</button>`).join("")}</div>
      <div class="answer-explanation" hidden></div>`;
    active.querySelectorAll(".answer-button").forEach((button) => {
      button.addEventListener("click", () => {
        const chosen = Number(button.dataset.answer);
        const correct = chosen === item.correct;
        if (correct) score++;
        active.querySelectorAll(".answer-button").forEach((option, optionIndex) => {
          option.disabled = true;
          if (optionIndex === item.correct) option.classList.add("correct");
          else if (optionIndex === chosen) option.classList.add("incorrect");
        });
        const explanation = active.querySelector(".answer-explanation");
        explanation.hidden = false;
        explanation.innerHTML = `<strong>${correct ? "Isso mesmo!" : "Quase lá."}</strong> ${item.why}`;
        const next = document.createElement("button");
        next.className = "button button-primary quiz-next";
        next.type = "button";
        next.textContent = index === questions.length - 1 ? "Ver resultado" : "Próxima questão →";
        next.addEventListener("click", () => {
          index++;
          if (index >= questions.length) showResult();
          else showQuestion();
        });
        explanation.after(next);
      });
    });
  };
  const showResult = () => {
    const percent = Math.round((score / questions.length) * 100);
    const message = percent === 100 ? "Mandou muito bem!" : percent >= 60 ? "Bom trabalho! Continue assim." : "Cada tentativa ajuda você a aprender.";
    active.innerHTML = `<div class="quiz-result"><div class="result-score">${score}/${questions.length}</div><h4>${message}</h4><p>Você acertou ${score} de ${questions.length} questões (${percent}%).</p><button class="button button-primary" id="redo-quiz" type="button">Refazer quiz ↻</button></div>`;
    active.querySelector("#redo-quiz").addEventListener("click", resetQuiz);
  };
  showQuestion();
}

function resetQuiz() {
  const active = document.querySelector("#quiz-active");
  active.hidden = true;
  active.innerHTML = "";
  document.querySelector(".quiz-card-head").hidden = false;
  document.querySelector("#quiz-subject").hidden = false;
  document.querySelector("#quiz-card label").hidden = false;
  document.querySelector("#start-quiz").hidden = false;
  document.querySelector("#quiz-meta").hidden = false;
}

function showFact() {
  const fact = facts[Math.floor(Math.random() * facts.length)];
  document.querySelector("#fact-content").innerHTML = `<h3>${fact.title}</h3><p>${fact.text}</p><span class="fact-category">${fact.topic}</span>`;
}

let flashIndex = 0;
let flashFlipped = false;
function renderFlashcard() {
  const card = flashcards[flashIndex];
  document.querySelector("#flashcard-tag").textContent = `${card.topic} · ${flashIndex + 1}/${flashcards.length}`;
  document.querySelector("#flashcard-text").textContent = flashFlipped ? card.a : card.q;
  document.querySelector("#flashcard-hint").innerHTML = flashFlipped ? "Toque para ver a pergunta <span aria-hidden=\"true\">↻</span>" : "Toque para revelar a resposta <span aria-hidden=\"true\">↻</span>";
  document.querySelector("#flash-progress").textContent = `${flashIndex + 1} de ${flashcards.length}`;
  document.querySelector("#flashcard").classList.toggle("is-flipped", flashFlipped);
  document.querySelector("#flashcard").setAttribute("aria-label", `${card.topic}. ${flashFlipped ? "Resposta" : "Pergunta"}: ${flashFlipped ? card.a : card.q}. Ative para ${flashFlipped ? "ver a pergunta" : "revelar a resposta"}.`);
}

function renderGlossary(query = "") {
  const normalized = query.trim().toLocaleLowerCase("pt-BR");
  const matches = glossary.filter(([term, definition]) => `${term} ${definition}`.toLocaleLowerCase("pt-BR").includes(normalized));
  const list = document.querySelector("#glossary-list");
  list.innerHTML = matches.length
    ? matches.map(([term, definition]) => `<div class="glossary-item"><strong>${term}</strong><p>${definition}</p></div>`).join("")
    : `<p class="glossary-empty">Nenhum termo encontrado. Tente outra busca.</p>`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2300);
}

renderTopics();
renderQuizOptions();
renderGlossary();
showFact();
renderFlashcard();
document.querySelector("#copyright-year").textContent = new Date().getFullYear();

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-topic]");
  if (target) openTopic(target.dataset.topic);
});
document.querySelector("#start-quiz").addEventListener("click", startQuiz);
document.querySelector("#new-fact").addEventListener("click", showFact);
document.querySelector("#flashcard").addEventListener("click", () => {
  flashFlipped = !flashFlipped;
  renderFlashcard();
});
document.querySelector("#flashcard").addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    flashFlipped = !flashFlipped;
    renderFlashcard();
  }
});
document.querySelector("#flash-prev").addEventListener("click", () => {
  flashIndex = (flashIndex - 1 + flashcards.length) % flashcards.length;
  flashFlipped = false;
  renderFlashcard();
});
document.querySelector("#flash-next").addEventListener("click", () => {
  flashIndex = (flashIndex + 1) % flashcards.length;
  flashFlipped = false;
  renderFlashcard();
});
document.querySelector("#glossary-search").addEventListener("input", (event) => renderGlossary(event.target.value));
document.querySelector(".dialog-close").addEventListener("click", () => topicDialog.close());
topicDialog.addEventListener("click", (event) => {
  if (event.target === topicDialog) topicDialog.close();
});

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
  primaryNav.classList.toggle("is-open", !isOpen);
});
primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    primaryNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
  }
});
