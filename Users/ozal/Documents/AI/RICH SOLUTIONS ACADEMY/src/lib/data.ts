export const coursesData = [
    {
        title: "Curso de Inglês Online (Site e Aplicativo)",
        description: "Aprenda no seu ritmo com acesso 24h a vídeo-aulas gravadas, PDFs, exercícios interativos, listenings, readings e atividades de writing. Plataforma moderna e fácil de usar, disponível no computador e celular. Ideal para quem busca flexibilidade total.",
        benefits: [
            "Flexibilidade total de horários",
            "Acesso 24/7 ao conteúdo",
            "Exercícios interativos",
            "Aprendizagem no seu ritmo"
        ],
        imageUrl: "https://placehold.co/600x400.png",
        aiHint: "online class"
    },
    {
        title: "Curso de Inglês Online ao Vivo (via Zoom)",
        description: "Aulas em tempo real com professor, interação direta e prática de speaking, listening, reading e writing. Ideal para quem prefere acompanhamento imediato e um ambiente mais dinâmico.",
        benefits: [
            "Interação em tempo real com professor",
            "Prática de conversação",
            "Feedback imediato",
            "Ambiente dinâmico"
        ],
        imageUrl: "https://placehold.co/600x400.png",
        aiHint: "video conference"
    },
    {
        title: "Curso Presencial",
        description: "Aprenda inglês em sala de aula com professores qualificados, atividades práticas e interação social. Perfeito para quem quer motivação presencial e networking com outros alunos.",
        benefits: [
            "Ambiente de sala de aula",
            "Interação social com outros alunos",
            "Networking",
            "Aulas práticas e motivadoras"
        ],
        imageUrl: "https://placehold.co/600x400.png",
        aiHint: "classroom students"
    },
    {
        title: "Curso ao Domicílio",
        description: "Professores vão até sua casa ou local de preferência para aulas personalizadas. Flexibilidade de horários e foco nas suas necessidades específicas.",
        benefits: [
            "Comodidade e conforto",
            "Aulas 100% personalizadas",
            "Horários flexíveis",
            "Foco total nas suas necessidades"
        ],
        imageUrl: "https://placehold.co/600x400.png",
        aiHint: "home tutoring"
    },
    {
        title: "Curso para Crianças",
        description: "Metodologia lúdica e interativa que estimula o aprendizado de inglês desde cedo. Jogos, músicas, histórias e atividades criativas para crianças dos 5 aos 12 anos.",
        benefits: [
            "Metodologia lúdica e divertida",
            "Aprendizado desde cedo",
            "Atividades criativas",
            "Aulas interativas"
        ],
        imageUrl: "https://placehold.co/600x400.png",
        aiHint: "kids learning"
    },
    {
        title: "Curso para Empresas",
        description: "Programas de inglês corporativo adaptados à área de atuação da sua empresa. Melhore a comunicação internacional e a produtividade da sua equipe.",
        benefits: [
            "Foco em comunicação corporativa",
            "Plano de estudo adaptado",
            "Aumento da produtividade",
            "Professores qualificados"
        ],
        imageUrl: "https://placehold.co/600x400.png",
        aiHint: "business meeting"
    },
    {
        title: "Curso de Inglês para Fins Específicos (Inglês Técnico)",
        description: "Inglês direcionado a áreas como tecnologia, saúde, engenharia, aviação, hotelaria e mais. Vocabulário e prática voltados para necessidades profissionais específicas.",
        benefits: [
            "Vocabulário técnico específico",
            "Foco em necessidades profissionais",
            "Material especializado",
            "Preparação para o mercado de trabalho"
        ],
        imageUrl: "https://placehold.co/600x400.png",
        aiHint: "technical drawing"
    },
];

