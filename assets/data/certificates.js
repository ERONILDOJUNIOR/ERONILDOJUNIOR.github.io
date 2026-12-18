/*
 * ============================================================
 *  CERTIFICADOS — como adicionar um novo
 * ============================================================
 *  1. Salve a imagem (.jpg/.png) ou o PDF do certificado em
 *     assets/img/portfolio/  (pode criar subpastas, ex.: "Certificação Alura/IA").
 *  2. Adicione um item na lista certificate do grupo certo abaixo:
 *
 *       { title: "Nome do curso", file: "Certificação Alura/IA/arquivo.jpg", year: 2027 },
 *
 *     - file é o caminho a partir de assets/img/portfolio/
 *     - year e hours são opcionais
 *  3. Para uma nova plataforma ou trilha, copie um bloco { group: ... } inteiro.
 *
 *  Os filtros (Todos / DIO / Alura / ...) e os contadores são gerados
 *  automaticamente a partir do campo issuer.
 * ============================================================
 */
window.CERTIFICATES = [
  /* ---------------------------- DIO ---------------------------- */
  {
    group: "Java Developer Program",
    issuer: "DIO",
    description: "Seven-module program covering the Java platform, OOP, data structures, build tooling, Spring and code quality.",
    featured: { title: "Java Developer: Program Certificate", file: "Certificação DIO/Formação Java Developer - DIO - Eronildo Júnior.jpg" },
    items: [
      { title: "Fundamentals of the Java Platform", file: "Certificação DIO/Fundamentos da Plataforma Java - DIO - Eronildo Júnior_page-0001.jpg", module: true },
      { title: "Introduction to the Java Platform", file: "Certificação DIO/Fundamentos da Plataforma Java/Introdução à Plataforma Java - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Java Development Environment", file: "Certificação DIO/Fundamentos da Plataforma Java/Ambiente de Desenvolvimento Java - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Learning Java Syntax", file: "Certificação DIO/Fundamentos da Plataforma Java/Aprendendo a Sintaxe Java - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Simulating a Bank Account", file: "Certificação DIO/Fundamentos da Plataforma Java/Simulando Uma Conta Bancaria - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Supplementary Materials: Java Fundamentals", file: "Certificação DIO/Fundamentos da Plataforma Java/Materiais Complementares - Fundamentos de Java - DIO - Eronildo Júnior_page-0001.jpg" },

      { title: "Scope and Control Structures in Java", file: "Certificação DIO/Escopo e Estruturas de Controle em Java - DIO - Eronildo Júnior_page-0001.jpg", module: true },
      { title: "Introduction and Conditional Structures in Java", file: "Certificação DIO/Escopo e Estruturas de Controle em Java/Introdução e Estruturas Condicionais com Java - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Loop Structures in Java", file: "Certificação DIO/Escopo e Estruturas de Controle em Java/Estruturas de Repetição em Java - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Java and Exception Handling", file: "Certificação DIO/Escopo e Estruturas de Controle em Java/Java e Tratamento de Exceções - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Building a Small System", file: "Certificação DIO/Escopo e Estruturas de Controle em Java/Criando um Pequeno Sistema - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Supplementary Materials: Control Flow", file: "Certificação DIO/Escopo e Estruturas de Controle em Java/Materiais Complementares - Controle de Fluxo - DIO - Eronildo Júnior_page-0001.jpg" },

      { title: "Object-Oriented Programming in Java", file: "Certificação DIO/Programação Orientada a Objetos em Java - DIO - Eronildo Júnior_page-0001.jpg", module: true },
      { title: "Fundamentals of OOP with Java", file: "Certificação DIO/Programação Orientada a Objetos em Java/Fundamentos da Programação Orientada a Objetos com Java - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Pillars of OOP in Java", file: "Certificação DIO/Programação Orientada a Objetos em Java/Pilares da Programação Orientada a Objetos em Java - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "UML Class Diagram: iPhone", file: "Certificação DIO/Programação Orientada a Objetos em Java/Diagramaa de Classe UML - Iphone - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Building a Digital Bank with Java and OOP", file: "Certificação DIO/Programação Orientada a Objetos em Java/Criando um Banco Digital com Java e Orientação a Objetos - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Supplementary Materials: OOP in Java", file: "Certificação DIO/Programação Orientada a Objetos em Java/Materiais Complementares POO - DIO.jpg" },

      { title: "Data Structures and Streams API in Java", file: "Certificação DIO/Estruturas de Dados e API de Streams em Java - DIO - Eronildo Júnior_page-0001.jpg", module: true },
      { title: "Data Structures in Java: Introduction", file: "Certificação DIO/Estrutura de Dados e API de Streams em Java/Estrutura de Dados em Java - Introdução - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Data Structures in Java: Lists", file: "Certificação DIO/Estrutura de Dados e API de Streams em Java/Estrutura de Dados em Java - Listas - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Data Structures in Java: Stacks and Queues", file: "Certificação DIO/Estrutura de Dados e API de Streams em Java/Estrutura de Dados em Java - Pilhas e Filas - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Data Structures in Java: Trees", file: "Certificação DIO/Estrutura de Dados e API de Streams em Java/Estrutura de Dados em Java - Árvores- DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Data Structures in Java: Main Implementations", file: "Certificação DIO/Estrutura de Dados e API de Streams em Java/Estrutura de Dados em Java - Principais Implementações - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Working with Collections in Java", file: "Certificação DIO/Estrutura de Dados e API de Streams em Java/Trabalhando com Collections em Java - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Abstracting a Bootcamp Using OOP in Java", file: "Certificação DIO/Estrutura de Dados e API de Streams em Java/Abstraindo um bootcamp com OO - DIO.jpg" },

      { title: "Dependency Management and Build in Java Projects", file: "Certificação DIO/Gerenciamento de Dependências e Build em Projetos Java - DIO - Eronildo Júnior_page-0001.jpg", module: true },
      { title: "Dependency Management and Build with Maven", file: "Certificação DIO/Gerenciamento de Dependências e Build em Java/Gerenciamento de Dependências e build em Java com Maven - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Java Projects with Gradle", file: "Certificação DIO/Gerenciamento de Dependências e Build em Java/Projetos Java com Gradle - DIO - Eronildo Júnior_page-0001.jpg" },

      { title: "Getting to Know the Spring Framework", file: "Certificação DIO/Conhecendo o Spring Framework - DIO - Eronildo Júnior_page-0001.jpg", module: true },
      { title: "Spring Framework Immersion with Spring Boot", file: "Certificação DIO/Conhecendo o Spring Framework/Imersão no Spring Framework com Spring Boot - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Spring Data JPA in Practice", file: "Certificação DIO/Conhecendo o Spring Framework/Conhecendo Spring Data JPA na Prática com Java - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Documented REST API with Spring Web and Swagger", file: "Certificação DIO/Conhecendo o Spring Framework/Criando uma API REST Documentada com Spring Web e Swagger - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Securing a REST API with Spring Security", file: "Certificação DIO/Conhecendo o Spring Framework/Adicionando Segurança a uma API RET com Spring Security - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Design Patterns in Practice with Java", file: "Certificação DIO/Conhecendo o Spring Framework/Explorando Padrões de Projeto na Prática com Java - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Java Developer Program Assessment", file: "Certificação DIO/Conhecendo o Spring Framework/Avalie a Formação Java Developer - DIO - Eronildo Júnior_page-0001.jpg" },

      { title: "Code Quality and Best Practices with Java", file: "Certificação DIO/Qualidade de Código e Boas Práticas com Java - DIO - Eronildo Júnior_page-0001.jpg", module: true },
      { title: "Introduction to Software Testing", file: "Certificação DIO/Qualidade de Software e Boas Práticas com Java/Introduçãao a Testes de Software - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Unit Testing with JUnit", file: "Certificação DIO/Qualidade de Software e Boas Práticas com Java/Testes Unitários com JUnit - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Writing Tests with Mockito", file: "Certificação DIO/Qualidade de Software e Boas Práticas com Java/Desenvolvendo Testes Utilizando Mockito - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Debugging Java", file: "Certificação DIO/Qualidade de Software e Boas Práticas com Java/Debugging Java - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "S.O.L.I.D. with Java", file: "Certificação DIO/Qualidade de Software e Boas Práticas com Java/Aprend Sobre S.O.L.I.D. com Java - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Exception Handling in Java", file: "Certificação DIO/Qualidade de Software e Boas Práticas com Java/Tratamento de Exceções em Java - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "File Input and Output in Java", file: "Certificação DIO/Qualidade de Software e Boas Práticas com Java/Entrada e Saída de Arquivos em Java - DIO - Eronildo Júnior_page-0001.jpg" },
      { title: "Main Internet Communication Protocols", file: "Certificação DIO/Qualidade de Software e Boas Práticas com Java/Principais Protocolos de Comunicação da Internet - DIO - Eronildo Júnior_page-0001.jpg" }
    ]
  },

  /* ---------------------------- ALURA ---------------------------- */
  {
    group: "Front-end",
    issuer: "Alura",
    items: [
      { title: "HTML5 and CSS3: Part 1: Building a Web Page", file: "Certificação Alura/front-end/Curso HTML5 e CSS3 parte 1_ crie uma página da Web - Alura.jpg" },
      { title: "HTML5 and CSS3: Part 2: Positioning, Lists and Navigation", file: "Certificação Alura/front-end/Curso HTML5 e CSS3 parte 2_ posicionamento, listas e navegação - Alura.jpg" },
      { title: "HTML5 and CSS3: Part 3: Forms and Tables", file: "Certificação Alura/front-end/Curso HTML5 e CSS3 parte 3_ trabalhando com formulários e tabelas - Alura.jpg" },
      { title: "HTML5 and CSS3: Part 4: Advanced CSS", file: "Certificação Alura/front-end/Curso HTML5 e CSS3 parte 4_ avançando no CSS - Alura.jpg" }
    ]
  },
  {
    group: "Programming Logic",
    issuer: "Alura",
    items: [
      { title: "JavaScript and HTML: Build a Game and Practice Programming Logic", file: "Certificação Alura/Programing/Curso JavaScript e HTML_ desenvolva um jogo e pratique lógica de programação - Alura.jpg" },
      { title: "JavaScript and HTML: Logic with Drawings, Animations and a Game", file: "Certificação Alura/Programing/Curso JavaScript e HTML_ pratique lógica com desenhos, animações e um jogo - Alura.jpg" }
    ]
  },
  {
    group: "DevOps",
    issuer: "Alura",
    items: [
      { title: "Git and GitHub: Version and Share Your Code", file: "Certificação Alura/Devops/Curso Git e Github_ controle e compartilhe seu código - Alura.jpg" }
    ]
  },
  {
    group: "Professional Development",
    issuer: "Alura",
    items: [
      { title: "Personal Development: ONE T5 Program", file: "Certificação Alura/innovation&manegement/Desenvolvimento pessoal T5 One - Formação - Alura.jpg" },
      { title: "Learning to Learn: Self-development Techniques", file: "Certificação Alura/innovation&manegement/Curso Aprender a aprender_ técnicas para seu autodesenvolvimento - Alura.jpg" },
      { title: "Focus: Better Results Every Day", file: "Certificação Alura/innovation&manegement/Curso Foco_ trazendo mais resultados para o dia a dia - Alura.jpg" },
      { title: "Habits: From Productivity to Personal Goals", file: "Certificação Alura/innovation&manegement/Curso Hábitos_ da produtividade às metas pessoais - Alura.jpg" },
      { title: "LinkedIn: Making Your Profile Work for You", file: "Certificação Alura/innovation&manegement/Curso LinkedIn_ como fazer o seu perfil trabalhar para você - Alura.jpg" }
    ]
  },

  /* ---------------------------- IEL ---------------------------- */
  {
    group: "AI & Productivity",
    issuer: "IEL",
    description: "Inova Talentos program tracks by IEL (Euvaldo Lodi Institute / CNI) on applying generative AI to everyday work.",
    items: [
      { title: "ChatGPT: Automate and Innovate with AI", file: "Certificação IEL/ChatGPT - Automatize e Inove com IA - IEL.jpg", year: 2026, hours: 2 },
      { title: "Super Prompt: Preparing Data and Using Excel for Insights with AI", file: "Certificação IEL/Super prompt - Excel para insights com IA - IEL.jpg", year: 2026, hours: 2 },
      { title: "Super Prompt: Planning Flawless Meetings with AI", file: "Certificação IEL/Super prompt - Planejamento de reunioes com IA - IEL.jpg", year: 2026, hours: 1 },
      { title: "Focus and Productivity", file: "Certificação IEL/Foco e Produtividade - IEL.jpg", year: 2026, hours: 3 },
      { title: "How to Plan Your Workday", file: "Certificação IEL/Como planejar seu dia de trabalho - IEL.jpg", year: 2026, hours: 1 }
    ]
  },
  {
    group: "Career & Soft Skills",
    issuer: "IEL",
    description: "Inova Talentos program tracks on communication, collaboration and career development.",
    items: [
      { title: "Onboarding: Inova Talentos", file: "Certificação IEL/Onboarding Inova Talentos - IEL.jpg", year: 2026, hours: 2 },
      { title: "Collaboration", file: "Certificação IEL/Colaboracao - IEL.jpg", year: 2026, hours: 3.5 },
      { title: "Public Speaking: Master the Art of Speaking in Public", file: "Certificação IEL/Oratoria - Domine a arte de falar em publico - IEL.jpg", year: 2026, hours: 1 },
      { title: "Lifelong Learning: The Power of Networking", file: "Certificação IEL/Lifelong Learning - O poder do networking - IEL.jpg", year: 2026, hours: 2 },
      { title: "The Power of LinkedIn", file: "Certificação IEL/A potencia do LinkedIn - IEL.jpg", year: 2026, hours: 1 },
      { title: "Career: Leader of Yourself", file: "Certificação IEL/Carreira - lider de si mesmo - IEL.jpg", year: 2026 },
      { title: "The Value of Recognition", file: "Certificação IEL/O valor do reconhecimento - IEL.jpg", year: 2026, hours: 1 }
    ]
  },

  /* ---------------------------- OUTROS ---------------------------- */
  {
    group: "Extension Courses & Events",
    issuer: "Other",
    items: [
      { title: "Technology Immersion: Intelligent Analytics for E-commerce (PET, FACAPE)", file: "certificado PET analytics imersão.jpg", year: 2022, hours: 280 },
      { title: "Training Course: Intelligent Analytics for E-commerce (PET, FACAPE)", file: "certificado PET analytics curso.jpg", year: 2022, hours: 30 },
      { title: "26th Baja SAE Brasil Competition: BAAJATINGA Team", file: "Participação na 26ª competição baja SAE Brasil - 2020.jpg", year: 2020 },
      { title: "Forensic Science and Luminol: Theory and Practice (AFP / UNIVASF)", file: "Certificado Eronildo José _page-0001.jpg", year: 2018, hours: 10 }
    ]
  }
];
