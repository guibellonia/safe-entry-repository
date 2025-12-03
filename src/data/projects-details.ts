export type ProjectDetails = {
  tecnologias: string[];
  brainstorming: string[];
  planejamento: string[];
  processo: string[];
  entrega: string;
  achievements: string[];
};

export const projectsDetails: Record<string, ProjectDetails> = {
  "safe-entry": {
    tecnologias: [
      "React Native",
      "Expo",
      "C#",
      "Supabase",
      "MongoDB",
      "Azure",
    ],
    brainstorming: [
      "Identificamos que os métodos tradicionais de controle de acesso (registros manuais, autorizações verbais) são ineficientes, suscetíveis a falhas e fraudes.",
      "O problema central é a dificuldade na auditoria, falta de rastreabilidade em tempo real e a burocracia do processo.",
      "A questão norteadora foi: 'Como garantir um controle de entrada que seja rápido, seguro e fácil de gerenciar para moradores e porteiros?'",
      "A solução proposta foi o 'Safe Entry', um sistema SaaS que utiliza QR Codes para autorização de visitantes, permitindo um controle mais ágil e seguro.",
    ],
    planejamento: [
      "Objetivo Geral: Desenvolver um sistema SaaS para controle de acesso, permitindo que moradores autorizem visitantes via QR Codes com validade configurável e revogação instantânea.",
      "Objetivos Específicos: Implementar cadastro e autenticação, geração e validação de QR Codes, histórico de acessos para auditoria e uma interface intuitiva (web e mobile).",
      "A metodologia seguiu uma abordagem ágil (Scrum), com gerenciamento de tarefas no Trello.",
      "Definimos como local de validação o 'Condomínio Terra Nova', com participação de moradores e porteiros.",
    ],
    processo: [
      "Backend desenvolvido em C# e frontend em React Native com Expo. O projeto também utilizou NextJS e banco de dados Postgres.",
      "O design de interface foi criado no Figma, e o código-fonte versionado no GitHub.",
      "Utilizamos Azure Devops para o pipeline de CI/CD e metodologias ágeis (Scrum) para gerenciamento.",
      "O desenvolvimento focou em pilares teóricos: Segurança da Informação (criptografia, logs), Usabilidade (interfaces intuitivas) e Escalabilidade (modelo SaaS).",
    ],
    entrega:
      "O desenvolvimento resultou em uma solução funcional, intuitiva e segura, atendendo plenamente aos objetivos. Foram entregues todas as telas principais, incluindo Login, Home (com leitor QR e listagem de convites), Cadastro de Morador, Histórico de acessos para auditoria e o fluxo completo de criação e visualização de convites. A validação com usuários reais demonstrou a viabilidade e eficácia da proposta.",
    achievements: ["1º lugar na ExpoTech (categoria soluções para cidades)"],
  },
  "fazendata": {
    tecnologias: ["React Native", "Expo", "NestJS", "Supabase"],
    brainstorming: [
      "Identificamos uma carência de soluções eficientes e intuitivas para o registro e acompanhamento de gado. Muitos sistemas existentes não têm interface funcional ou persistência e confiabilidade de dados.",
      "O problema central é a falta de ferramentas práticas que integrem persistência de dados com sincronização, algo crucial em ambientes com conectividade limitada como fazendas.",
      "Embora a tecnologia NFC seja utilizada, as soluções existentes são 'pouco amigáveis'. Nosso foco foi preencher essa lacuna.",
      "Definimos o escopo da 'ficha digital': vacinas (aplicadas e futuras), peso, pais, raça, dieta e doenças recentes.",
    ],
    planejamento: [
      "Objetivo Geral: Desenvolver um app móvel com NFC para gerenciar informações de animais, garantindo persistência offline e sincronização automática.",
      "Objetivos Específicos: Implementar leitura/gravação NFC e criar mecanismo de sincronização automática.",
      "A gestão do projeto foi feita com Trello, organizando a divisão de tarefas. O design da interface foi criado e validado no Figma.",
      "Produto Esperado: Um aplicativo móvel capaz de operar e sincronizar com um banco de dados remoto.",
    ],
    processo: [
      "Backend construído com NestJS (API) e Supabase (BaaS, DB PostgreSQL), com deploy contínuo na Onrender.",
      "Frontend desenvolvido em React Native, utilizando Expo 51 para gerenciar o ciclo de vida do app e Styled-Components para a estilização.",
      "O fluxo iniciou com a prototipagem de alta fidelidade no Figma, seguida pela organização de sprints e tarefas no Trello.",
      "Implementamos a funcionalidade de leitura NFC para gravar e recuperar dados, garantindo a persistência mesmo offline.",
    ],
    entrega:
      "Entregamos um aplicativo móvel funcional que atendeu a todos os objetivos propostos. As telas desenvolvidas incluem Login, Home, visualização de Fazenda e o Modal de Leitor NFC. Como próximos passos, planejamos refatorar o código para otimizar a arquitetura e adicionar novas funcionalidades.",
    achievements: ["1º lugar na ExpoTech (categoria agritech)"],
  },
  "remedin": {
    tecnologias: ["React Native", "Expo", "C#", "Supabase", "Azure"],
    brainstorming: [
      "Identificamos que muitas pessoas têm dificuldade em gerenciar suas medicações, esquecendo horários, doses e até mesmo quais remédios estão tomando.",
      "O problema central é a falta de uma solução prática e intuitiva que ajude no controle de medicações, especialmente para pessoas que precisam tomar múltiplos medicamentos em horários diferentes.",
      "A questão norteadora foi: 'Como criar uma solução que facilite o gerenciamento de medicações e aumente a adesão ao tratamento?'",
      "A solução proposta foi o 'Remedin', um aplicativo mobile que permite cadastrar medicações, definir horários, receber lembretes e acompanhar o histórico de uso.",
    ],
    planejamento: [
      "Objetivo Geral: Desenvolver um aplicativo mobile para gerenciamento de medicações que facilite o controle de horários, doses e histórico de uso.",
      "Objetivos Específicos: Implementar cadastro de medicações, sistema de lembretes, histórico de uso e interface intuitiva para facilitar a adesão ao tratamento.",
      "A metodologia seguiu uma abordagem ágil (Scrum), com validação inicial no Startup Weekend, onde o projeto foi apresentado e validado por 96% dos participantes.",
      "O projeto foi desenvolvido com foco em usabilidade e acessibilidade, garantindo que pessoas de todas as idades possam utilizar o aplicativo facilmente.",
    ],
    processo: [
      "Backend desenvolvido em C# e frontend em React Native com Expo. O projeto utilizou Supabase como banco de dados e Azure para hospedagem e serviços em nuvem.",
      "O design de interface foi criado no Figma, priorizando a usabilidade e a experiência do usuário, com foco em tornar o gerenciamento de medicações o mais simples possível.",
      "Implementamos sistema de notificações push para lembretes de medicações, garantindo que os usuários sejam alertados nos horários corretos.",
      "O desenvolvimento focou em pilares teóricos: Usabilidade (interface intuitiva e acessível), Confiabilidade (dados seguros e sincronizados) e Engajamento (lembretes e histórico para aumentar adesão ao tratamento).",
    ],
    entrega:
      "O desenvolvimento resultou em um aplicativo mobile funcional e validado que atendeu plenamente aos objetivos. Foram entregues todas as funcionalidades principais, incluindo cadastro de medicações, sistema de lembretes personalizáveis, histórico completo de uso, interface intuitiva e sincronização de dados em nuvem. A validação no Startup Weekend demonstrou a viabilidade e aceitação da proposta, com 96% de aprovação dos participantes.",
    achievements: [
      "2º lugar no Startup Weekend (validação com 96% de aprovação)",
      "1º lugar na ExpoTech",
    ],
  },
};

