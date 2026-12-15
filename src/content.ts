export type Lang = 'fr' | 'en'

export type Track = { title: string; text: string }

// A job or a school, shown as an album whose tracks are what I did there.
export type Album = {
  id: string
  kind: 'job' | 'school'
  title: string
  org: string
  type: string
  year: string
  period: string
  start: string
  end: string
  about: string
  place: string
  tracks: Track[]
  tags: string[]
  current?: boolean
  // Name printed on the cover when `org` is too long.
  short?: string
  // Name used when another page points here; tells the ETNA albums apart.
  refName?: string
}

export type ProjectLink = { kind: 'site' | 'code'; href: string }

// A project, shown as a single.
export type Project = {
  id: string
  title: string
  image: string
  imageAlt: string
  year: string
  context: string
  prize?: string
  status?: string
  description: string
  detail?: string
  tags: string[]
  links: ProjectLink[]
  note?: string
}

// `at` lists the albums and singles where the tool was actually used, from the texts below.
export type Playlist = { id: string; title: string; description: string; items: { name: string; at: string[] }[] }

export type Content = {
  meta: { title: string }
  ui: {
    skip: string
    home: string
    search: string
    library: string
    filters: { career: string; projects: string; skills: string }
    kinds: { job: string; school: string; project: string; skills: string }
    hints: { popular: string; discography: string; playlists: string; education: string }
    back: string
    searchPlaceholder: string
    browseAll: string
    noResults: (q: string) => string
    skills: string
    artistLabel: string
    artistMeta: string
    popular: string
    showMore: string
    showLess: string
    discography: string
    myPlaylists: string
    education: string
    about: string
    contactCta: string
    more: string
    cv: string
    copyEmail: string
    copied: string
    album: string
    single: string
    playlist: string
    tracks: (n: number) => string
    colTitle: string
    colUsedIn: string
    colYear: string
    lyrics: string
    credits: string
    stack: string
    context: string
    moreBy: string
    play: string
    pause: string
    next: string
    previous: string
    shuffle: string
    repeat: string
    seek: string
    readingTime: string
    toolsCount: (n: number) => string
    playing: string
    stats: { companies: string; projects: string; schools: string }
    photoAlt: string
    site: string
    code: string
    menu: string
    language: string
    resize: string
    listening: {
      button: string
      title: string
      now: string
      paused: string
      recent: string
      playHere: string
      listenAlong: string
      openApp: string
      upsell: string
      getSpotify: string
      error: string
      loading: string
      note: string
      close: string
    }
  }
  albums: Album[]
  projects: Project[]
  playlists: Playlist[]
  about: { paragraphs: string[]; nowTitle: string; now: string[]; interestsTitle: string; interests: string[] }
  contact: {
    label: string
    title: string
    text: string
    emailLabel: string
    maltLabel: string
    form: {
      name: string
      email: string
      message: string
      placeholder: string
      submit: string
      sending: string
      success: string
      error: string
      cooldown: string
    }
  }
  footer: { rights: string; source: string }
}

export const links = {
  email: 'noah.le-veve@epitech.eu',
  linkedin: 'https://www.linkedin.com/in/noah-le-veve/',
  github: 'https://github.com/Noahxel',
  malt: 'https://www.malt.fr/profile/noahleveve1',
  repo: 'https://github.com/Noahxel/Portfolio',
}

const base = import.meta.env.BASE_URL
const img = (file: string) => `${base}images/projects/${file}`
export const photoUrl = `${base}images/noah.jpg`
export const cvUrl = (lang: Lang) => `${base}cv/Noah-Le-Veve-CV-${lang.toUpperCase()}.pdf`

// Code link to add once the repository is public.
const xrplLinks: ProjectLink[] = [{ kind: 'site', href: 'https://xrplvisualizer.vercel.app/' }]
const xrplTags = ['Three.js', 'GLSL', 'xrpl.js', 'WebSocket', 'Vite', 'Bun', 'Hono', 'SQLite']
const epiplaceTags = [
  'Google Cloud',
  'Cloud Functions',
  'Pub/Sub',
  'Firestore',
  'Terraform',
  'React',
  'PixiJS',
  'Discord API',
]
const etnaTags = ['TypeScript', 'Docker', 'React Native', 'Flutter', 'Solidity']

