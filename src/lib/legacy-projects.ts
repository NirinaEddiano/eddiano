import type { PortfolioProject } from "./portfolio";

/**
 * Premiers projets, menés en freelance à distance ou en autonomie avant Niryva.
 */
export const legacyProjects: PortfolioProject[] = [
  {
    id: "queuemaster",
    order: 1,
    title: "Queuemaster",
    subtitle: "Gestion de files d'attente en temps réel",
    description:
      "Application web pour fluidifier l'accueil : prise de ticket, suivi en temps réel et gestion centralisée des files d'attente.",
    image: "/assets/legacy/queuemaster.webp",
    detailImg: "/assets/legacy/queuemaster.webp",
    mobileImg: "/assets/legacy/queuemaster.webp",
    mobileImages: "/assets/legacy/queuemaster.webp",
    desktopImage: "/assets/legacy/queuemaster.webp",
    mobileImage: "/assets/legacy/queuemaster.webp",
    linkView: "https://file-attente-frontend-qwma.vercel.app/",
    github:
      "https://github.com/NirinaEddiano/file-attente-frontend/tree/master",
    category: "freelance",
    year: "2024",
    hasMobile: false,
    stack: ["React", "Django", "PostgreSQL"],
    tags: ["React", "Django", "Temps réel"],
    context:
      "Queuemaster est née d'un besoin concret : éviter l'attente désorganisée dans les commerces et les établissements de santé. L'application distribue des tickets, affiche l'avancement des files et donne des repères clairs aux visiteurs comme aux équipes.",
    quote:
      "Mon premier vrai projet freelance : relier une promesse simple — moins d'attente — à une architecture temps réel.",
    challengePoints: [
      "Parcours d'accueil immédiat",
      "Synchronisation temps réel",
      "Gestion de plusieurs files",
      "Suivi et notifications",
    ],
    challenge:
      "Coordonner un frontend React réactif avec un backend Django chargé de la logique de files, tout en gardant une interface compréhensible par des utilisateurs non techniques.",
    impact:
      "Une expérience d'accueil plus fluide, une file lisible en un coup d'œil et une base technique réutilisable pour d'autres contextes.",
  },
  {
    id: "taleo-environnement",
    order: 2,
    title: "Taléo Environnement",
    subtitle: "Refonte design & SEO d'un site de diagnostic PEMD",
    description:
      "Refonte d'un site WordPress consacré au diagnostic PEMD : identité plus claire, parcours de contact et visibilité Google renforcée.",
    image: "/assets/legacy/taleo-environnement.webp",
    detailImg: "/assets/legacy/taleo-environnement.webp",
    mobileImg: "/assets/legacy/taleo-environnement.webp",
    mobileImages: "/assets/legacy/taleo-environnement.webp",
    desktopImage: "/assets/legacy/taleo-environnement.webp",
    mobileImage: "/assets/legacy/taleo-environnement.webp",
    linkView: "https://www.diagnostic-pemd.net/",
    category: "freelance",
    year: "2024",
    hasMobile: false,
    stack: ["WordPress", "Elementor", "Kadence", "Yoast SEO"],
    tags: ["WordPress", "SEO", "Refonte"],
    context:
      "Taléo Environnement accompagne les entreprises dans le diagnostic PEMD (produits, équipements, matériaux et déchets). Le site existant devait gagner en clarté, en crédibilité et en visibilité sans perdre son contenu métier.",
    quote:
      "Un projet où le design et le référencement devaient raconter la même chose : la crédibilité.",
    challengePoints: [
      "Refonte visuelle complète",
      "Hiérarchie des contenus métier",
      "SEO technique et éditorial",
      "Performances LiteSpeed",
    ],
    challenge:
      "Moderniser un site existant sous WordPress avec Elementor et le thème Kadence, puis structurer les contenus avec Yoast SEO et accélérer le chargement avec LiteSpeed Cache.",
    impact:
      "Un site plus lisible, plus rapide et mieux structuré pour les moteurs de recherche, avec un parcours de contact plus direct.",
  },
  {
    id: "saison-plus",
    order: 3,
    title: "Saison +",
    subtitle: "Entretiens professionnels et écologiques",
    description:
      "Site vitrine pour une entreprise d'entretien : présentation des services, prise de contact et identité visuelle responsable.",
    image: "/assets/legacy/saison-plus.webp",
    detailImg: "/assets/legacy/saison-plus.webp",
    mobileImg: "/assets/legacy/saison-plus.webp",
    mobileImages: "/assets/legacy/saison-plus.webp",
    desktopImage: "/assets/legacy/saison-plus.webp",
    mobileImage: "/assets/legacy/saison-plus.webp",
    linkView: "https://saison-81wx.vercel.app/",
    github: "https://github.com/NirinaEddiano/Saison-/tree/main",
    category: "freelance",
    year: "2024",
    hasMobile: false,
    stack: ["React", "Vite", "Node.js", "Express"],
    tags: ["React", "Node.js", "Site vitrine"],
    context:
      "Saison + met en avant des prestations d'entretien professionnelles et écologiques. Le site devait rassurer, expliquer clairement les services et faciliter la demande de contact.",
    quote:
      "Un site vitrine doit convaincre en quelques secondes, puis laisser la place à l'humain.",
    challengePoints: [
      "Message écologique crédible",
      "Présentation claire des services",
      "Formulaire de contact simple",
      "Expérience mobile soignée",
    ],
    challenge:
      "Construire un frontend React avec Vite et un backend Node.js/Express, en gardant une navigation légère et une identité visuelle cohérente sur tous les écrans.",
    impact:
      "Une vitrine rapide et lisible qui donne envie de demander un devis et installe la confiance autour de la démarche écologique.",
  },
  {
    id: "respire-propre",
    order: 4,
    title: "Respire Propre",
    subtitle: "Nettoyage de canapés, tapis et matelas",
    description:
      "Plateforme de présentation et de demande de devis pour un service de nettoyage écologique de tissus d'ameublement.",
    image: "/assets/legacy/respire-propre.webp",
    detailImg: "/assets/legacy/respire-propre.webp",
    mobileImg: "/assets/legacy/respire-propre.webp",
    mobileImages: "/assets/legacy/respire-propre.webp",
    desktopImage: "/assets/legacy/respire-propre.webp",
    mobileImage: "/assets/legacy/respire-propre.webp",
    linkView: "https://respirepropre-one.vercel.app/",
    github: "https://github.com/NirinaEddiano/Respire-Propre",
    category: "freelance",
    year: "2024",
    hasMobile: false,
    stack: ["React", "Vite", "Node.js", "Express"],
    tags: ["React", "Express", "Devis"],
    context:
      "Respire Propre propose un nettoyage professionnel et écologique de canapés, tapis et matelas. Le site devait expliquer les prestations, rassurer sur les produits utilisés et simplifier la demande de devis.",
    quote:
      "Un service de proximité mérite un site aussi propre que son intervention.",
    challengePoints: [
      "Parcours de devis direct",
      "Présentation des prestations",
      "Réassurance écologique",
      "Responsive complet",
    ],
    challenge:
      "Créer une interface React rapide avec Vite et un backend Express, en gardant un parcours de devis court et une présentation claire des différentes surfaces traitées.",
    impact:
      "Un site vitrine moderne qui transforme une prestation locale en expérience digitale rassurante et facile à contacter.",
  },
  {
    id: "movies-eddiano",
    order: 5,
    title: "MoviesEddiano",
    subtitle: "Recherche de films et d'animes",
    description:
      "Application React connectée à l'API TMDB pour explorer films et séries avec une interface rapide et intuitive.",
    image: "/assets/legacy/movies-eddiano.webp",
    detailImg: "/assets/legacy/movies-eddiano.webp",
    mobileImg: "/assets/legacy/movies-eddiano.webp",
    mobileImages: "/assets/legacy/movies-eddiano.webp",
    desktopImage: "/assets/legacy/movies-eddiano.webp",
    mobileImage: "/assets/legacy/movies-eddiano.webp",
    linkView: "https://movies-eddiano.vercel.app/",
    github: "https://github.com/NirinaEddiano/MoviesEddiano/tree/main",
    category: "academique",
    year: "2024",
    hasMobile: false,
    stack: ["React", "TMDB API", "CSS"],
    tags: ["React", "API", "Frontend"],
    context:
      "MoviesEddiano est un projet personnel pour explorer les films et animes à partir de l'API TMDB : recherche, fiches détaillées et affichage des tendances.",
    quote:
      "Un terrain de jeu pour apprendre à consommer une API proprement et à composer des interfaces riches.",
    challengePoints: [
      "Consommation de l'API TMDB",
      "Recherche instantanée",
      "Fiches films lisibles",
      "Interface responsive",
    ],
    challenge:
      "Gérer les états de chargement, les erreurs et les résultats asynchrones de l'API TMDB tout en gardant une interface fluide et agréable à parcourir.",
    impact:
      "Une meilleure maîtrise de React, des appels API et de la composition d'interfaces orientées contenu.",
  },
  {
    id: "edumentor",
    order: 6,
    title: "Edumentor",
    subtitle: "Plateforme d'apprentissage en ligne",
    description:
      "Projet e-learning pensé avec Django et React : cours interactifs, suivi des progrès, forums et gestion des utilisateurs.",
    image: "/assets/legacy/edumentor.webp",
    detailImg: "/assets/legacy/edumentor.webp",
    mobileImg: "/assets/legacy/edumentor.webp",
    mobileImages: "/assets/legacy/edumentor.webp",
    desktopImage: "/assets/legacy/edumentor.webp",
    mobileImage: "/assets/legacy/edumentor.webp",
    linkView: "https://github.com/NirinaEddiano/Edumentor-frontend",
    github: "https://github.com/NirinaEddiano/Edumentor-frontend",
    category: "academique",
    year: "2023",
    hasMobile: false,
    stack: ["Django", "React", "MySQL"],
    tags: ["Django", "React", "E-learning"],
    context:
      "Edumentor est une plateforme e-learning permettant aux étudiants d'accéder à des cours interactifs, de suivre leur progression et d'échanger sur des forums. Le projet inclut la gestion des utilisateurs et des paiements via une API tierce.",
    quote:
      "Le projet qui m'a fait passer du frontend au backend : modèles, authentification et logique métier.",
    challengePoints: [
      "Authentification et rôles",
      "Suivi de progression",
      "Forums et échanges",
      "Paiements via API tierce",
    ],
    challenge:
      "Relier un frontend React à une API Django structurée, avec une gestion fine des utilisateurs, des cours et des parcours d'apprentissage.",
    impact:
      "Une compréhension plus complète du développement full-stack et de la conception d'une plateforme multi-utilisateurs.",
  },
  {
    id: "zob-madagascar",
    order: 7,
    title: "Zob Madagascar",
    subtitle: "Mise en relation B2B à Madagascar",
    description:
      "Plateforme B2B pour connecter les entreprises locales : recherche avancée, messagerie et gestion de profils.",
    image: "/assets/legacy/zob-madagascar.webp",
    detailImg: "/assets/legacy/zob-madagascar.webp",
    mobileImg: "/assets/legacy/zob-madagascar.webp",
    mobileImages: "/assets/legacy/zob-madagascar.webp",
    desktopImage: "/assets/legacy/zob-madagascar.webp",
    mobileImage: "/assets/legacy/zob-madagascar.webp",
    linkView: "",
    category: "academique",
    year: "2023",
    hasMobile: false,
    stack: ["Django", "React", "Java", "Flutter"],
    tags: ["Django", "React", "B2B"],
    context:
      "ZobMadagascar est une plateforme B2B conçue pour connecter les entreprises locales à Madagascar. Réalisée en équipe, elle propose de la recherche avancée, une messagerie sécurisée et la gestion de profils d'entreprises.",
    quote:
      "Mon premier projet d'équipe à l'échelle d'un vrai produit : coordination, modèle de données et vision produit.",
    challengePoints: [
      "Modélisation des entreprises",
      "Recherche avancée",
      "Messagerie sécurisée",
      "Travail en équipe",
    ],
    challenge:
      "Concevoir une base de données relationnelle solide et une interface cohérente pour un produit B2B utilisé par plusieurs types d'acteurs.",
    impact:
      "Une expérience de travail en équipe et une meilleure compréhension des enjeux d'un produit métier à Madagascar.",
  },
];
