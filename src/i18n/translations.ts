export type Language = 'en' | 'fr' | 'de';

export interface TranslationSchema {
  langLabel: string;
  nav: {
    overview: string;
    architecture: string;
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
      benefits: 'Benefits',
      contact: 'Contact',
      cta: 'Request Briefing',
    },
    hero: {
      kicker: 'Web3 & Enterprise Data Preservation',
      title: 'Permanent storage engineered for cryptographic certainty.',
      subtitle:
        'Minb LongStorage preserves critical datasets, digital records, and immutable archives across distributed storage nodes—verifiable without trusting a single provider.',
      primaryCta: 'Start a Technical Inquiry',
      secondaryCta: 'Explore Architecture',
      shareLabel: 'Share',
      shareCopied: 'Link copied',
      shareText: 'Minb LongStorage — Verifiable long-term data preservation and immutable archival infrastructure.',
      imageAlt: 'Minimalist data archival corridor with brushed aluminum storage monoliths',
    },
    specs: [
      {
        value: '11 Nines',
        label: 'Durability Architecture',
        detail: 'Erasure-coded parity across independent nodes',
      },
      {
        value: 'SHA-256',
        label: 'Cryptographic Sealing',
        detail: 'Content-addressed verification on every object',
      },
      {
        value: 'Zero-Trust',
        label: 'Client Encryption',
        detail: 'Keys remain exclusively under your custody',
      },
      {
        value: 'Multi-Region',
        label: 'Sovereign Redundancy',
        detail: 'Resilient against single-datacenter outages',
      },
    ],
    overview: {
      kicker: 'What Is Minb LongStorage',
      title: 'Long-horizon archival without vendor lock-in or silent bit rot.',
      description:
        'Conventional cloud buckets optimize for short-term reads while exposing multi-decade archives to silent corruption, opaque billing escalations, and single-provider outages. Minb LongStorage combines deterministic cryptographic sealing with decentralized redundancy so your records remain intact, auditable, and retrievable over decades.',
    },
    architecture: {
      kicker: 'Technical Architecture',
      title: 'Four engineering layers protecting every stored byte.',
      subtitle:
        'Designed for organizations and Web3 builders that require mathematical proof of integrity rather than contractual promises alone.',
      cards: [
        {
          index: '01.',
          title: 'Content-Addressed Immutability',
          summary:
            'Every file and snapshot is hashed at ingest to produce a deterministic Merkle root. Any single-bit alteration invalidates the signature and triggers automated shard repair.',
          meta: 'Merkle Proofs · Immutable Digest',
        },
        {
          index: '02.',
          title: 'Erasure-Coded Distributed Sharding',
          summary:
            'Payloads are segmented into encrypted shards with configurable parity. Data remains fully reconstructible even when multiple storage nodes go offline simultaneously.',
          meta: 'Reed-Solomon · Geo-Distributed',
        },
        {
          index: '03.',
          title: 'Zero-Knowledge Key Custody',
          summary:
            'Encryption happens before data leaves your environment. Storage operators hold verifiable ciphertext only, preserving confidentiality for regulated workloads.',
          meta: 'AES-256-GCM · Customer Keys',
        },
        {
          index: '04.',
          title: 'Continuous Availability Audits',
          summary:
            'Lightweight challenge-response proofs run continuously to confirm physical persistence across nodes without downloading or exposing entire archives.',
          meta: 'Automated Proofs · Low Overhead',
        },
      ],
      nodeImageAlt: 'Precision modular optical storage array arranged in a geometric grid',
      sealImageAlt: 'Aerospace aluminum and optical glass cryptographic prism module',
    },
    benefits: {
      kicker: 'Operational Benefits',
      title: 'Built for durability, predictability, and audit readiness.',
      subtitle:
        'Clear technical advantages for engineering teams, compliance officers, and decentralized applications.',
      items: [
        {
          title: 'Verifiable Integrity at Any Point in Time',
          description:
            'Prove to auditors, partners, or smart contracts that an archived artifact matches its original ingest hash bit-for-bit.',
          metric: '100% Auditable',
          context: 'Deterministic proof trail',
        },
        {
          title: 'Elimination of Single-Point Failure',
          description:
            'Geographic and provider diversity isolates your cold storage from regional power failures, hardware recalls, or vendor lock-in.',
          metric: 'N+M Parity',
          context: 'Automatic self-healing',
        },
        {
          title: 'Predictable Long-Term Preservation',
          description:
            'Separate cold archival commitments from volatile egress fees with transparent storage lifecycle policies.',
          metric: 'Long-Horizon',
          context: 'Multi-year retention',
        },
      ],
      useCasesTitle: 'Primary Deployment Scenarios',
      useCases: [
        {
          sector: 'Web3 & Protocol State',
          detail: 'Chain snapshots, rollup history, NFT metadata, and decentralized frontend bundles.',
        },
        {
          sector: 'Compliance & Legal Vaults',
          detail: 'WORM-equivalent immutable audit logs, financial ledgers, and signed contracts.',
        },
        {
          sector: 'Research & Engineering Datasets',
          detail: 'Reproducible ML training corpora, genomic records, and telemetry baselines.',
        },
        {
          sector: 'Air-Gapped Disaster Recovery',
          detail: 'Immutable off-site backup targets hardened against ransomware tampering.',
        },
      ],
    },
    contact: {
      kicker: 'Connect With Us',
      title: 'Discuss your archival requirements.',
      subtitle:
        'Send a technical inquiry directly to the Minb LongStorage team. Messages are dispatched through our server-side Mailgun relay.',
      channelsTitle: 'Official Channels',
      channelsNote:
        'Follow Minb LongStorage announcements, architecture notes, and community updates across our verified profiles.',
      form: {
        nameLabel: 'Full Name',
        namePlaceholder: 'Ada Lovelace',
        emailLabel: 'Email Address',
        emailPlaceholder: 'you@organization.com',
        orgLabel: 'Organization (Optional)',
        orgPlaceholder: 'Protocol, Research Lab, or Enterprise',
        topicLabel: 'Inquiry Topic',
        topics: [
          'Architecture & Technical Briefing',
          'Web3 / Protocol Archive Integration',
          'Enterprise Long-Term Preservation',
          'Partnership or Press Inquiry',
        ],
        messageLabel: 'Message',
        messagePlaceholder:
          'Describe your dataset scale, retention horizon, or integration questions...',
        submitIdle: 'Send Inquiry via Mailgun',
        submitSending: 'Dispatching Message...',
        successTitle: 'Inquiry dispatched successfully',
        successBody:
          'Your message has been delivered through Mailgun. Our team will respond to your email address shortly.',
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
      tagline: 'Cryptographic long-term data preservation and verifiable archival infrastructure.',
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
      benefits: 'Avantages',
      contact: 'Contact',
      cta: 'Demander un Briefing',
    },
    hero: {
      kicker: 'Préservation des Données Web3 & Entreprise',
      title: 'Un stockage permanent conçu pour la certitude cryptographique.',
      subtitle:
        'Minb LongStorage préserve vos jeux de données critiques, registres numériques et archives immuables sur des nœuds distribués—vérifiables sans dépendre d’un fournisseur unique.',
      primaryCta: 'Envoyer une Demande Technique',
      secondaryCta: 'Explorer l’Architecture',
      shareLabel: 'Partager',
      shareCopied: 'Lien copié',
      shareText: 'Minb LongStorage — Préservation cryptographique des données à long terme et archivage immuable.',
      imageAlt: 'Couloir minimaliste d’archivage de données avec baies en aluminium brossé',
    },
    specs: [
      {
        value: '11 Neuf',
        label: 'Durabilité Visée',
        detail: 'Codage par effacement réparti sur nœuds indépendants',
      },
      {
        value: 'SHA-256',
        label: 'Scellement Cryptographique',
        detail: 'Vérification par adressage de contenu sur chaque objet',
      },
      {
        value: 'Zéro-Confiance',
        label: 'Chiffrement Client',
        detail: 'Vos clés restent exclusivement sous votre contrôle',
      },
      {
        value: 'Multi-Région',
        label: 'Redondance Souveraine',
        detail: 'Résilient face aux pannes d’un centre de données unique',
      },
    ],
    overview: {
      kicker: 'Qu’est-ce que Minb LongStorage',
      title: 'L’archivage longue durée sans enfermement propriétaire ni corruption silencieuse.',
      description:
        'Les stockages cloud classiques privilégient la lecture à court terme tout en exposant les archives pluriannuelles à l’altération silencieuse, aux hausses tarifaires et aux pannes centralisées. Minb LongStorage associe le scellement cryptographique déterministe à une redondance décentralisée afin de garantir l’intégrité et la disponibilité de vos données sur plusieurs décennies.',
    },
    architecture: {
      kicker: 'Architecture Technique',
      title: 'Quatre couches d’ingénierie protégeant chaque octet conservé.',
      subtitle:
        'Conçu pour les organisations et les bâtisseurs Web3 exigeant une preuve mathématique d’intégrité plutôt que de simples promesses contractuelles.',
      cards: [
        {
          index: '01.',
          title: 'Immuabilité par Adressage de Contenu',
          summary:
            'Chaque fichier et instantané est haché à l’ingestion pour générer une racine de Merkle déterministe. Toute altération d’un seul bit invalide la signature et déclenche la réparation.',
          meta: 'Preuves de Merkle · Empreinte Immuable',
        },
        {
          index: '02.',
          title: 'Fragmentation Distribuée par Codage d’Effacement',
          summary:
            'Les charges utiles sont découpées en fragments chiffrés avec parité configurable. Les données restent reconstructibles même si plusieurs nœuds deviennent indisponibles.',
          meta: 'Reed-Solomon · Géo-Distribué',
        },
        {
          index: '03.',
          title: 'Gouvernance des Clés Zéro-Connaissance',
          summary:
            'Le chiffrement s’effectue avant que les données ne quittent votre périmètre. Les opérateurs ne conservent que du texte chiffré vérifiable.',
          meta: 'AES-256-GCM · Clés Client',
        },
        {
          index: '04.',
          title: 'Audits Continus de Disponibilité',
          summary:
            'Des preuves légères par défi-réponse vérifient en continu la persistance physique des fragments sans rapatrier ni exposer l’archive complète.',
          meta: 'Preuves Automatisées · Faible Surcoût',
        },
      ],
      nodeImageAlt: 'Matrice modulaire de stockage optique de précision en grille géométrique',
      sealImageAlt: 'Module prisme cryptographique en aluminium aérospatial et verre optique',
    },
    benefits: {
      kicker: 'Avantages Opérationnels',
      title: 'Conçu pour la durabilité, la prévisibilité et la conformité.',
      subtitle:
        'Des atouts techniques concrets pour les équipes d’ingénierie, les responsables conformité et les protocoles décentralisés.',
      items: [
        {
          title: 'Intégrité Vérifiable à Tout Moment',
          description:
            'Démontrez aux auditeurs, partenaires ou contrats intelligents qu’un fichier archivé correspond au bit près à son empreinte initiale.',
          metric: '100% Auditable',
          context: 'Piste de preuve déterministe',
        },
        {
          title: 'Suppression du Point de Défaillance Unique',
          description:
            'La diversité géographique et d’opérateurs isole vos archives froides des pannes électriques régionales ou des défaillances matérielles.',
          metric: 'Parité N+M',
          context: 'Auto-réparation continue',
        },
        {
          title: 'Préservation Long Terme Prévisible',
          description:
            'Dissociez l’engagement d’archivage froid des frais de sortie imprévisibles grâce à des politiques de rétention transparentes.',
          metric: 'Long Terme',
          context: 'Rétention pluriannuelle',
        },
      ],
      useCasesTitle: 'Cas d’Usage Principaux',
      useCases: [
        {
          sector: 'Web3 & État de Protocoles',
          detail: 'Instantanés de chaîne, historiques de rollups, métadonnées NFT et interfaces décentralisées.',
        },
        {
          sector: 'Conformité & Coffres Juridiques',
          detail: 'Journaux d’audit immuables équivalents WORM, registres financiers et contrats signés.',
        },
        {
          sector: 'Recherche & Jeux de Données',
          detail: 'Corpus d’entraînement IA reproductibles, archives génomiques et mesures scientifiques.',
        },
        {
          sector: 'Reprise après Sinistre Isolée',
          detail: 'Cibles de sauvegarde hors site immuables et protégées contre les rançongiciels.',
        },
      ],
    },
    contact: {
      kicker: 'Nous Contacter',
      title: 'Échangez sur vos besoins d’archivage.',
      subtitle:
        'Envoyez une demande technique directement à l’équipe Minb LongStorage via notre relais serveur Mailgun.',
      channelsTitle: 'Réseaux Officiels',
      channelsNote:
        'Suivez les annonces, notes d’architecture et actualités communautaires de Minb LongStorage sur nos profils vérifiés.',
      form: {
        nameLabel: 'Nom Complet',
        namePlaceholder: 'Marie Curie',
        emailLabel: 'Adresse E-mail',
        emailPlaceholder: 'vous@organisation.com',
        orgLabel: 'Organisation (Optionnel)',
        orgPlaceholder: 'Protocole, Laboratoire ou Entreprise',
        topicLabel: 'Sujet de la Demande',
        topics: [
          'Briefing Technique & Architecture',
          'Intégration Web3 / Archive de Protocole',
          'Préservation Longue Durée Entreprise',
          'Partenariat ou Presse',
        ],
        messageLabel: 'Message',
        messagePlaceholder:
          'Précisez le volume de données, la durée de rétention ou vos questions d’intégration...',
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
      tagline: 'Préservation cryptographique des données à long terme et infrastructure d’archivage vérifiable.',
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
      benefits: 'Vorteile',
      contact: 'Kontakt',
      cta: 'Briefing Anfragen',
    },
    hero: {
      kicker: 'Web3 & Enterprise Langzeitarchivierung',
      title: 'Dauerhafte Datenspeicherung mit kryptografischer Gewissheit.',
      subtitle:
        'Minb LongStorage bewahrt kritische Datensätze, digitale Nachweise und unveränderliche Archive über verteilte Speicherknoten hinweg—überprüfbar ohne Vertrauen in einen einzelnen Anbieter.',
      primaryCta: 'Technische Anfrage Senden',
      secondaryCta: 'Architektur Entdecken',
      shareLabel: 'Teilen',
      shareCopied: 'Link kopiert',
      shareText: 'Minb LongStorage — Kryptografische Langzeit-Datenspeicherung und unveränderliche Archivinfrastruktur.',
      imageAlt: 'Minimalistischer Datenarchiv-Korridor mit Speichermodulen aus gebürstetem Aluminium',
    },
    specs: [
      {
        value: '11 Neunen',
        label: 'Haltbarkeitsziel',
        detail: 'Erasure-Coding-Parität über unabhängige Knoten',
      },
      {
        value: 'SHA-256',
        label: 'Kryptografische Versiegelung',
        detail: 'Inhaltsadressierte Verifizierung für jedes Objekt',
      },
      {
        value: 'Zero-Trust',
        label: 'Client-Verschlüsselung',
        detail: 'Schlüssel verbleiben ausschließlich in Ihrer Obhut',
      },
      {
        value: 'Multi-Region',
        label: 'Souveräne Redundanz',
        detail: 'Resistent gegen Ausfälle einzelner Rechenzentren',
      },
    ],
    overview: {
      kicker: 'Was ist Minb LongStorage',
      title: 'Langzeitarchivierung ohne Anbieterbindung oder schleichenden Datenverfall.',
      description:
        'Herkömmliche Cloud-Speicher sind auf kurzfristige Zugriffe ausgelegt und setzen mehrjährige Archive stiller Bit-Korruption, unklaren Preissteigerungen und Einzelausfällen aus. Minb LongStorage kombiniert deterministische kryptografische Versiegelung mit dezentraler Redundanz, damit Ihre Daten über Jahrzehnte integer und abrufbar bleiben.',
    },
    architecture: {
      kicker: 'Technische Architektur',
      title: 'Vier Engineering-Ebenen schützen jedes gespeicherte Byte.',
      subtitle:
        'Entwickelt für Unternehmen und Web3-Projekte, die mathematische Integritätsbeweise statt bloßer Vertragsversprechen benötigen.',
      cards: [
        {
          index: '01.',
          title: 'Inhaltsadressierte Unveränderlichkeit',
          summary:
            'Jede Datei und jeder Snapshot wird beim Import gehasht, um eine deterministische Merkle-Root zu erzeugen. Schon die Änderung eines einzelnen Bits macht die Signatur ungültig und startet die Reparatur.',
          meta: 'Merkle-Beweise · Unveränderlicher Hash',
        },
        {
          index: '02.',
          title: 'Verteiltes Erasure-Coding-Sharding',
          summary:
            'Nutzdaten werden in verschlüsselte Shards mit konfigurierbarer Parität zerlegt. Selbst beim gleichzeitigen Ausfall mehrerer Knoten bleiben die Daten vollständig rekonstruierbar.',
          meta: 'Reed-Solomon · Geo-Verteilt',
        },
        {
          index: '03.',
          title: 'Zero-Knowledge-Schlüsselverwaltung',
          summary:
            'Die Verschlüsselung erfolgt lokal, bevor Daten Ihre Umgebung verlassen. Speicherbetreiber halten ausschließlich verifizierbaren Geheimtext.',
          meta: 'AES-256-GCM · Kundenschlüssel',
        },
        {
          index: '04.',
          title: 'Kontinuierliche Verfügbarkeits-Audits',
          summary:
            'Leichtgewichtige Challenge-Response-Nachweise prüfen fortlaufend die physische Persistenz über alle Knoten hinweg, ohne komplette Archive herunterzuladen.',
          meta: 'Automatisierte Beweise · Geringer Overhead',
        },
      ],
      nodeImageAlt: 'Präzisions-Speicherarray mit optischen Modulen in geometrischem Raster',
      sealImageAlt: 'Kryptografisches Prismenmodul aus Luftfahrt-Aluminium und optischem Glas',
    },
    benefits: {
      kicker: 'Operative Vorteile',
      title: 'Gebaut für Langlebigkeit, Planbarkeit und Audit-Sicherheit.',
      subtitle:
        'Klare technische Vorteile für Engineering-Teams, Compliance-Verantwortliche und dezentrale Anwendungen.',
      items: [
        {
          title: 'Jederzeit Verifizierbare Integrität',
          description:
            'Beweisen Sie Prüfern, Partnern oder Smart Contracts, dass ein archiviertes Objekt bitgenau seinem ursprünglichen Hash entspricht.',
          metric: '100% Auditierbar',
          context: 'Deterministische Beweiskette',
        },
        {
          title: 'Keine Single-Point-of-Failure-Risiken',
          description:
            'Geografische und Betreiber-Vielfalt isoliert Ihre Cold-Storage-Bestände vor Stromausfällen, Hardware-Defekten oder Lock-in.',
          metric: 'N+M Parität',
          context: 'Automatische Selbstheilung',
        },
        {
          title: 'Planbare Langzeit-Aufbewahrung',
          description:
            'Trennen Sie langfristige Archivierungszusagen von unberechenbaren Egress-Gebühren durch transparente Aufbewahrungsrichtlinien.',
          metric: 'Langfristig',
          context: 'Mehrjährige Aufbewahrung',
        },
      ],
      useCasesTitle: 'Zentrale Einsatzszenarien',
      useCases: [
        {
          sector: 'Web3 & Protokoll-Zustände',
          detail: 'Chain-Snapshots, Rollup-Historien, NFT-Metadaten und dezentrale Frontend-Pakete.',
        },
        {
          sector: 'Compliance & Rechtsarchive',
          detail: 'WORM-äquivalente Audit-Logs, Finanzbücher und digital signierte Verträge.',
        },
        {
          sector: 'Forschung & Datensätze',
          detail: 'Reproduzierbare KI-Trainingskorpora, Genomdaten und wissenschaftliche Messreihen.',
        },
        {
          sector: 'Isolierte Notfallwiederherstellung',
          detail: 'Unveränderliche Off-Site-Backup-Ziele mit Schutz gegen Ransomware-Manipulation.',
        },
      ],
    },
    contact: {
      kicker: 'Kontakt Aufnehmen',
      title: 'Sprechen Sie über Ihre Archivanforderungen.',
      subtitle:
        'Senden Sie eine technische Anfrage direkt an das Minb LongStorage Team. Der Versand erfolgt über unseren serverseitigen Mailgun-Relay.',
      channelsTitle: 'Offizielle Kanäle',
      channelsNote:
        'Verfolgen Sie Ankündigungen, Architektur-Updates und Community-Beiträge von Minb LongStorage auf unseren verifizierten Profilen.',
      form: {
        nameLabel: 'Vollständiger Name',
        namePlaceholder: 'Konrad Zuse',
        emailLabel: 'E-Mail-Adresse',
        emailPlaceholder: 'sie@organisation.de',
        orgLabel: 'Organisation (Optional)',
        orgPlaceholder: 'Protokoll, Forschungslabor oder Unternehmen',
        topicLabel: 'Thema der Anfrage',
        topics: [
          'Architektur & Technisches Briefing',
          'Web3 / Protokoll-Archivintegration',
          'Enterprise Langzeitarchivierung',
          'Partnerschaft oder Presseanfrage',
        ],
        messageLabel: 'Nachricht',
        messagePlaceholder:
          'Beschreiben Sie Datenvolumen, Aufbewahrungsdauer oder Integrationsfragen...',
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
      tagline: 'Kryptografische Langzeit-Datenspeicherung und verifizierbare Archivinfrastruktur.',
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