export const pricingData = [
    {
        name: "Inglês Online (via Zoom)",
        modalities: ["Online"],
        description: "Perfeito para quem busca flexibilidade e aulas de qualquer lugar. Aulas via Zoom com professores dedicados.",
        duration: "1h por aula, 4 aulas/semana",
        levels: "4 módulos, 3 meses cada",
        taxa: "5.000 Kz",
        mensalidade: "15.000 Kz (20.000 Kz para crianças)",
        horarios: "8h às 21h",
        benefits: ["Material de apoio incluso", "Certificado", "Acompanhamento semanal"],
    },
    {
        name: "Inglês Presencial",
        modalities: ["Presencial"],
        description: "Aprenda em um ambiente de sala de aula interativo, com contato direto com professores e colegas.",
        duration: "3 aulas/semana, 1h cada",
        levels: "4 módulos, 3 meses cada",
        taxa: "5.000 Kz (Taxa de Inscrição + Material)",
        mensalidade: "25.000 Kz",
        horarios: "9h–10h | 15h–16h | 18h–19h (Seg, Ter, Qui); Sábados: 9h–12h",
        benefits: ["Material de apoio incluso", "Certificado", "Acompanhamento semanal", "Experiência em sala de aula"],
    },
    {
        name: "Inglês ao Domicílio",
        modalities: ["Ao Domicílio"],
        description: "Conforto e comodidade de ter um professor particular no conforto da sua casa ou local de preferência.",
        duration: "3 aulas/semana, 1h cada",
        levels: "4 módulos, 3 meses cada",
        mensalidade: "75.000 Kz",
        taxa: null,
        horarios: "A combinar",
        benefits: ["Aulas 1:1 personalizadas", "Flexibilidade de horário", "Foco total do professor"],
    },
    {
        name: "Inglês Intensivo/Particular",
        modalities: ["Online", "Presencial", "Ao Domicílio"],
        description: "Acelere seu aprendizado com aulas particulares intensivas, focadas nos seus objetivos.",
        details: [
            { modalidade: "Online", mensalidade: "45.000 Kz/mês", duration: "3–6 meses", carga: "1h30/aula, 4 aulas/semana" },
            { modalidade: "Presencial", mensalidade: "60.000 Kz/mês", duration: "3–6 meses", carga: "2h/aula, 4 aulas/semana" },
            { modalidade: "Ao Domicílio", mensalidade: "90.000 Kz/mês", duration: "3–6 meses", carga: "2h30/aula, 4 aulas/semana" },
        ],
        benefits: ["Aceleração do aprendizado", "Currículo 100% personalizado", "Foco total do professor"],
    },
    {
        name: "Inglês para Fins Específicos",
        modalities: ["Online", "Presencial", "Ao Domicílio"],
        description: "Cursos técnicos e especializados, como inglês para negócios, aviação, medicina, etc.",
        details: [
            { modalidade: "Online", mensalidade: "60.000 Kz/mês", duration: "3 meses", carga: "1h30/aula, 4 aulas/semana" },
            { modalidade: "Presencial", mensalidade: "90.000 Kz/mês", duration: "3 meses", carga: "2h/aula, 4 aulas/semana" },
            { modalidade: "Ao Domicílio", mensalidade: "120.000 Kz/mês", duration: "3 meses", carga: "2h30/aula, 4 aulas/semana" },
        ],
        benefits: ["Vocabulário técnico específico", "Foco em necessidades profissionais", "Material especializado"],
    },
    {
        name: "Inglês para Empresas",
        modalities: ["Online", "Presencial", "Ao Domicílio"],
        description: "Treinamento de inglês para equipes, com foco em comunicação corporativa e negócios.",
        details: [
            { modalidade: "Online", mensalidade: "50.000 Kz/formando", duration: "3–6 meses", carga: "1h30/aula, 4 aulas/semana" },
            { modalidade: "Presencial", mensalidade: "60.000 Kz/formando", duration: "3–6 meses", carga: "1h30/aula, 4 aulas/semana" },
            { modalidade: "Ao Domicílio (local da empresa)", mensalidade: "75.000 Kz/formando", duration: "3–6 meses", carga: "1h30/aula, 4 aulas/semana" },
        ],
        benefits: ["Plano de estudo adaptado à empresa", "Melhora na comunicação interna", "Professores qualificados"],
    },
];