const fr: Content = {
  meta: { title: 'Noah Le Veve, développeur full stack web et mobile' },
  ui: {
    skip: 'Aller au contenu',
    home: 'Accueil',
    search: 'Rechercher',
    library: 'Bibliothèque',
    filters: { career: 'Parcours', projects: 'Projets', skills: 'Compétences' },
    kinds: { job: 'Expérience pro', school: 'Formation', project: 'Projet', skills: 'Compétences' },
    hints: {
      popular: 'Mes projets',
      discography: 'Mes expériences pro',
      playlists: 'Mes compétences, par domaine',
      education: 'Mes écoles',
    },
    back: 'Retour',
    searchPlaceholder: 'Un projet, une techno, une entreprise…',
    browseAll: 'Parcourir tout',
    noResults: (q) => `Aucun résultat pour « ${q} »`,
    skills: 'Technos',
    artistLabel: 'Développeur full stack web & mobile',
    artistMeta: 'Paris • Ouvert aux missions freelance, 2 jours par semaine, en remote',
    popular: 'Titres populaires',
    showMore: 'Afficher plus',
    showLess: 'Afficher moins',
    discography: 'Discographie',
    myPlaylists: 'Playlists de Noah',
    education: 'Formation',
    about: 'À propos',
    contactCta: 'Me contacter',
    more: 'Plus d’options',
    cv: 'Télécharger le CV',
    copyEmail: 'Copier l’adresse e-mail',
    copied: 'Adresse copiée',
    album: 'Album',
    single: 'Single',
    playlist: 'Playlist',
    tracks: (n) => (n > 1 ? `${n} titres` : '1 titre'),
    colTitle: 'Titre',
    colUsedIn: 'Utilisé dans',
    colYear: 'Année',
    lyrics: 'Paroles',
    credits: 'Crédits',
    stack: 'Technos',
    context: 'Contexte',
    moreBy: 'Plus de Noah Le Veve',
    play: 'Lire',
    pause: 'Pause',
    next: 'Suivant',
    previous: 'Précédent',
    shuffle: 'Lecture aléatoire',
    repeat: 'Répéter',
    seek: 'Position de lecture',
    readingTime: 'Durée : le temps de lire le texte',
    toolsCount: (n) => `${n} technos`,
    playing: 'En cours de lecture',
    stats: { companies: 'entreprises', projects: 'projets', schools: 'écoles' },
    photoAlt: 'Portrait de Noah Le Veve',
    site: 'Voir le site',
    code: 'Code source',
    menu: 'Menu',
    language: 'Langue',
    resize: 'Redimensionner la bibliothèque',
    listening: {
      button: 'Ce que j’écoute',
      title: 'Ce que j’écoute',
      now: 'En ce moment sur Spotify',
      paused: 'En pause sur Spotify',
      recent: 'Mes dernières écoutes',
      playHere: 'Écouter ici',
      listenAlong: 'Écouter avec moi',
      openApp: 'Ouvrir Spotify',
      upsell: 'Écoutez les titres en entier, et des millions d’autres, sur Spotify.',
      getSpotify: 'Obtenir Spotify gratuitement',
      error: 'Mes écoutes sont momentanément indisponibles.',
      loading: 'Chargement…',
      note: 'En direct de mon compte Spotify. « Écouter avec moi » démarre au même endroit que moi et suit mes changements de morceau. La lecture passe par le lecteur officiel de Spotify : le titre entier si vous êtes connecté à Spotify dans ce navigateur, sinon un court extrait.',
      close: 'Fermer',
    },
  },
  albums: [
    {
      id: 'etna-lead',
      kind: 'job',
      refName: 'ETNA (responsable)',
      current: true,
      title: 'Responsable technique et pédagogique',
      org: 'ETNA',
      type: 'CDI',
      year: '2026',
      period: 'Depuis sept. 2026',
      start: 'Sept. 2026',
      end: 'Aujourd’hui',
      about: "École d'informatique en alternance",
      place: 'Ivry-sur-Seine',
      tracks: [
        {
          title: "Encadrer l'équipe d'assistants",
          text: "J'encadre l'équipe d'assistants techniques et pédagogiques et je coordonne leur travail.",
        },
        {
          title: 'Piloter les piscines',
          text: 'Je pilote le déroulement des piscines, ces périodes de formation intensives, et je lance les campagnes de correction automatisée.',
        },
        {
          title: 'Accompagner les étudiants',
          text: "J'accompagne les étudiants sur leurs blocages techniques et je continue à produire des contenus et des outils.",
        },
      ],
      tags: ['Pédagogie', 'Management', 'Correction automatisée'],
    },
    {
      id: 'etna-intern',
      kind: 'job',
      refName: 'ETNA (stage)',
      title: 'Assistant technique et pédagogique',
      org: 'ETNA',
      type: "Stage de fin d'études",
      year: '2026',
      period: 'Mars – août 2026',
      start: 'Mars 2026',
      end: 'Août 2026',
      about: "École d'informatique en alternance",
      place: 'Ivry-sur-Seine',
      tracks: [
        {
          title: 'Les Chroniques du Dev Mobile',
          text: 'Conçu et produit « Les Chroniques du Dev Mobile », une série vidéo de cinq saisons sur React Native, Flutter, Android et iOS natifs, construite autour d’une même application.',
        },
        {
          title: 'Outils de correction automatisée',
          text: 'Développé des outils de correction automatisée : exécution des rendus dans des conteneurs Docker isolés, notation par lot et correction assistée par un agent IA, avec validation humaine systématique.',
        },
        {
          title: 'Workshops blockchain',
          text: 'Conçu et animé des workshops blockchain : smart contract Solidity déployé sur testnet, DApp web et notebook Python.',
        },
      ],
      tags: [...etnaTags, 'Agents IA'],
    },
    {
      id: 'etna-assistant',
      kind: 'job',
      refName: 'ETNA (freelance)',
      title: "Assistant d'enseignement",
      org: 'ETNA',
      type: 'Freelance',
      year: '2025',
      period: 'Oct. 2025 – mars 2026',
      start: 'Oct. 2025',
      end: 'Mars 2026',
      about: "École d'informatique en alternance",
      place: 'Ivry-sur-Seine',
      tracks: [
        {
          title: 'Gamification de la plateforme',
          text: "Développé la gamification de la plateforme interne de l'école : points, équipes, monnaie virtuelle et classement.",
        },
        {
          title: 'Accompagnement des étudiants',
          text: 'Accompagné les étudiants en Bash, Python, TypeScript, Vue et React, et animé des ateliers.',
        },
        { title: 'Audits et revues de code', text: 'Réalisé plus de 100 audits et revues de code.' },
      ],
      tags: ['TypeScript', 'Vue', 'React', 'Python', 'Bash'],
    },
    {
      id: 'moove',
      kind: 'job',
      title: 'Développeur Full Stack',
      org: 'Moove',
      type: 'Stage',
      year: '2024',
      period: 'Févr. – juin 2024',
      start: 'Févr. 2024',
      end: 'Juin 2024',
      about: 'Startup de réservation de jets privés',
      place: 'Paris, hybride',
      tracks: [
        {
          title: 'Module CRM et page Analytics',
          text: 'Conçu un module CRM et une page Analytics à partir de maquettes Figma.',
        },
        { title: 'Tests end-to-end', text: 'Mis en place des tests end-to-end sur plus de 20 parcours critiques.' },
        {
          title: 'Bugs et optimisations',
          text: 'Corrigé des bugs front et back, et optimisé des traitements côté serveur.',
        },
      ],
      tags: ['React', 'TypeScript', 'Node.js', 'Prisma', 'SQL', 'Figma', 'Tests E2E'],
    },
    {
      id: 'optivvia',
      kind: 'job',
      title: 'Développeur Full Stack .NET',
      org: 'Optivvia',
      type: 'Alternance',
      year: '2023',
      period: 'Oct. 2023 – janv. 2024',
      start: 'Oct. 2023',
      end: 'Janv. 2024',
      about: 'Éditeur de logiciels pour assureurs',
      place: 'Paris',
      tracks: [
        {
          title: 'GeoRisk',
          text: 'Conçu et développé de A à Z GeoRisk, une carte interactive des sites assurés et des zones à risques naturels.',
        },
        {
          title: 'Intégration de GeoRisk',
          text: "Intégré GeoRisk à la solution d'Optivvia pour aider les assureurs à conseiller leurs clients.",
        },
      ],
      tags: ['C#', '.NET', 'JavaScript', 'Google Maps API'],
    },
    {
      id: 'direct-emploi',
      kind: 'job',
      title: 'Développeur Full Stack',
      org: 'Direct Emploi',
      type: 'Stage',
      year: '2022',
      period: 'Juin – déc. 2022',
      start: 'Juin 2022',
      end: 'Déc. 2022',
      about: 'Job board',
      place: 'Paris',
      tracks: [
        { title: 'Migration vers Symfony 6', text: 'Migré le back-end de Symfony 2 vers Symfony 6 et PHP 8.' },
        { title: 'Refonte de 30 pages', text: 'Refondu plus de 30 pages selon une nouvelle maquette.' },
      ],
      tags: ['PHP', 'Symfony', 'JavaScript', 'HTML / CSS', 'SQL'],
    },
    {
      id: 'epitech',
      kind: 'school',
      short: 'Epitech',
      title: 'Epitech Paris',
      org: 'Programme Grande École (Bac+5)',
      type: 'Formation',
      year: '2021',
      period: '2021 – 2026',
      start: '2021',
      end: '2026',
      about: 'Programme Grande École (Bac+5)',
      place: 'Paris',
      tracks: [
        {
          title: 'Pédagogie par projets',
          text: 'Cinq ans de pédagogie par projets : C, C++, réseau, systèmes, web et mobile.',
        },
      ],
      tags: ['C', 'C++', 'Réseau', 'Systèmes', 'Web', 'Mobile'],
    },
    {
      id: 'bit',
      kind: 'school',
      short: 'BIT',
      title: 'Beijing Institute of Technology',
      org: 'Année internationale à Pékin',
      type: 'Formation',
      year: '2024',
      period: '2024 – 2025',
      start: '2024',
      end: '2025',
      about: 'Année internationale',
      place: 'Pékin',
      tracks: [
        {
          title: 'Année internationale',
          text: "Un an d'études d'informatique à Pékin, dans le cadre du cursus international d'Epitech.",
        },
      ],
      tags: [],
    },
  ],
  projects: [
    {
      id: 'xrpl',
      title: 'XRPL Visualizer',
      image: img('xrpl-globe.jpg'),
      imageAlt:
        "Globe 3D du XRP Ledger : des arcs de transactions partent de la surface et un anneau de blocs entoure l'équateur.",
      year: '2026',
      context: 'Hack the Block 2026, Paris Blockchain Week, en binôme',
      prize: 'Bounty Pixel Meets Chain, 1 000 €',
      description:
        "Le XRP Ledger en 3D et en temps réel. Chaque transaction validée part en arc lumineux depuis la surface du globe, et chaque ledger clôturé rejoint un anneau de blocs autour de l'équateur. XRPL Commons l'a récompensé comme l'expérience XRPL la plus impressionnante visuellement, puis nous l'avons présenté à l'XRPL Academic Insight et à la Paris Blockchain Week.",
      detail:
        'Ma part : tout sauf la vue City et les cours. Le globe et ses shaders, les arcs de transactions, l’anneau de blocs, la recherche de ledgers et la connexion temps réel au réseau en WebSocket.',
      tags: xrplTags,
      links: xrplLinks,
    },
    {
      id: 'cube-monde',
      title: 'Cube Monde',
      image: img('cube-monde.jpg'),
      imageAlt: 'Paysage voxel généré : une cascade dévale une colline boisée.',
      year: '2026',
      context: 'Projet perso à deux, le week-end, depuis août 2026',
      status: 'En développement',
      description:
        "Un jeu d'aventure voxel en coopération. Le monde entier est généré à partir d'une graine : relief, rivières, lacs, cascades et végétation. Le générateur est écrit en C++ natif pour tenir la cadence, et l'eau, le ciel et la lumière passent par des shaders maison.",
      tags: ['Godot 4', 'GDScript', 'C++', 'GDExtension', 'Shaders', 'Génération procédurale'],
      links: [],
      note: 'Dépôt privé pour l’instant',
    },
    {
      id: 'epiplace',
      title: 'EpiPlace',
      image: img('epiplace.png'),
      imageAlt: "Illustration d'une toile de pixels collaborative, avec une commande Discord.",
      year: 'Epitech',
      context: 'Projet Epitech, cloud computing, en binôme',
      description:
        "Une toile de pixels collaborative façon r/place, jouable depuis Discord et depuis le web. L'architecture est 100 % serverless sur Google Cloud : Cloud Functions, Pub/Sub, Firestore, Cloud Storage et API Gateway, le tout décrit en Terraform.",
      tags: epiplaceTags,
      links: [{ kind: 'code', href: 'https://github.com/Noahxel/EpiPlace' }],
    },
    {
      id: 'area',
      title: 'Area',
      image: img('area.jpg'),
      imageAlt: "Illustration d'Area : des actions reliées à des réactions.",
      year: 'Epitech',
      context: 'Projet Epitech, React et Node.js',
      description:
        "Une plateforme d'automatisation façon IFTTT ou Zapier : on relie des services entre eux pour déclencher des réactions à partir d'actions.",
      tags: ['React', 'Node.js', 'TypeScript', 'API REST'],
      links: [{ kind: 'code', href: 'https://github.com/Noahxel/Area' }],
    },
    {
      id: 'r-type',
      title: 'R-Type',
      image: img('rtype.jpg'),
      imageAlt: "Capture de R-Type : des vaisseaux dans l'espace.",
      year: 'Epitech',
      context: 'Projet Epitech, C++ et réseau',
      description: "Remake multijoueur en réseau du shoot'em up culte de 1987, multiplateforme.",
      tags: ['C++', 'SFML', 'Réseau', 'Multijoueur'],
      links: [{ kind: 'code', href: 'https://github.com/Noahxel/R-Type' }],
    },
    {
      id: 'zappy',
      title: 'Zappy',
      image: img('zappy.jpg'),
      imageAlt: 'Capture de Zappy : une carte en tuiles avec des ressources et des joueurs.',
      year: 'Epitech',
      context: 'Projet Epitech, C, C++ et Python',
      description:
        "Un jeu en réseau à zéro joueur : un serveur en C, un client graphique en C++ et des IA en Python qui s'affrontent en équipes.",
      tags: ['C', 'C++', 'Python', 'Réseau', 'IA'],
      links: [{ kind: 'code', href: 'https://github.com/Noahxel/Zappy' }],
    },
  ],
  playlists: [
    {
      id: 'front-end',
      title: 'Front-end',
      description: 'Les interfaces web, de React à Three.js.',
      items: [
        { name: 'React', at: ['moove', 'etna-assistant', 'area', 'epiplace'] },
        { name: 'TypeScript', at: ['etna-intern', 'etna-assistant', 'moove', 'area'] },
        { name: 'JavaScript', at: ['optivvia', 'direct-emploi'] },
        { name: 'Three.js', at: ['xrpl'] },
        { name: 'Vue.js', at: ['etna-assistant'] },
        { name: 'Tailwind CSS', at: [] },
        { name: 'HTML / CSS', at: ['direct-emploi'] },
      ],
    },
    {
      id: 'mobile',
      title: 'Mobile',
      description: 'React Native, puis Flutter et le natif en notions.',
      items: [
        { name: 'React Native', at: ['etna-intern'] },
        { name: 'Flutter (notions)', at: ['etna-intern'] },
        { name: 'Kotlin et Swift (notions)', at: ['etna-intern'] },
        { name: 'Expo', at: [] },
      ],
    },
    {
      id: 'back-end',
      title: 'Back-end',
      description: 'API, serveurs et accès aux données.',
      items: [
        { name: 'Node.js', at: ['moove', 'area'] },
        { name: 'Bun et Hono', at: ['xrpl'] },
        { name: 'Prisma', at: ['moove'] },
        { name: 'API REST', at: ['area'] },
        { name: 'PHP / Symfony', at: ['direct-emploi'] },
        { name: 'C# / .NET', at: ['optivvia'] },
        { name: 'Express', at: [] },
      ],
    },
    {
      id: 'data',
      title: 'Données',
      description: 'Bases relationnelles et NoSQL.',
      items: [
        { name: 'SQL', at: ['moove', 'direct-emploi'] },
        { name: 'SQLite', at: ['xrpl'] },
        { name: 'Firestore', at: ['epiplace'] },
        { name: 'PostgreSQL', at: [] },
        { name: 'MySQL', at: [] },
        { name: 'MongoDB', at: [] },
      ],
    },
    {
      id: 'cloud',
      title: 'Cloud & DevOps',
      description: 'Conteneurs, cloud et mise en ligne.',
      items: [
        { name: 'Docker', at: ['etna-intern'] },
        { name: 'Google Cloud et Terraform', at: ['epiplace'] },
        { name: 'Vercel', at: ['xrpl'] },
        { name: 'Linux / Bash', at: ['etna-assistant'] },
        { name: 'GitHub Actions, CI/CD', at: [] },
      ],
    },
    {
      id: 'also',
      title: 'Et aussi',
      description: 'C++, jeu vidéo, blockchain et agents IA.',
      items: [
        { name: 'C / C++', at: ['cube-monde', 'r-type', 'zappy'] },
        { name: 'Python', at: ['etna-intern', 'zappy'] },
        { name: 'Godot', at: ['cube-monde'] },
        { name: 'Solidity', at: ['etna-intern'] },
        { name: 'XRPL', at: ['xrpl'] },
        { name: 'Agents IA', at: ['etna-intern'] },
        { name: 'Tests E2E', at: ['moove'] },
      ],
    },
    {
      id: 'languages',
      title: 'Langues',
      description: 'Français natif, anglais courant, espagnol scolaire.',
      items: [
        { name: 'Français, natif', at: [] },
        { name: 'Anglais, courant', at: [] },
        { name: 'Espagnol, scolaire', at: [] },
      ],
    },
  ],
  about: {
    paragraphs: [
      "Je suis développeur full stack, formé à Epitech à Paris, avec une année internationale au Beijing Institute of Technology. Depuis 2022, j'ai travaillé sur un job board, un outil de cartographie pour assureurs et une plateforme de réservation de jets privés.",
      "Aujourd'hui, je suis responsable technique et pédagogique à l'ETNA. J'encadre une équipe d'assistants, j'accompagne les étudiants et je construis les outils qui nous font gagner du temps. Enseigner m'a appris à documenter, à justifier mes choix et à laisser un projet lisible pour la personne qui le reprend.",
      'En parallèle, je prends des missions freelance, environ deux jours par semaine et en full remote.',
    ],
    nowTitle: 'En ce moment',
    now: [
      "Responsable technique et pédagogique à l'ETNA",
      'Cube Monde, un jeu voxel en coop, le week-end',
      'Ouvert aux missions freelance, 2 jours par semaine',
    ],
    interestsTitle: 'En dehors du code',
    interests: ['Musique', 'Escalade', 'Cuisine', 'Cinéma', 'Développement de jeux'],
  },
  contact: {
    label: 'Contact pro',
    title: 'Une mission pour moi ?',
    text: 'Je prends des missions freelance en parallèle de mon poste, environ deux jours par semaine et en full remote : applications web et mobiles, MVP, outils métier, refontes. Écrivez-moi, je réponds vite.',
    emailLabel: 'Écrire un e-mail',
    maltLabel: 'Mon profil Malt',
    form: {
      name: 'Nom',
      email: 'E-mail',
      message: 'Message',
      placeholder: 'Quelques mots sur votre projet et vos délais…',
      submit: 'Envoyer',
      sending: 'Envoi…',
      success: 'Merci, votre message est bien parti. Je vous réponds vite.',
      error: `L'envoi a échoué. Écrivez-moi directement à ${links.email}.`,
      cooldown: 'Vous venez d’envoyer un message. Réessayez dans quelques minutes.',
    },
  },
  footer: { rights: '© 2026 Noah Le Veve', source: 'Code source du site' },
}

