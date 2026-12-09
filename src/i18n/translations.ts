export type Language = 'en' | 'fr' | 'de';

export interface TranslationSchema {
  langLabel: string;
  nav: {
    overview: string;
    architecture: string;
    solidity: string;
    benefits: string;
    contact: string;
    cta: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    shareLabel: string;
    shareCopied: string;
    shareText: string;
    imageAlt: string;
  };
  specs: Array<{
    value: string;
    label: string;
    detail: string;
  }>;
  overview: {
    kicker: string;
    title: string;
    description: string;
  };
  architecture: {
    kicker: string;
    title: string;
    subtitle: string;
    cards: Array<{
      index: string;
      title: string;
      summary: string;
      meta: string;
    }>;
    nodeImageAlt: string;
    sealImageAlt: string;
  };
  solidity: {
    kicker: string;
    title: string;
    subtitle: string;
    formulaCard: {
      index: string;
      title: string;
      formula: string;
      explanation: string;
      variables: Array<{
        symbol: string;
        meaning: string;
      }>;
    };
    poaCard: {
      index: string;
      title: string;
      explanation: string;
      meta: string;
    };
    quote: string;
    stackTitle: string;
    stackSubtitle: string;
    prevLabel: string;
    nextLabel: string;
  };
  benefits: {
    kicker: string;
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      description: string;
      metric: string;
      context: string;
    }>;
    useCasesTitle: string;
    useCases: Array<{
      sector: string;
      detail: string;
    }>;
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    channelsTitle: string;
    channelsNote: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      orgLabel: string;
      orgPlaceholder: string;
      topicLabel: string;
      topics: string[];
      messageLabel: string;
      messagePlaceholder: string;
      submitIdle: string;
      submitSending: string;
      successTitle: string;
      successBody: string;
      sendAnother: string;
      errors: {
        invalidName: string;
        invalidEmail: string;
        invalidMessage: string;
        mailgunNotConfigured: string;
        rateLimited: string;
        generic: string;
      };
    };
  };
  footer: {
    tagline: string;
    socialTitle: string;
    navigationTitle: string;
    languageTitle: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  en: {
    langLabel: 'English',
    nav: {
      overview: 'Overview',
      architecture: 'Architecture',
      solidity: 'Persistence',
      benefits: 'Benefits',
      contact: 'Contact',
      cta: 'Request Briefing',
    },
    hero: {
      kicker: 'Permanent Web3 Storage Protocol · L1 Endurance · DIDIT & NFT Custody',
      title: 'Permanent long-term storage and discovery protocol.',
      subtitle:
        'Minb LongStorage is a decentralized network and protocol built around permanent Layer 1 archival storage (200+ years), with optional renewable Layer 2 pinning (1–5 years). Store, explore, play, or sell music, video, text, and documents—from Web2 uploads to direct CID/SID and NFT links.',
      primaryCta: 'Start a Technical Inquiry',
      secondaryCta: 'Explore Architecture',
      shareLabel: 'Share',
      shareCopied: 'Link copied',
      shareText:
        'Minb LongStorage — Permanent L1 storage protocol (200+ yrs) with Web2-to-Web3 bridge, music/video/text discovery, DIDIT identity, and NFT value.',
      imageAlt: 'Minimalist data archival corridor with brushed aluminum storage monoliths',
    },
    specs: [
      {
        value: '200+ Yrs',
        label: 'Permanent L1 Flagship',
        detail: 'One-time Storage Endowment with Proof of Access',
      },
      {
        value: '1–5 Yrs',
        label: 'Optional L2 Pinning',
        detail: 'Renewable IPFS/edge cycles for active short-term use',
      },
      {
        value: 'Web2 → Web3',
        label: 'Media, CID/SID & NFT',
        detail: 'Music, video, text, documents, or existing Web3 links',
      },
      {
        value: 'Wallet + DIDIT',
        label: 'Protocol Security',
        detail: 'Smart contract ownership with DIDIT identity check',
      },
    ],
    overview: {
      kicker: 'A Complete Network & Protocol',
      title: 'Built for permanent preservation, open content exploration, and Web3 ownership.',
      description:
        'More than passive cloud space, Minb LongStorage operates as a unified network and protocol where users store, explore, and play all types of media—music, video, text, and archives. Migrate seamlessly from Web2 by uploading files or connect directly in Web3 via CID/SID or NFT, backed by a smart contract, DIDIT identity validation, and your own wallet.',
    },
    architecture: {
      kicker: 'Protocol Architecture',
      title: 'Centuries-scale L1 permanence with optional L2 flexibility.',
      subtitle:
        'While optional Layer 2 pinning handles renewable 1–5 year cycles, our core attraction is permanent Layer 1 storage engineered to outlast centralized platforms.',
      cards: [
        {
          index: '01.',
          title: 'Permanent L1 (200+ Years) & Optional L2 (1–5 Years)',
          summary:
            'Our flagship Layer 1 uses Arweave and Irys endowment economics for permanent 200+ year preservation without recurring renewals. Layer 2 remains available as an option for renewable 1–5 year IPFS pinning and edge delivery.',
          meta: 'L1 Permanent Endowment · L2 Renewable Option',
        },
        {
          index: '02.',
          title: 'Music, Video, Text & Direct CID / NFT Linking',
          summary:
            'Store and monetize diverse file formats—audio tracks, video streams, books, text records, or datasets. Upload directly from Web2 or attach existing Web3 CIDs, SIDs, and NFTs with zero duplication.',
          meta: 'Music · Video · Text · Web2 & Web3 Ingest',
        },
        {
          index: '03.',
          title: 'Smart Contract, Wallet & DIDIT Identity',
          summary:
            'Every user operates through a dedicated smart contract. Security, signing (EIP-712), and ownership remain inside your Web3 wallet, reinforced by DIDIT identity verification.',
          meta: 'Smart Contract · DIDIT · Self-Custody Wallet',
        },
        {
          index: '04.',
          title: 'Open Protocol Explorer & Web Playback',
          summary:
            'As a complete network and protocol, public music, videos, and texts can be searched, explored, and played directly on the web—while private files remain visible only to authorized recipients.',
          meta: 'Search & Playback · Public or Private Access',
        },
      ],
      nodeImageAlt: 'Precision modular optical storage array arranged in a geometric grid',
      sealImageAlt: 'Aerospace aluminum and optical glass cryptographic prism module',
    },
    solidity: {
      kicker: 'Technical Solidity & Persistence',
      title: 'Is it true? The mathematical model behind 200+ year persistence.',
      subtitle:
        'Minb LongStorage relies not on commercial promises, but on a decentralized persistence architecture designed to last centuries. Our Storage Endowment model mathematically guarantees the availability of your data across a world-class infrastructure network.',
      formulaCard: {
        index: '01.',
        title: 'Endowment Sustainability Formula',
        formula: 'Endowment(t) = P₀ × (1 - δ)ᵗ + R(staking)',
        explanation:
          'Persistence for 200+ years is guaranteed by the Storage Endowment model in our L1 layer, balancing hardware storage deflation with staking yield on retained capital.',
        variables: [
          { symbol: 'P₀', meaning: 'Initial one-time archival payment' },
          {
            symbol: 'δ (~30%/yr)',
            meaning: "Historical deflation rate of storage hardware cost per Kryder's Law",
          },
          { symbol: 'R(staking)', meaning: 'Yield generated by staking on retained capital' },
        ],
      },
      poaCard: {
        index: '02.',
        title: 'Proof of Access (PoA)',
        explanation:
          'To mine a new block, network nodes must cryptographically present a random block from the past. This forces miners to store old and unpopular files (such as your personal documents), ensuring permanent redundancy without relying on central servers.',
        meta: 'Cryptographic Challenge · Permanent Redundancy',
      },
      quote:
        'In cryptography we trust: the system self-regulates economically through game-theory incentives.',
      stackTitle: 'Technological Infrastructure & Standards',
      stackSubtitle:
        'World-class storage, identity, smart contract, and settlement layers powering Minb LongStorage.',
      prevLabel: 'Scroll technologies left',
      nextLabel: 'Scroll technologies right',
    },
    benefits: {
      kicker: 'Capabilities & Benefits',
      title: 'Store, encrypt, explore, sell, and anchor real value in NFTs.',
      subtitle:
        'Designed for anyone passionate about Web3 or seeking permanent preservation for music, video, text, and digital records.',
      items: [
        {
          title: 'Encrypt & Share Privately',
          description:
            'Protect sensitive text documents, private videos, or unreleased music with AES-256 encryption so only authorized recipients can decrypt and view them.',
          metric: 'AES-256',
          context: 'Private wallet-authorized access',
        },
        {
          title: 'Explore & Play Public Content on the Web',
          description:
            'Discover and stream public music, video, text, and archival collections across the Minb LongStorage protocol directly from any browser.',
          metric: 'Explore & Play',
          context: 'Music · Video · Text · Archives',
        },
        {
          title: 'Sell Digital Media & Files On-Chain',
          description:
            'List and sell music releases, video productions, written works, or datasets directly under smart contract custody.',
          metric: 'Sell & Trade',
          context: 'Direct creator monetization',
        },
        {
          title: 'Real Value Stored in the NFT',
          description:
            'Assign real, verifiable economic value to your preserved files and store that value directly inside the associated NFT.',
          metric: 'NFT Value',
          context: 'On-chain backed asset',
        },
      ],
      useCasesTitle: 'Supported Formats & Network Scenarios',
      useCases: [
        {
          sector: 'Music & Audio Releases',
          detail: 'Preserve master tracks permanently on L1, stream publicly on the web, or sell NFT editions.',
        },
        {
          sector: 'Video & Film Archives',
          detail: 'Store high-integrity video assets for centuries or share encrypted screeners privately.',
        },
        {
          sector: 'Text, Books & Records',
          detail: 'Publish permanent articles, manuscripts, and legal documents indexed for search.',
        },
        {
          sector: 'Web2 → Web3 CID & NFTs',
          detail: 'Bridge local files or attach existing CIDs/NFTs directly to your smart contract.',
        },
      ],
    },
    contact: {
      kicker: 'Connect With Us',
      title: 'Questions about Minb LongStorage?',
      subtitle:
        'Send a technical or partnership inquiry directly to the Minb LongStorage team via our server-side Mailgun relay.',
      channelsTitle: 'Official Channels',
      channelsNote:
        'Follow Minb LongStorage updates on permanent L1 storage, Web3 media discovery, smart contracts, and protocol releases.',
      form: {
        nameLabel: 'Full Name',
        namePlaceholder: 'Ada Lovelace',
        emailLabel: 'Email Address',
        emailPlaceholder: 'you@organization.com',
        orgLabel: 'Organization or Project (Optional)',
        orgPlaceholder: 'Web3 Project, Studio, or Personal Archive',
        topicLabel: 'Inquiry Topic',
        topics: [
          'Permanent L1 Storage (200+ Years)',
          'Web2 to Web3 File, CID & NFT Migration',
          'Music, Video & Text Publishing / Sales',
          'Smart Contract, DIDIT & Wallet Integration',
        ],
        messageLabel: 'Message',
        messagePlaceholder:
          'Tell us what media or files you want to preserve, explore, or sell, or ask about our L1 endowment model...',
        submitIdle: 'Send Inquiry via Mailgun',
        submitSending: 'Dispatching Message...',
        successTitle: 'Inquiry dispatched successfully',
        successBody:
          'Your message has been delivered through Mailgun. Our team will reply to your email address shortly.',
        sendAnother: 'Send another message',
        errors: {
          invalidName: 'Please enter your name (at least 2 characters).',
          invalidEmail: 'Please enter a valid email address.',
          invalidMessage: 'Please write a message of at least 10 characters.',
          mailgunNotConfigured:
            'Mailgun credentials are not yet configured on this server. Add MAILGUN_API_KEY, MAILGUN_DOMAIN, MAILGUN_FROM_EMAIL, and MAILGUN_TO_EMAIL to your environment to activate live delivery.',
          rateLimited: 'Too many submissions in a short period. Please wait a few minutes.',
          generic: 'Could not send your message right now. Please verify your details and try again.',
        },
      },
    },
    footer: {
      tagline:
        'Decentralized network and protocol for permanent L1 storage (200+ yrs), optional L2 pinning, Web3 media playback, DIDIT identity, and NFT value.',
      socialTitle: 'Social',
      navigationTitle: 'Sections',
      languageTitle: 'Language',
      copyright: 'Minb LongStorage. All rights reserved.',
    },
  },
  fr: {
    langLabel: 'Français',
    nav: {
      overview: 'Aperçu',
      architecture: 'Architecture',
      solidity: 'Pérennité',
      benefits: 'Avantages',
      contact: 'Contact',
      cta: 'Demander un Briefing',
    },
    hero: {
      kicker: 'Protocole de Stockage Permanent Web3 · Couche L1 · DIDIT & NFT',
      title: 'Protocole de stockage permanent et d’exploration Web3.',
      subtitle:
        'Minb LongStorage est un réseau et un protocole conçus autour du stockage permanent en couche L1 (200+ ans), avec option renouvelable en couche L2 (1–5 ans). Stockez, explorez, lisez ou vendez musique, vidéo, texte et archives—du Web2 au Web3 par CID/SID et NFT.',
      primaryCta: 'Envoyer une Demande Technique',
      secondaryCta: 'Explorer l’Architecture',
      shareLabel: 'Partager',
      shareCopied: 'Lien copié',
      shareText:
        'Minb LongStorage — Protocole de stockage permanent L1 (200+ ans), pont Web2-Web3, lecture musique/vidéo/texte, identité DIDIT et valeur NFT.',
      imageAlt: 'Couloir minimaliste d’archivage de données avec baies en aluminium brossé',
    },
    specs: [
      {
        value: '200+ Ans',
        label: 'L1 Permanent Phare',
        detail: 'Dotation unique Storage Endowment & Proof of Access',
      },
      {
        value: '1–5 Ans',
        label: 'Option L2 Renouvelable',
        detail: 'Cycles IPFS/edge flexibles pour besoins actifs',
      },
      {
        value: 'Web2 → Web3',
        label: 'Médias, CID/SID & NFT',
        detail: 'Musique, vidéo, texte ou liens Web3 existants',
      },
      {
        value: 'Wallet + DIDIT',
        label: 'Sécurité Protocole',
        detail: 'Contrat intelligent avec vérification d’identité DIDIT',
      },
    ],
    overview: {
      kicker: 'Un Réseau et un Protocole Complets',
      title: 'Conçu pour la préservation permanente, l’exploration de contenus et la souveraineté Web3.',
      description:
        'Bien plus qu’un simple espace de stockage, Minb LongStorage forme un réseau et un protocole où chacun peut déposer, explorer et lire tout type de contenu—musique, vidéo, texte et documents. Migrez depuis le Web2 ou connectez vos CID/SID et NFT directement sous contrat intelligent, identité DIDIT et portefeuille personnel.',
    },
    architecture: {
      kicker: 'Architecture du Protocole',
      title: 'Permanence L1 sur plusieurs siècles et souplesse optionnelle L2.',
      subtitle:
        'Si la couche L2 offre en option des cycles renouvelables de 1 à 5 ans, le véritable atout du protocole réside dans le stockage permanent L1 conçu pour traverser les siècles.',
      cards: [
        {
          index: '01.',
          title: 'L1 Permanent (200+ Ans) & Option L2 (1–5 Ans)',
          summary:
            'Notre couche L1 phare s’appuie sur Arweave et Irys pour une préservation permanente de 200+ ans sans renouvellement récurrent. La couche L2 reste disponible en option pour l’épinglage IPFS renouvelable sur 1 à 5 ans.',
          meta: 'Dotation Permanente L1 · Option L2 Renouvelable',
        },
        {
          index: '02.',
          title: 'Musique, Vidéo, Texte & Lien Direct CID / NFT',
          summary:
            'Stockez et vendez de nombreux formats : pistes audio, vidéos, textes, livres ou jeux de données. Importez depuis le Web2 ou attachez directement un CID/SID ou un NFT existant.',
          meta: 'Musique · Vidéo · Texte · Web2 & Web3',
        },
        {
          index: '03.',
          title: 'Contrat Intelligent, Wallet & Identité DIDIT',
          summary:
            'Chaque utilisateur dispose d’un contrat intelligent dédié. Connexions, signatures (EIP-712) et sécurité restent dans votre portefeuille Web3 avec validation d’identité DIDIT.',
          meta: 'Contrat Intelligent · DIDIT · Portefeuille Souverain',
        },
        {
          index: '04.',
          title: 'Explorateur de Protocole & Lecture Web',
          summary:
            'Véritable réseau ouvert, le protocole permet de rechercher, explorer et lire musiques, vidéos et textes publics directement sur le web, tandis que les fichiers privés restent réservés aux destinataires autorisés.',
          meta: 'Recherche & Lecture · Accès Public ou Privé',
        },
      ],
      nodeImageAlt: 'Matrice modulaire de stockage optique de précision en grille géométrique',
      sealImageAlt: 'Module prisme cryptographique en aluminium aérospatial et verre optique',
    },
    solidity: {
      kicker: 'Solidité Technique & Pérennité',
      title: 'Est-ce réel ? Le modèle mathématique de la persistance à 200+ ans.',
      subtitle:
        'Minb LongStorage ne repose pas sur des promesses commerciales, mais sur une architecture décentralisée conçue pour durer des siècles. Notre modèle Storage Endowment garantit mathématiquement la disponibilité de vos données sur un réseau d’infrastructure mondial.',
      formulaCard: {
        index: '01.',
        title: 'Formule de Durabilité Endowment',
        formula: 'Endowment(t) = P₀ × (1 - δ)ᵗ + R(staking)',
        explanation:
          'La persistance sur plus de 200 ans est garantie par le modèle Storage Endowment de la couche L1, équilibrant la baisse historique du coût matériel avec le rendement du staking.',
        variables: [
          { symbol: 'P₀', meaning: 'Paiement initial unique d’archivage' },
          {
            symbol: 'δ (~30%/an)',
            meaning: 'Taux de déflation historique du coût de stockage matériel (loi de Kryder)',
          },
          { symbol: 'R(staking)', meaning: 'Rendement généré par le staking du capital retenu' },
        ],
      },
      poaCard: {
        index: '02.',
        title: 'Proof of Access (PoA)',
        explanation:
          'Pour miner un nouveau bloc, les nœuds du réseau doivent présenter cryptographiquement un bloc aléatoire du passé. Cela oblige les mineurs à conserver les fichiers anciens et peu populaires (comme vos documents personnels), garantissant une redondance permanente sans serveurs centraux.',
        meta: 'Preuve Cryptographique · Redondance Permanente',
      },
      quote:
        'En cryptographie nous avons confiance : le système s’autorégule économiquement grâce aux incitations de la théorie des jeux.',
      stackTitle: 'Infrastructure Technologique & Standards',
      stackSubtitle:
        'Couches de stockage, d’identité, de contrats intelligents et de règlement qui soutiennent Minb LongStorage.',
      prevLabel: 'Faire défiler vers la gauche',
      nextLabel: 'Faire défiler vers la droite',
    },
    benefits: {
      kicker: 'Capacités & Avantages',
      title: 'Stocker, chiffrer, explorer, vendre et ancrer une valeur réelle dans vos NFT.',
      subtitle:
        'Pensé pour toute personne intéressée par le Web3 ou souhaitant préserver durablement musique, vidéo, texte et archives.',
      items: [
        {
          title: 'Chiffrement & Partage Privé',
          description:
            'Protégez textes confidentiels, vidéos privées ou morceaux inédits en AES-256 afin que seul le destinataire autorisé puisse les consulter.',
          metric: 'AES-256',
          context: 'Accès privé autorisé',
        },
        {
          title: 'Explorer & Lire les Contenus Publics sur le Web',
          description:
            'Parcourez et écoutez musiques, vidéos, textes et archives publiques sur le réseau Minb LongStorage directement depuis votre navigateur.',
          metric: 'Explorer & Lire',
          context: 'Musique · Vidéo · Texte · Archives',
        },
        {
          title: 'Vendre Médias & Fichiers sur la Chaîne',
          description:
            'Proposez à la vente albums musicaux, œuvres vidéo, écrits ou jeux de données sous la garde de votre contrat intelligent.',
          metric: 'Vendre & Échanger',
          context: 'Monétisation directe',
        },
        {
          title: 'Valeur Réelle Stockée dans le NFT',
          description:
            'Attribuez une valeur économique réelle et vérifiable à vos fichiers et enregistrez cette valeur au cœur du NFT associé.',
          metric: 'Valeur NFT',
          context: 'Actif adossé sur la chaîne',
        },
      ],
      useCasesTitle: 'Formats Pris en Charge & Usages du Réseau',
      useCases: [
        {
          sector: 'Musique & Audio',
          detail: 'Archivez vos masters en L1 permanent, diffusez-les sur le web ou vendez des éditions NFT.',
        },
        {
          sector: 'Vidéo & Audiovisuel',
          detail: 'Conservez vos œuvres vidéo sur le long terme ou partagez des aperçus chiffrés.',
        },
        {
          sector: 'Texte, Livres & Documents',
          detail: 'Publiez manuscrits, articles et registres durables indexés pour la recherche.',
        },
        {
          sector: 'Pont Web2 → Web3 CID & NFT',
          detail: 'Importez vos fichiers locaux ou reliez directement vos CID et NFT au contrat intelligent.',
        },
      ],
    },
    contact: {
      kicker: 'Nous Contacter',
      title: 'Une question sur Minb LongStorage ?',
      subtitle:
        'Envoyez une demande technique ou de partenariat directement à l’équipe Minb LongStorage via notre relais serveur Mailgun.',
      channelsTitle: 'Réseaux Officiels',
      channelsNote:
        'Suivez les actualités de Minb LongStorage sur le stockage permanent L1, l’exploration multimédia et les outils Web3.',
      form: {
        nameLabel: 'Nom Complet',
        namePlaceholder: 'Marie Curie',
        emailLabel: 'Adresse E-mail',
        emailPlaceholder: 'vous@organisation.com',
        orgLabel: 'Organisation ou Projet (Optionnel)',
        orgPlaceholder: 'Projet Web3, Studio ou Archive Personnelle',
        topicLabel: 'Sujet de la Demande',
        topics: [
          'Stockage Permanent L1 (200+ Ans)',
          'Migration Web2 vers Web3 (Fichiers / CID / NFT)',
          'Publication & Vente (Musique, Vidéo, Texte)',
          'Contrat Intelligent, DIDIT & Portefeuille',
        ],
        messageLabel: 'Message',
        messagePlaceholder:
          'Décrivez vos contenus (musique, vidéo, texte), vos besoins L1 ou vos questions sur le protocole...',
        submitIdle: 'Envoyer via Mailgun',
        submitSending: 'Envoi en cours...',
        successTitle: 'Message transmis avec succès',
        successBody:
          'Votre demande a bien été envoyée via Mailgun. Notre équipe vous répondra rapidement par e-mail.',
        sendAnother: 'Envoyer un autre message',
        errors: {
          invalidName: 'Veuillez saisir votre nom (au moins 2 caractères).',
          invalidEmail: 'Veuillez saisir une adresse e-mail valide.',
          invalidMessage: 'Veuillez rédiger un message d’au moins 10 caractères.',
          mailgunNotConfigured:
            'Les identifiants Mailgun ne sont pas encore configurés sur le serveur. Ajoutez MAILGUN_API_KEY, MAILGUN_DOMAIN, MAILGUN_FROM_EMAIL et MAILGUN_TO_EMAIL.',
          rateLimited: 'Trop de requêtes en peu de temps. Veuillez patienter quelques minutes.',
          generic: 'Impossible d’envoyer le message pour le moment. Veuillez réessayer.',
        },
      },
    },
    footer: {
      tagline:
        'Réseau et protocole décentralisés pour le stockage permanent L1 (200+ ans), l’option L2, la lecture multimédia Web3, l’identité DIDIT et la valeur NFT.',
      socialTitle: 'Réseaux',
      navigationTitle: 'Sections',
      languageTitle: 'Langue',
      copyright: 'Minb LongStorage. Tous droits réservés.',
    },
  },
  de: {
    langLabel: 'Deutsch',
    nav: {
      overview: 'Überblick',
      architecture: 'Architektur',
      solidity: 'Beständigkeit',
      benefits: 'Vorteile',
      contact: 'Kontakt',
      cta: 'Briefing Anfragen',
    },
    hero: {
      kicker: 'Permanentes Web3-Speicherprotokoll · L1-Beständigkeit · DIDIT & NFT',
      title: 'Permanentes Langzeitspeicher- und Entdeckungsprotokoll.',
      subtitle:
        'Minb LongStorage ist ein vollständiges Netzwerk und Protokoll rund um permanenten Layer-1-Speicher (200+ Jahre) mit optionalem erneuerbarem Layer-2-Pinning (1–5 Jahre). Speichern, entdecken, abspielen oder verkaufen Sie Musik, Videos, Texte und Dokumente—von Web2-Uploads bis zu direkten CID/SID- und NFT-Verknüpfungen.',
      primaryCta: 'Technische Anfrage Senden',
      secondaryCta: 'Architektur Entdecken',
      shareLabel: 'Teilen',
      shareCopied: 'Link kopiert',
      shareText:
        'Minb LongStorage — Permanentes L1-Speicherprotokoll (200+ Jahre) mit Web2-zu-Web3-Brücke, Musik/Video/Text-Wiedergabe, DIDIT-Identität und NFT-Wert.',
      imageAlt: 'Minimalistischer Datenarchiv-Korridor mit Speichermodulen aus gebürstetem Aluminium',
    },
    specs: [
      {
        value: '200+ Jahre',
        label: 'Permanenter L1-Kern',
        detail: 'Einmaliges Storage Endowment mit Proof of Access',
      },
      {
        value: '1–5 Jahre',
        label: 'Optionale L2-Schicht',
        detail: 'Erneuerbare IPFS/Edge-Zyklen für aktiven Kurzzeitbedarf',
      },
      {
        value: 'Web2 → Web3',
        label: 'Medien, CID/SID & NFT',
        detail: 'Musik, Video, Text, Dokumente oder bestehende Web3-Links',
      },
      {
        value: 'Wallet + DIDIT',
        label: 'Protokollsicherheit',
        detail: 'Smart-Contract-Eigentum mit DIDIT-Identitätsprüfung',
      },
    ],
    overview: {
      kicker: 'Ein Vollständiges Netzwerk & Protokoll',
      title: 'Gebaut für permanente Bewahrung, offene Inhaltsentdeckung und Web3-Eigentum.',
      description:
        'Minb LongStorage ist mehr als reiner Speicherplatz: Es bildet ein dezentrales Netzwerk und Protokoll, in dem Nutzer alle Arten von Inhalten—Musik, Videos, Texte und Archive—speichern, durchsuchen und abspielen können. Migrieren Sie nahtlos aus Web2 oder verknüpfen Sie CIDs/SIDs und NFTs direkt mit Smart Contract, DIDIT-Prüfung und Ihrem Wallet.',
    },
    architecture: {
      kicker: 'Protokollarchitektur',
      title: 'Jahrhunderte-Beständigkeit in L1 mit optionaler L2-Flexibilität.',
      subtitle:
        'Während Layer 2 optional erneuerbare 1–5-Jahres-Zyklen abdeckt, liegt die eigentliche Stärke in unserem permanenten Layer-1-Speicher über Jahrhunderte hinweg.',
      cards: [
        {
          index: '01.',
          title: 'Permanentes L1 (200+ Jahre) & Optionales L2 (1–5 Jahre)',
          summary:
            'Unser Kernangebot Layer 1 nutzt Arweave- und Irys-Endowment-Ökonomie für dauerhafte 200+ Jahre ohne laufende Verlängerung. Layer 2 steht optional für erneuerbare 1–5-Jahres-IPFS-Zyklen bereit.',
          meta: 'Permanentes L1 Endowment · Optionale L2-Schicht',
        },
        {
          index: '02.',
          title: 'Musik, Video, Text & Direkte CID / NFT-Anbindung',
          summary:
            'Speichern und verkaufen Sie vielfältige Dateiformate: Audiospuren, Videos, Bücher, Textdokumente oder Datensätze. Laden Sie aus Web2 hoch oder binden Sie bestehende CIDs/SIDs und NFTs direkt an.',
          meta: 'Musik · Video · Text · Web2 & Web3',
        },
        {
          index: '03.',
          title: 'Smart Contract, Wallet & DIDIT-Identität',
          summary:
            'Jeder Nutzer interagiert über einen eigenen Smart Contract. Zugriff, EIP-712-Signaturen und Sicherheit liegen in Ihrem Wallet, gestärkt durch DIDIT-Identitätsprüfung.',
          meta: 'Smart Contract · DIDIT · Eigenes Wallet',
        },
        {
          index: '04.',
          title: 'Offener Protokoll-Explorer & Web-Wiedergabe',
          summary:
            'Als vollständiges Netzwerk lassen sich öffentliche Musik, Videos und Texte direkt im Web suchen, entdecken und abspielen—während private Dateien ausschließlich berechtigten Empfängern zugänglich bleiben.',
          meta: 'Suchen & Abspielen · Öffentlicher oder Privater Zugriff',
        },
      ],
      nodeImageAlt: 'Präzisions-Speicherarray mit optischen Modulen in geometrischem Raster',
      sealImageAlt: 'Kryptografisches Prismenmodul aus Luftfahrt-Aluminium und optischem Glas',
    },
    solidity: {
      kicker: 'Technische Solidität & Beständigkeit',
      title: 'Ist das wahr? Das mathematische Modell hinter 200+ Jahren Persistenz.',
      subtitle:
        'Minb LongStorage verlässt sich nicht auf kommerzielle Versprechen, sondern auf eine dezentrale Speicherarchitektur für Jahrhunderte. Unser Storage-Endowment-Modell garantiert die Verfügbarkeit Ihrer Daten mathematisch über eine erstklassige Infrastruktur.',
      formulaCard: {
        index: '01.',
        title: 'Formel für Endowment-Nachhaltigkeit',
        formula: 'Endowment(t) = P₀ × (1 - δ)ᵗ + R(staking)',
        explanation:
          'Die Beständigkeit über 200+ Jahre wird durch das Storage-Endowment-Modell unserer L1-Schicht gewährleistet, indem Hardware-Deflation und Staking-Erträge ausgeglichen werden.',
        variables: [
          { symbol: 'P₀', meaning: 'Einmalige Anfangszahlung für die Archivierung' },
          {
            symbol: 'δ (~30%/J.)',
            meaning: 'Historische Deflationsrate der Hardware-Speicherkosten nach Kryders Gesetz',
          },
          { symbol: 'R(staking)', meaning: 'Ertrag aus dem Staking des gebundenen Kapitals' },
        ],
      },
      poaCard: {
        index: '02.',
        title: 'Proof of Access (PoA)',
        explanation:
          'Um einen neuen Block zu minen, müssen Netzwerkknoten kryptografisch einen zufälligen Block aus der Vergangenheit vorweisen. Dies zwingt Miner dazu, alte und selten abgerufene Dateien (wie Ihre persönlichen Dokumente) dauerhaft vorzuhalten—ohne zentrale Server.',
        meta: 'Kryptografischer Nachweis · Dauerhafte Redundanz',
      },
      quote:
        'Auf Kryptografie vertrauen wir: Das System reguliert sich wirtschaftlich selbst durch spieltheoretische Anreize.',
      stackTitle: 'Technologische Infrastruktur & Standards',
      stackSubtitle:
        'Erstklassige Speicher-, Identitäts-, Smart-Contract- und Abwicklungsschichten hinter Minb LongStorage.',
      prevLabel: 'Technologien nach links scrollen',
      nextLabel: 'Technologien nach rechts scrollen',
    },
    benefits: {
      kicker: 'Funktionen & Vorteile',
      title: 'Speichern, verschlüsseln, entdecken, verkaufen und realen Wert im NFT sichern.',
      subtitle:
        'Entwickelt für Web3-Interessierte und alle, die Musik, Videos, Texte und digitale Werke dauerhaft bewahren möchten.',
      items: [
        {
          title: 'Verschlüsseln & Privat Teilen',
          description:
            'Schützen Sie vertrauliche Texte, private Videos oder unveröffentlichte Musik per AES-256-Verschlüsselung, sodass nur berechtigte Empfänger Zugriff haben.',
          metric: 'AES-256',
          context: 'Privater Wallet-Zugriff',
        },
        {
          title: 'Öffentliche Inhalte im Web Entdecken & Abspielen',
          description:
            'Durchsuchen und streamen Sie öffentliche Musik, Videos, Texte und Archive im Minb LongStorage Netzwerk direkt im Browser.',
          metric: 'Entdecken & Abspielen',
          context: 'Musik · Video · Text · Archive',
        },
        {
          title: 'Digitale Medien & Dateien On-Chain Verkaufen',
          description:
            'Verkaufen Sie Musikveröffentlichungen, Videoproduktionen, Texte oder Datensätze direkt über Ihren Smart Contract.',
          metric: 'Verkaufen & Handeln',
          context: 'Direkte Monetarisierung',
        },
        {
          title: 'Realer Wert im NFT Gespeichert',
          description:
            'Weisen Sie Ihren gespeicherten Dateien einen realen wirtschaftlichen Wert zu und verankern Sie diesen direkt im zugehörigen NFT.',
          metric: 'NFT-Wert',
          context: 'On-Chain hinterlegter Wert',
        },
      ],
      useCasesTitle: 'Unterstützte Formate & Netzwerkszenarien',
      useCases: [
        {
          sector: 'Musik & Audio',
          detail: 'Master-Tracks dauerhaft auf L1 sichern, im Web streamen oder als NFT verkaufen.',
        },
        {
          sector: 'Video & Filmarchive',
          detail: 'Hochwertige Videodateien über Jahrhunderte bewahren oder verschlüsselt teilen.',
        },
        {
          sector: 'Texte, Bücher & Nachweise',
          detail: 'Manuskripte, Artikel und Dokumente dauerhaft speichern und durchsuchbar machen.',
        },
        {
          sector: 'Web2 → Web3 CID & NFTs',
          detail: 'Lokale Dateien migrieren oder bestehende CIDs/NFTs direkt an Ihren Smart Contract binden.',
        },
      ],
    },
    contact: {
      kicker: 'Kontakt Aufnehmen',
      title: 'Fragen zu Minb LongStorage?',
      subtitle:
        'Senden Sie eine technische Anfrage oder Kooperationsanfrage direkt über unseren serverseitigen Mailgun-Relay an das Minb LongStorage Team.',
      channelsTitle: 'Offizielle Kanäle',
      channelsNote:
        'Verfolgen Sie Neuigkeiten von Minb LongStorage rund um permanenten L1-Speicher, Web3-Medienwiedergabe und Smart Contracts.',
      form: {
        nameLabel: 'Vollständiger Name',
        namePlaceholder: 'Konrad Zuse',
        emailLabel: 'E-Mail-Adresse',
        emailPlaceholder: 'sie@organisation.de',
        orgLabel: 'Organisation oder Projekt (Optional)',
        orgPlaceholder: 'Web3-Projekt, Studio oder Privates Archiv',
        topicLabel: 'Thema der Anfrage',
        topics: [
          'Permanenter L1-Speicher (200+ Jahre)',
          'Web2-zu-Web3 Migration (Dateien / CID / NFT)',
          'Musik, Video & Text Veröffentlichen / Verkaufen',
          'Smart Contract, DIDIT & Wallet-Integration',
        ],
        messageLabel: 'Nachricht',
        messagePlaceholder:
          'Beschreiben Sie Ihre Inhalte (Musik, Video, Text), gewünschte L1-Dauer oder Fragen zum Protokoll...',
        submitIdle: 'Über Mailgun Senden',
        submitSending: 'Nachricht wird gesendet...',
        successTitle: 'Anfrage erfolgreich übermittelt',
        successBody:
          'Ihre Nachricht wurde über Mailgun zugestellt. Unser Team antwortet in Kürze an Ihre E-Mail-Adresse.',
        sendAnother: 'Weitere Nachricht senden',
        errors: {
          invalidName: 'Bitte geben Sie Ihren Namen ein (mindestens 2 Zeichen).',
          invalidEmail: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
          invalidMessage: 'Bitte verfassen Sie eine Nachricht mit mindestens 10 Zeichen.',
          mailgunNotConfigured:
            'Mailgun-Zugangsdaten sind auf diesem Server noch nicht konfiguriert. Hinterlegen Sie MAILGUN_API_KEY, MAILGUN_DOMAIN, MAILGUN_FROM_EMAIL und MAILGUN_TO_EMAIL.',
          rateLimited: 'Zu viele Anfragen in kurzer Zeit. Bitte warten Sie einige Minuten.',
          generic: 'Nachricht konnte derzeit nicht gesendet werden. Bitte versuchen Sie es erneut.',
        },
      },
    },
    footer: {
      tagline:
        'Dezentrales Netzwerk und Protokoll für permanenten L1-Speicher (200+ Jahre), optionale L2-Schicht, Web3-Medienwiedergabe, DIDIT-Identität und NFT-Wert.',
      socialTitle: 'Kanäle',
      navigationTitle: 'Bereiche',
      languageTitle: 'Sprache',
      copyright: 'Minb LongStorage. Alle Rechte vorbehalten.',
    },
  },
};

export const SOCIAL_LINKS = [
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'Minb LongStorage',
    url: 'https://www.facebook.com/profile.php?id=61597237946619',
  },
  {
    id: 'twitter',
    label: 'X (Twitter)',
    handle: '@web3minb',
    url: 'https://twitter.com/web3minb',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@web3minb',
    url: 'https://www.instagram.com/web3minb/',
  },
] as const;