export const levelTestQuestions = [
    { question: "I ________________ from France.", options: ["is", "are", "am", "be"], correctAnswerIndex: 2 },
    { question: "This is my friend. _____________ name is Peter.", options: ["Her", "Our", "Yours", "His"], correctAnswerIndex: 3 },
    { question: "Mike is ______________.", options: ["my sister's friend", "friend my sister", "friend from my sister", "my sister friend’s"], correctAnswerIndex: 0 },
    { question: "My brother is ______________ artist.", options: ["the", "an", "a", "___"], correctAnswerIndex: 1 },
    { question: "_______________ 20 desks in the classroom.", options: ["This is", "There is", "They are", "There are"], correctAnswerIndex: 3 },
    { question: "Paul ________________ romantic films.", options: ["likes not", "don’t like", "doesn’t like", "isn’t likes"], correctAnswerIndex: 2 },
    { question: "Sorry, I can’t talk. I _____________ right now.", options: ["driving", "‘m driving", "drives", "drive"], correctAnswerIndex: 1 },
    { question: "She _________________ at school last week", options: ["didn't be", "weren’t", "wasn’t", "isn’t"], correctAnswerIndex: 2 },
    { question: "I _________________ the film last night.", options: ["like", "likes", "liking", "liked"], correctAnswerIndex: 3 },
    { question: "__________________ a piece of cake? No, thank you.", options: ["Do you like", "Would you like", "Want you", "Are you like"], correctAnswerIndex: 1 },
    { question: "The living room is ___________________ than the bedroom.", options: ["more big", "more bigger", "biggest", "bigger"], correctAnswerIndex: 3 },
    { question: "The car is very old. We’re going ____________________ a new car soon.", options: ["to buy", "buying", "to will buy", "buy"], correctAnswerIndex: 0 },
    { question: "Jane is a vegetarian. She ____________________ meat.", options: ["sometimes eats", "never eats", "often eats", "usually eats"], correctAnswerIndex: 1 },
    { question: "There aren’t ________________ buses late in the evening.", options: ["some", "any", "no", "a"], correctAnswerIndex: 1 },
    { question: "The car park is _________________ to the restaurant.", options: ["next", "opposite", "behind", "in front"], correctAnswerIndex: 0 },
    { question: "Sue ________________ shopping every day", options: ["is going", "go", "going", "goes"], correctAnswerIndex: 3 },
    { question: "They _________________ in the park when it started to rain heavily.", options: ["walked", "were walking", "were walk", "are walking"], correctAnswerIndex: 1 },
    { question: "________________ seen fireworks before?", options: ["Did you ever", "Are you ever", "Have you ever", "Do you ever"], correctAnswerIndex: 2 },
    { question: "We’ve been friends ____________________ many years.", options: ["since", "from", "during", "for"], correctAnswerIndex: 3 },
    { question: "You _________________ pay for the tickets. They’re free.", options: ["have to", "don’t have", "don’t need to", "doesn’t have to"], correctAnswerIndex: 2 },
    { question: "Jeff was ill last week and he _________________ go out.", options: ["needn't", "can't", "mustn’t", "couldn’t"], correctAnswerIndex: 3 },
    { question: "These are the photos ________________ I took on holiday.", options: ["which", "who", "what", "where"], correctAnswerIndex: 0 },
    { question: "We’ll stay at home if it _______________ this afternoon.", options: ["raining", "rains", "will rain", "rain"], correctAnswerIndex: 1 },
    { question: "He doesn’t smoke now, but he __________________ a lot when he was young.", options: ["has smoked", "smokes", "used to smoke", "was smoked"], correctAnswerIndex: 2 },
    { question: "Mark plays football ___________________ anyone else I know.", options: ["more good than", "as better as", "best than", "better than"], correctAnswerIndex: 3 },
    { question: "I promise I __________________ you as soon as I’ve finished this cleaning.", options: ["will help", "am helping", "going to help", "have helped"], correctAnswerIndex: 0 },
    { question: "This town ___________________ by lots of tourists during the summer.", options: ["visits", "visited", "is visiting", "is visited"], correctAnswerIndex: 3 },
    { question: "He said that his friends ____________ to speak to him after they lost the football match.", options: ["not want", "weren't", "didn't want", "aren't wanting"], correctAnswerIndex: 2 },
    { question: "How about _________________ to the cinema tonight?", options: ["going", "go", "to go", "for going"], correctAnswerIndex: 0 },
    { question: "Excuse me, can you ___________________ me the way to the station, please?", options: ["give", "take", "tell", "say"], correctAnswerIndex: 2 },
    { question: "I wasn’t interested in the performance very much. ________________.", options: ["I didn’t, too.", "Neither was I.", "Nor I did.", "So I wasn’t."], correctAnswerIndex: 1 },
    { question: "Take a warm coat, _______________ you might get very cold outside.", options: ["otherwise", "in case", "so that", "in order to"], correctAnswerIndex: 0 },
    { question: "__________________ this great book and I can’t wait to see how it ends.", options: ["I don’t read", "I’ve read", "I’ve been reading", "I read"], correctAnswerIndex: 2 },
    { question: "What I like more than anything else ___________________ at weekends.", options: ["playing golf", "to play golf", "is playing golf", "is play golf"], correctAnswerIndex: 2 },
    { question: "She ________________ for her cat for two days when she finally found it in the garage.", options: ["looked", "had been looked", "had been looking", "were looking"], correctAnswerIndex: 2 },
    { question: "We won’t catch the plane _________________ we leave home now! Please hurry up!", options: ["if", "providing that", "except", "unless"], correctAnswerIndex: 3 },
    { question: "If I hadn’t replied to your email, I___________________ here with you now.", options: ["can’t be", "wouldn’t be", "won’t be", "haven’t been"], correctAnswerIndex: 1 },
    { question: "Do you think you ___________________ with my mobile phone soon? I need to make a call.", options: ["finish", "are finishing", "will have finished", "are finished"], correctAnswerIndex: 2 },
    { question: "I don’t remember mentioning __________________ dinner together tonight.", options: ["go for", "you going to", "to go for", "going for"], correctAnswerIndex: 3 },
    { question: "Was it Captain Cook ______________ New Zealand?", options: ["who discovered", "discovered", "that discover", "who was discovering"], correctAnswerIndex: 0 },
    { question: "You may not like the cold weather here, but you’ll have to ________________, I’m afraid.", options: ["tell it off", "sort itself out", "put up with it", "put it off"], correctAnswerIndex: 2 },
    { question: "It’s cold so you should __________________ on a warm jacket.", options: ["put", "wear", "dress", "take"], correctAnswerIndex: 0 },
    { question: "Paul will look ______________ our dogs while we’re on holiday.", options: ["at", "for", "into", "after"], correctAnswerIndex: 3 },
    { question: "She ___________________ a lot of her free time reading.", options: ["does", "spends", "has", "makes"], correctAnswerIndex: 1 },
    { question: "Hello, this is Simon. Could I ___________________ to Jane, please?", options: ["say", "tell", "call", "speak"], correctAnswerIndex: 3 },
    { question: "They’re coming to our house ___________________ Saturday.", options: ["in", "at", "on", "with"], correctAnswerIndex: 2 },
    { question: "I think it’s very easy to ___________ debt these days.", options: ["go into", "become", "go down to", "get into"], correctAnswerIndex: 3 },
    { question: "Come on! Quick! Let’s get _____________!", options: ["highlight", "cracking", "massive", "with immediate effect"], correctAnswerIndex: 1 },
    { question: "I phoned her ____________ I heard the news.", options: ["minute", "during", "by the time", "the moment"], correctAnswerIndex: 3 },
    { question: "I feel very ____________. I’m going to go to bed!", options: ["nap", "asleep", "sleepy", "sleeper"], correctAnswerIndex: 2 }
];