const en: Content = {
  meta: { title: 'Noah Le Veve, full stack web and mobile developer' },
  ui: {
    skip: 'Skip to content',
    home: 'Home',
    search: 'Search',
    library: 'Library',
    filters: { career: 'Background', projects: 'Projects', skills: 'Skills' },
    kinds: { job: 'Work experience', school: 'Education', project: 'Project', skills: 'Skills' },
    hints: {
      popular: 'My projects',
      discography: 'My work experience',
      playlists: 'My skills, by area',
      education: 'My schools',
    },
    back: 'Back',
    searchPlaceholder: 'A project, a tool, a company…',
    browseAll: 'Browse all',
    noResults: (q) => `No results for “${q}”`,
    skills: 'Tools',
    artistLabel: 'Full stack web & mobile developer',
    artistMeta: 'Paris • Open to freelance work, 2 days a week, remote',
    popular: 'Popular',
    showMore: 'See more',
    showLess: 'Show less',
    discography: 'Discography',
    myPlaylists: "Noah's playlists",
    education: 'Education',
    about: 'About',
    contactCta: 'Get in touch',
    more: 'More options',
    cv: 'Download resume',
    copyEmail: 'Copy email address',
    copied: 'Address copied',
    album: 'Album',
    single: 'Single',
    playlist: 'Playlist',
    tracks: (n) => (n > 1 ? `${n} songs` : '1 song'),
    colTitle: 'Title',
    colUsedIn: 'Used in',
    colYear: 'Year',
    lyrics: 'Lyrics',
    credits: 'Credits',
    stack: 'Tools',
    context: 'Context',
    moreBy: 'More by Noah Le Veve',
    play: 'Play',
    pause: 'Pause',
    next: 'Next',
    previous: 'Previous',
    shuffle: 'Shuffle',
    repeat: 'Repeat',
    seek: 'Playback position',
    readingTime: 'Duration: the time it takes to read the text',
    toolsCount: (n) => `${n} tools`,
    playing: 'Now playing',
    stats: { companies: 'companies', projects: 'projects', schools: 'schools' },
    photoAlt: 'Portrait of Noah Le Veve',
    site: 'Live site',
    code: 'Source code',
    menu: 'Menu',
    language: 'Language',
    resize: 'Resize the library',
    listening: {
      button: 'What I’m listening to',
      title: 'What I’m listening to',
      now: 'Now playing on Spotify',
      paused: 'Paused on Spotify',
      recent: 'Recently played',
      playHere: 'Play here',
      listenAlong: 'Listen along',
      openApp: 'Open Spotify',
      upsell: 'Listen to full tracks, and millions more, on Spotify.',
      getSpotify: 'Get Spotify Free',
      error: 'My listening activity is temporarily unavailable.',
      loading: 'Loading…',
      note: 'Live from my Spotify account. “Listen along” starts where I am in the track and follows when I change songs. Playback uses Spotify’s official player: the full track if you are signed in to Spotify in this browser, otherwise a short preview.',
      close: 'Close',
    },
  },
  albums: [
    {
      id: 'etna-lead',
      kind: 'job',
      refName: 'ETNA (lead)',
      current: true,
      title: 'Technical & Teaching Lead',
      org: 'ETNA',
      type: 'Full-time',
      year: '2026',
      period: 'Since Sept. 2026',
      start: 'Sept. 2026',
      end: 'Today',
      about: 'Work-study coding school',
      place: 'Ivry-sur-Seine, France',
      tracks: [
        {
          title: 'Leading the assistant team',
          text: 'I lead the team of technical and teaching assistants and coordinate their work.',
        },
        {
          title: 'Running the piscines',
          text: 'I run the intensive training periods (the “piscines”) and launch the automated grading campaigns.',
        },
        {
          title: 'Supporting students',
          text: 'I help students through technical blockers and keep producing course material and tools.',
        },
      ],
      tags: ['Teaching', 'Management', 'Automated grading'],
    },
    {
      id: 'etna-intern',
      kind: 'job',
      refName: 'ETNA (internship)',
      title: 'Technical Teaching Assistant',
      org: 'ETNA',
      type: 'End-of-studies internship',
      year: '2026',
      period: 'Mar. – Aug. 2026',
      start: 'Mar. 2026',
      end: 'Aug. 2026',
      about: 'Work-study coding school',
      place: 'Ivry-sur-Seine, France',
      tracks: [
        {
          title: 'Les Chroniques du Dev Mobile',
          text: 'Designed and produced “Les Chroniques du Dev Mobile”, a five-season video series on React Native, Flutter, native Android and native iOS, built around one app.',
        },
        {
          title: 'Automated grading tools',
          text: 'Built automated grading tools: submissions run in isolated Docker containers, batch grading and AI-agent-assisted review, with a human sign-off on every decision.',
        },
        {
          title: 'Blockchain workshops',
          text: 'Designed and ran blockchain workshops: a Solidity smart contract deployed on a testnet, a web DApp and a Python notebook.',
        },
      ],
      tags: [...etnaTags, 'AI agents'],
    },
    {
      id: 'etna-assistant',
      kind: 'job',
      refName: 'ETNA (freelance)',
      title: 'Teaching Assistant',
      org: 'ETNA',
      type: 'Freelance',
      year: '2025',
      period: 'Oct. 2025 – Mar. 2026',
      start: 'Oct. 2025',
      end: 'Mar. 2026',
      about: 'Work-study coding school',
      place: 'Ivry-sur-Seine, France',
      tracks: [
        {
          title: 'Platform gamification',
          text: "Built the gamification layer of the school's internal platform: points, teams, virtual currency and leaderboard.",
        },
        {
          title: 'Coaching students',
          text: 'Coached students in Bash, Python, TypeScript, Vue and React, and ran workshops.',
        },
        { title: 'Code audits and reviews', text: 'Carried out 100+ code audits and reviews.' },
      ],
      tags: ['TypeScript', 'Vue', 'React', 'Python', 'Bash'],
    },
    {
      id: 'moove',
      kind: 'job',
      title: 'Full Stack Developer',
      org: 'Moove',
      type: 'Internship',
      year: '2024',
      period: 'Feb. – Jun. 2024',
      start: 'Feb. 2024',
      end: 'Jun. 2024',
      about: 'Private jet booking startup',
      place: 'Paris, hybrid',
      tracks: [
        {
          title: 'CRM module and Analytics page',
          text: 'Built a CRM module and an Analytics page from Figma mockups.',
        },
        { title: 'End-to-end tests', text: 'Set up end-to-end tests covering 20+ critical user journeys.' },
        {
          title: 'Bugs and optimizations',
          text: 'Fixed front-end and back-end bugs and optimized server-side processing.',
        },
      ],
      tags: ['React', 'TypeScript', 'Node.js', 'Prisma', 'SQL', 'Figma', 'E2E testing'],
    },
    {
      id: 'optivvia',
      kind: 'job',
      title: 'Full Stack .NET Developer',
      org: 'Optivvia',
      type: 'Work-study',
      year: '2023',
      period: 'Oct. 2023 – Jan. 2024',
      start: 'Oct. 2023',
      end: 'Jan. 2024',
      about: 'Software for insurers',
      place: 'Paris',
      tracks: [
        {
          title: 'GeoRisk',
          text: 'Designed and built GeoRisk from scratch: an interactive map of insured sites and natural hazard zones.',
        },
        {
          title: 'GeoRisk integration',
          text: "Integrated GeoRisk into Optivvia's product to help insurers advise their clients.",
        },
      ],
      tags: ['C#', '.NET', 'JavaScript', 'Google Maps API'],
    },
    {
      id: 'direct-emploi',
      kind: 'job',
      title: 'Full Stack Developer',
      org: 'Direct Emploi',
      type: 'Internship',
      year: '2022',
      period: 'Jun. – Dec. 2022',
      start: 'Jun. 2022',
      end: 'Dec. 2022',
      about: 'Job board',
      place: 'Paris',
      tracks: [
        { title: 'Migration to Symfony 6', text: 'Migrated the back end from Symfony 2 to Symfony 6 and PHP 8.' },
        { title: 'Rebuilding 30 pages', text: 'Rebuilt 30+ pages to match a new design.' },
      ],
      tags: ['PHP', 'Symfony', 'JavaScript', 'HTML / CSS', 'SQL'],
    },
    {
      id: 'epitech',
      kind: 'school',
      short: 'Epitech',
      title: 'Epitech Paris',
      org: "5-year master's-level program",
      type: 'Education',
      year: '2021',
      period: '2021 – 2026',
      start: '2021',
      end: '2026',
      about: "5-year master's-level program",
      place: 'Paris',
      tracks: [
        {
          title: 'Project-based learning',
          text: 'Five years of project-based learning: C, C++, networking, systems, web and mobile.',
        },
      ],
      tags: ['C', 'C++', 'Networking', 'Systems', 'Web', 'Mobile'],
    },
    {
      id: 'bit',
      kind: 'school',
      short: 'BIT',
      title: 'Beijing Institute of Technology',
      org: 'International year in Beijing',
      type: 'Education',
      year: '2024',
      period: '2024 – 2025',
      start: '2024',
      end: '2025',
      about: 'International year',
      place: 'Beijing',
      tracks: [
        {
          title: 'International year',
          text: "A year of computer science studies in Beijing, as part of Epitech's international program.",
        },
      ],
      tags: [],
    },
  ],
  projects: [
    {
      id: 'xrpl',
      title: 'XRPL Visualizer',
      image: img('xrpl-globe.jpg'),
      imageAlt:
        '3D globe of the XRP Ledger: transaction arcs fire from the surface and a ring of blocks circles the equator.',
      year: '2026',
      context: 'Hack the Block 2026, Paris Blockchain Week, team of two',
      prize: 'Pixel Meets Chain bounty, €1,000',
      description:
        'The XRP Ledger in real-time 3D. Every validated transaction fires a glowing arc from the surface of the globe, and every closed ledger joins a ring of blocks around the equator. XRPL Commons awarded it the most visually stunning XRPL experience, and we then presented it at XRPL Academic Insight and Paris Blockchain Week.',
      detail:
        'My part: everything except the City view and the courses. The globe and its shaders, the transaction arcs, the block ring, ledger search and the real-time WebSocket connection to the network.',
      tags: xrplTags,
      links: xrplLinks,
    },
    {
      id: 'cube-monde',
      title: 'Cube Monde',
      image: img('cube-monde.jpg'),
      imageAlt: 'Generated voxel landscape: a waterfall runs down a wooded hill.',
      year: '2026',
      context: 'Side project built by two, on weekends, since Aug. 2026',
      status: 'In development',
      description:
        'A co-op voxel adventure game. The whole world is generated from a seed: terrain, rivers, lakes, waterfalls and vegetation. The generator is written in native C++ to keep up, and water, sky and lighting run on custom shaders.',
      tags: ['Godot 4', 'GDScript', 'C++', 'GDExtension', 'Shaders', 'Procedural generation'],
      links: [],
      note: 'Private repository for now',
    },
    {
      id: 'epiplace',
      title: 'EpiPlace',
      image: img('epiplace.png'),
      imageAlt: 'Illustration of a collaborative pixel canvas with a Discord command.',
      year: 'Epitech',
      context: 'Epitech project, cloud computing, team of two',
      description:
        'A collaborative pixel canvas in the spirit of r/place, playable from Discord and from the web. Fully serverless on Google Cloud: Cloud Functions, Pub/Sub, Firestore, Cloud Storage and API Gateway, all described in Terraform.',
      tags: epiplaceTags,
      links: [{ kind: 'code', href: 'https://github.com/Noahxel/EpiPlace' }],
    },
    {
      id: 'area',
      title: 'Area',
      image: img('area.jpg'),
      imageAlt: 'Area illustration: actions connected to reactions.',
      year: 'Epitech',
      context: 'Epitech project, React and Node.js',
      description:
        'An automation platform in the spirit of IFTTT or Zapier: connect services together and trigger reactions from actions.',
      tags: ['React', 'Node.js', 'TypeScript', 'REST API'],
      links: [{ kind: 'code', href: 'https://github.com/Noahxel/Area' }],
    },
    {
      id: 'r-type',
      title: 'R-Type',
      image: img('rtype.jpg'),
      imageAlt: 'R-Type screenshot: spaceships in space.',
      year: 'Epitech',
      context: 'Epitech project, C++ and networking',
      description: "A cross-platform, networked multiplayer remake of the classic 1987 shoot 'em up.",
      tags: ['C++', 'SFML', 'Networking', 'Multiplayer'],
      links: [{ kind: 'code', href: 'https://github.com/Noahxel/R-Type' }],
    },
    {
      id: 'zappy',
      title: 'Zappy',
      image: img('zappy.jpg'),
      imageAlt: 'Zappy screenshot: a tiled map with resources and players.',
      year: 'Epitech',
      context: 'Epitech project, C, C++ and Python',
      description: 'A zero-player network game: a C server, a C++ graphical client and Python AIs competing in teams.',
      tags: ['C', 'C++', 'Python', 'Networking', 'AI'],
      links: [{ kind: 'code', href: 'https://github.com/Noahxel/Zappy' }],
    },
  ],
  playlists: [
    {
      id: 'front-end',
      title: 'Front-end',
      description: 'Web interfaces, from React to Three.js.',
      items: [
        { name: 'React', at: ['moove', 'etna-assistant', 'area', 'epiplace'] },
        { name: 'TypeScript', at: ['etna-intern', 'etna-assistant', 'moove', 'area'] },
        { name: 'JavaScript', at: ['optivvia', 'direct-emploi'] },
        { name: 'Three.js', at: ['xrpl'] },
        { name: 'Vue.js', at: ['etna-assistant'] },
        { name: 'Tailwind CSS', at: [] },
        { name: 'HTML / CSS', at: ['direct-emploi'] },
      ],
    },
    {
      id: 'mobile',
      title: 'Mobile',
      description: 'React Native, then the basics of Flutter and native.',
      items: [
        { name: 'React Native', at: ['etna-intern'] },
        { name: 'Flutter (basics)', at: ['etna-intern'] },
        { name: 'Kotlin & Swift (basics)', at: ['etna-intern'] },
        { name: 'Expo', at: [] },
      ],
    },
    {
      id: 'back-end',
      title: 'Back-end',
      description: 'APIs, servers and data access.',
      items: [
        { name: 'Node.js', at: ['moove', 'area'] },
        { name: 'Bun & Hono', at: ['xrpl'] },
        { name: 'Prisma', at: ['moove'] },
        { name: 'REST APIs', at: ['area'] },
        { name: 'PHP / Symfony', at: ['direct-emploi'] },
        { name: 'C# / .NET', at: ['optivvia'] },
        { name: 'Express', at: [] },
      ],
    },
    {
      id: 'data',
      title: 'Data',
      description: 'Relational and NoSQL databases.',
      items: [
        { name: 'SQL', at: ['moove', 'direct-emploi'] },
        { name: 'SQLite', at: ['xrpl'] },
        { name: 'Firestore', at: ['epiplace'] },
        { name: 'PostgreSQL', at: [] },
        { name: 'MySQL', at: [] },
        { name: 'MongoDB', at: [] },
      ],
    },
    {
      id: 'cloud',
      title: 'Cloud & DevOps',
      description: 'Containers, cloud and shipping.',
      items: [
        { name: 'Docker', at: ['etna-intern'] },
        { name: 'Google Cloud & Terraform', at: ['epiplace'] },
        { name: 'Vercel', at: ['xrpl'] },
        { name: 'Linux / Bash', at: ['etna-assistant'] },
        { name: 'GitHub Actions, CI/CD', at: [] },
      ],
    },
    {
      id: 'also',
      title: 'Also',
      description: 'C++, game development, blockchain and AI agents.',
      items: [
        { name: 'C / C++', at: ['cube-monde', 'r-type', 'zappy'] },
        { name: 'Python', at: ['etna-intern', 'zappy'] },
        { name: 'Godot', at: ['cube-monde'] },
        { name: 'Solidity', at: ['etna-intern'] },
        { name: 'XRPL', at: ['xrpl'] },
        { name: 'AI agents', at: ['etna-intern'] },
        { name: 'E2E testing', at: ['moove'] },
      ],
    },
    {
      id: 'languages',
      title: 'Languages',
      description: 'French native, English fluent, Spanish basic.',
      items: [
        { name: 'French, native', at: [] },
        { name: 'English, fluent', at: [] },
        { name: 'Spanish, basic', at: [] },
      ],
    },
  ],
  about: {
    paragraphs: [
      "I'm a full stack developer trained at Epitech in Paris, with an international year at the Beijing Institute of Technology. Since 2022, I've worked on a job board, a mapping tool for insurers and a private jet booking platform.",
      "Today I'm the technical and teaching lead at ETNA. I lead a team of assistants, support students and build the tools that save us time. Teaching taught me to document, to explain my choices and to leave a project readable for whoever takes it over.",
      'Alongside my job, I take on freelance work, about two days a week and fully remote.',
    ],
    nowTitle: 'Right now',
    now: [
      'Technical & teaching lead at ETNA',
      'Cube Monde, a co-op voxel game, on weekends',
      'Open to freelance work, 2 days a week',
    ],
    interestsTitle: 'Outside of code',
    interests: ['Music', 'Climbing', 'Cooking', 'Cinema', 'Game development'],
  },
  contact: {
    label: 'Work with me',
    title: 'Got a project for me?',
    text: 'I take on freelance work alongside my job, about two days a week and fully remote: web and mobile apps, MVPs, internal tools, redesigns. Drop me a line, I reply quickly.',
    emailLabel: 'Send an email',
    maltLabel: 'My Malt profile',
    form: {
      name: 'Name',
      email: 'Email',
      message: 'Message',
      placeholder: 'A few words about your project and your timeline…',
      submit: 'Send',
      sending: 'Sending…',
      success: "Thanks, your message is on its way. I'll get back to you soon.",
      error: `Sending failed. Email me directly at ${links.email}.`,
      cooldown: 'You just sent a message. Please try again in a few minutes.',
    },
  },
  footer: { rights: '© 2026 Noah Le Veve', source: 'Site source code' },
}

export const content: Record<Lang, Content> = { fr, en }