export const faqData = [
    {
        q: "O que acontece depois do teste?",
        a: "Após o teste, você receberá sua pontuação e o nível de inglês correspondente. Com base nesse resultado, você pode explorar os cursos que melhor se adequam ao seu nível e começar sua jornada de aprendizado conosco."
    },
    {
        q: "Posso refazer o teste?",
        a: "Sim, você pode refazer o teste quantas vezes quiser. Recomendamos que você faça o teste para se familiarizar com o nosso formato e depois se esforce para melhorar a sua pontuação e subir de nível."
    },
    {
        q: "Preciso pagar para fazer o teste?",
        a: "Não, o teste de nível é 100% gratuito e não exige nenhum tipo de inscrição prévia. É uma ferramenta para te ajudar a se orientar em sua jornada de aprendizado de inglês."
    },
    {
        q: "O resultado é preciso?",
        a: "O teste fornece uma boa estimativa do seu nível de inglês. No entanto, o seu desempenho real pode ser mais preciso após conversar com um dos nossos professores. Para obter uma avaliação completa, recomendamos que você explore os nossos cursos."
    }
];

export const dashboardData = {
    studentInfo: {
        plan: 'Online ao Vivo (via Zoom)',
        level: 'Intermediate',
        startDate: '25/07/2024',
    },
    quickLinks: {
        schedule: '/path-to-schedule.pdf',
        whatsapp: 'https://chat.whatsapp.com/group-link',
        liveClasses: 'https://zoom.us/j/meeting-id',
    },
    supportMaterials: [
        { title: 'Vocabulário - Aula 1', link: '/materials/vocab-1.pdf' },
        { title: 'Exercícios Básicos - Unidade 1', link: '/materials/exercises-1.pdf' },
        { title: 'Lista de Frases Comuns', link: '/materials/common-phrases.pdf' },
    ],
    paymentHistory: [
        { id: 1, month: 'Julho 2024', dueDate: '10/07/2024', status: 'Pago' },
        { id: 2, month: 'Agosto 2024', dueDate: '10/08/2024', status: 'Pendente' },
    ]
};
