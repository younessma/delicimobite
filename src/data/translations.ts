import { Language, PhoneScreenId } from '../types/delicimobite';

export interface TranslationContent {
  nav: {
    home: string;
    about: string;
    features: string;
    howItWorks: string;
    appPreview: string;
    contact: string;
    downloadCta: string;
    scanQr: string;
    cartLabel: string;
    menuToggle: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subtitle: string;
    iosBtn: string;
    androidBtn: string;
    discoverBtn: string;
    platformNote: string;
    mockupTag: string;
    mockupFeaturedTitle: string;
    mockupDeliveryEta: string;
  };
  heroBanner: {
    kicker: string;
    headline: string;
    subtitle: string;
    orderNowBtn: string;
    discoverAppBtn: string;
  };
  promoBanners: {
    banner1Title: string;
    banner1Subtitle: string;
    banner1Cta: string;
    banner2Title: string;
    banner2Subtitle: string;
    banner2Cta: string;
    banner3Title: string;
    banner3Subtitle: string;
    banner3Cta: string;
  };
  whatsapp: {
    tooltip: string;
    prefilledMessage: string;
    modalTitle: string;
    modalSubtitle: string;
    configNote: string;
    numberLabel: string;
    numberPlaceholder: string;
    saveNumberBtn: string;
    savedToast: string;
    messagePreviewLabel: string;
    openChatBtn: string;
    unconfiguredNotice: string;
  };
  features: {
    kicker: string;
    title: string;
    subtitle: string;
    disclaimer: string;
    items: {
      id: string;
      title: string;
      description: string;
      tag: string;
    }[];
  };
  howItWorks: {
    kicker: string;
    title: string;
    subtitle: string;
    stepLabel: string;
    steps: {
      number: string;
      title: string;
      description: string;
      previewTitle: string;
      previewCaption: string;
    }[];
  };
  appPreview: {
    kicker: string;
    title: string;
    subtitle: string;
    interactiveHint: string;
    screens: Record<
      PhoneScreenId,
      {
        label: string;
        shortTitle: string;
        caption: string;
      }
    >;
    phoneUi: {
      splashTagline: string;
      splashCta: string;
      authLoginTab: string;
      authRegisterTab: string;
      authNameLabel: string;
      authEmailLabel: string;
      authPasswordLabel: string;
      authSubmitLogin: string;
      authSubmitRegister: string;
      authGuestHint: string;
      homeGreeting: string;
      homeSearchPlaceholder: string;
      homePopular: string;
      menuTitle: string;
      categoriesTitle: string;
      detailsPrep: string;
      detailsIngredients: string;
      detailsAddToCart: string;
      cartTitle: string;
      cartEmpty: string;
      cartSubtotal: string;
      cartServiceFee: string;
      cartTotal: string;
      cartCheckoutBtn: string;
      checkoutTitle: string;
      checkoutAddressLabel: string;
      checkoutAddressValue: string;
      checkoutPaymentLabel: string;
      checkoutPaymentCash: string;
      checkoutPaymentCard: string;
      checkoutDemoNotice: string;
      checkoutConfirmBtn: string;
      trackingTitle: string;
      trackingOrderCode: string;
      trackingEtaLabel: string;
      trackingSteps: string[];
      profileTitle: string;
      profileRole: string;
      profileSavedAddresses: string;
      profileFavorites: string;
      profileLanguageRow: string;
      profileDemoBadge: string;
    };
  };
  foodMenu: {
    kicker: string;
    title: string;
    subtitle: string;
    allCategories: string;
    priceBadge: string;
    editPriceBtn: string;
    savePriceBtn: string;
    addToCart: string;
    addedToast: string;
    prepUnit: string;
    currency: string;
    demoNote: string;
  };
  about: {
    kicker: string;
    title: string;
    paragraph1: string;
    paragraph2: string;
    pillars: {
      title: string;
      detail: string;
    }[];
  };
  download: {
    kicker: string;
    headline: string;
    subtitle: string;
    iosTitle: string;
    iosSubtitle: string;
    androidTitle: string;
    androidSubtitle: string;
    qrTitle: string;
    qrCaption: string;
    qrPlaceholderNote: string;
    qrLaunchBtn: string;
    qrDownloadBtn: string;
    qrAuthorizedLabel: string;
    badgeNotice: string;
  };
  qrScanner: {
    title: string;
    subtitle: string;
    muteLabel: string;
    unmuteLabel: string;
    requestCameraBtn: string;
    stopCameraBtn: string;
    uploadImageBtn: string;
    testValidBtn: string;
    testInvalidBtn: string;
    statusIdleTitle: string;
    statusIdleHint: string;
    statusRequesting: string;
    statusScanning: string;
    statusDeniedTitle: string;
    statusDeniedHint: string;
    statusCameraUnavailable: string;
    errorUnauthorizedTitle: string;
    errorUnauthorizedHint: string;
    errorUnreadableImage: string;
    retryBtn: string;
    successTitle: string;
    successMessage: string;
    transitionNotice: string;
    goToMenuBtn: string;
    goToAppBtn: string;
    authorizedDomainPrefix: string;
    hapticsSupportedNote: string;
  };
  testimonials: {
    kicker: string;
    title: string;
    demoTag: string;
    subtitle: string;
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    formTitle: string;
    fullName: string;
    fullNamePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    subject: string;
    subjectPlaceholder: string;
    message: string;
    messagePlaceholder: string;
    submitBtn: string;
    successTitle: string;
    successBody: string;
    sendAnother: string;
    validationName: string;
    validationEmail: string;
    validationSubject: string;
    validationMessage: string;
    infoTitle: string;
    editPlaceholdersBtn: string;
    doneEditingBtn: string;
    placeholderHint: string;
    emailLabel: string;
    phoneLabel: string;
    addressLabel: string;
    socialsLabel: string;
  };
  footer: {
    description: string;
    navigationTitle: string;
    platformsTitle: string;
    socialsTitle: string;
    legalTitle: string;
    privacyLink: string;
    termsLink: string;
    copyright: string;
    backToTop: string;
  };
  modals: {
    cartTitle: string;
    cartSubtitle: string;
    cartEmpty: string;
    cartBrowseBtn: string;
    cartTestInPhoneBtn: string;
    cartClearBtn: string;
    storeTitle: string;
    storeIosLabel: string;
    storeAndroidLabel: string;
    storeBody: string;
    storeNextStep: string;
    closeBtn: string;
    privacyTitle: string;
    privacyBody: string[];
    termsTitle: string;
    termsBody: string[];
    socialPlaceholderMsg: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  fr: {
    nav: {
      home: 'Accueil',
      about: 'À propos',
      features: 'Fonctionnalités',
      howItWorks: 'Fonctionnement',
      appPreview: 'Aperçu App',
      contact: 'Contact',
      downloadCta: "Télécharger l'application",
      scanQr: 'Scanner QR',
      cartLabel: 'Panier démo',
      menuToggle: 'Ouvrir le menu',
    },
    hero: {
      kicker: 'Application mobile FoodTech · iOS & Android',
      headline: 'VOTRE GOURMANDISE, À PORTÉE DE MAIN.',
      subtitle:
        'Découvrez une nouvelle façon de commander vos plats préférés avec DeliciMobite. Une expérience simple, rapide et savoureuse.',
      iosBtn: 'Télécharger sur iOS',
      androidBtn: 'Télécharger sur Android',
      discoverBtn: "Découvrir l'application",
      platformNote: 'Maquette interactive prête · Liens App Store & Google Play configurables',
      mockupTag: 'Menu du chef',
      mockupFeaturedTitle: 'Double Smash Brioche',
      mockupDeliveryEta: 'Préparation 14 min',
    },
    heroBanner: {
      kicker: 'Expérience culinaire & mobilité',
      headline: 'LE BON GOÛT À PORTÉE DE MAIN !',
      subtitle:
        "Découvrez DeliciMobite et profitez d'une expérience gourmande simple, rapide et moderne.",
      orderNowBtn: 'COMMANDER MAINTENANT',
      discoverAppBtn: "DÉCOUVRIR L'APPLICATION",
    },
    promoBanners: {
      banner1Title: 'UNE ENVIE GOURMANDE ?',
      banner1Subtitle: 'Découvrez nos délicieux plats.',
      banner1Cta: 'Explorer la carte',
      banner2Title: 'VOTRE REPAS, VOTRE MOMENT.',
      banner2Subtitle: 'Commandez facilement depuis votre smartphone.',
      banner2Cta: "Tester l'application",
      banner3Title: 'DELICIMOBITE, LE PLAISIR DE BIEN MANGER.',
      banner3Subtitle: 'Une expérience culinaire à découvrir.',
      banner3Cta: 'Télécharger',
    },
    whatsapp: {
      tooltip: 'Contactez-nous sur WhatsApp',
      prefilledMessage:
        'Bonjour DeliciMobite ! Je souhaite obtenir plus d’informations ou passer une commande.',
      modalTitle: 'Assistance & Commande WhatsApp',
      modalSubtitle: 'Discutez directement avec notre équipe via WhatsApp.',
      configNote:
        'Numéro WhatsApp configurable dans les paramètres du projet (.env / Contact) sans numéro inventé.',
      numberLabel: 'Numéro WhatsApp (format international)',
      numberPlaceholder: 'Ex. 2126XXXXXXXX',
      saveNumberBtn: 'Enregistrer le numéro',
      savedToast: 'Numéro WhatsApp configuré',
      messagePreviewLabel: 'Message préparé automatiquement',
      openChatBtn: 'Ouvrir la discussion WhatsApp',
      unconfiguredNotice:
        'Aucun numéro WhatsApp n’est encore configuré. Saisissez le numéro du restaurant ci-dessus pour activer la redirection directe.',
    },
    features: {
      kicker: 'Expérience conçue pour la rapidité',
      title: 'POURQUOI CHOISIR DELICIMOBITE ?',
      subtitle:
        'Une architecture mobile pensée pour réduire les frictions entre votre envie gourmande et l’assiette, du premier clic jusqu’à la réception.',
      disclaimer:
        'Aperçu fonctionnel de l’application : les passerelles de paiement réel et les intégrations livreurs ne sont pas activées sur cette vitrine.',
      items: [
        {
          id: 'fast-order',
          title: 'Commande rapide',
          description:
            'Parcourez les suggestions du jour, ajoutez vos plats au panier et validez votre sélection en quelques gestes fluides.',
          tag: 'Flux simplifié',
        },
        {
          id: 'interactive-menu',
          title: 'Menu interactif',
          description:
            'Explorez chaque recette avec photographies haute définition, liste d’ingrédients et options de personnalisation claires.',
          tag: 'Catalogue visuel',
        },
        {
          id: 'secure-payment',
          title: 'Paiement sécurisé',
          description:
            'Parcours de règlement conçu pour accueillir carte bancaire, portefeuille mobile ou paiement à la livraison (en démonstration).',
          tag: 'Architecture prête',
        },
        {
          id: 'order-tracking',
          title: 'Suivi des commandes',
          description:
            'Visualisez l’avancement étape par étape — confirmation, préparation en cuisine et départ pour remise.',
          tag: 'Étapes en direct',
        },
        {
          id: 'home-delivery',
          title: 'Livraison à domicile',
          description:
            'Enregistrez vos adresses favorites et planifiez vos créneaux de livraison ou de retrait au comptoir selon vos disponibilités.',
          tag: 'Adresses sauvegardées',
        },
        {
          id: 'personalized-ux',
          title: 'Expérience personnalisée',
          description:
            'Retrouvez vos plats favoris, vos préférences alimentaires et votre historique de commandes dans un espace personnel clair.',
          tag: 'Profil sur mesure',
        },
      ],
    },
    howItWorks: {
      kicker: 'Parcours en quatre étapes',
      title: 'COMMENT ÇA FONCTIONNE',
      subtitle:
        'Un parcours fluide pensé pour commander sans attente depuis votre smartphone iOS ou Android.',
      stepLabel: 'ÉTAPE',
      steps: [
        {
          number: '01',
          title: "Téléchargez l'application",
          description:
            'Installez DeliciMobite sur iPhone ou smartphone Android et créez votre profil en quelques secondes.',
          previewTitle: 'Bienvenue sur DeliciMobite',
          previewCaption: 'Démarrage rapide iOS & Android',
        },
        {
          number: '02',
          title: 'Découvrez notre menu',
          description:
            'Naviguez parmi 7 catégories culinaires illustrées : burgers, pizzas, sandwichs, salades, plats, desserts et boissons.',
          previewTitle: 'Explorer les catégories',
          previewCaption: '7 univers gastronomiques',
        },
        {
          number: '03',
          title: 'Sélectionnez vos plats préférés',
          description:
            'Consultez les fiches détaillées, ajustez les quantités et composez votre panier en temps réel.',
          previewTitle: 'Fiche recette & panier',
          previewCaption: 'Personnalisation immédiate',
        },
        {
          number: '04',
          title: 'Confirmez votre commande',
          description:
            'Vérifiez votre récapitulatif, confirmez la commande de démonstration et suivez son avancement étape par étape.',
          previewTitle: 'Suivi de préparation',
          previewCaption: 'Progression claire et instantanée',
        },
      ],
    },
    appPreview: {
      kicker: 'Simulateur interactif · 10 écrans',
      title: "AU CŒUR DE L'APPLICATION MOBILE",
      subtitle:
        'Testez les 10 écrans clés de DeliciMobite directement dans le téléphone interactif. Touchez les boutons à l’écran ou sélectionnez une vue ci-dessous.',
      interactiveHint: 'Écran interactif — cliquez directement dans l’appareil',
      screens: {
        splash: {
          label: '01. Bienvenue',
          shortTitle: 'Écran de démarrage',
          caption: 'Identité FoodTech chaleureuse dès l’ouverture sur iOS et Android.',
        },
        auth: {
          label: '02. Connexion',
          shortTitle: 'Connexion & Inscription',
          caption: 'Accès rapide par e-mail ou création de compte client en deux champs.',
        },
        home: {
          label: '03. Accueil',
          shortTitle: 'Écran d’accueil',
          caption: 'Recherche instantanée, accès aux catégories et sélections du moment.',
        },
        menu: {
          label: '04. Menu',
          shortTitle: 'Menu du restaurant',
          caption: 'Liste complète avec temps de préparation et ajout rapide au panier.',
        },
        categories: {
          label: '05. Catégories',
          shortTitle: 'Catégories de plats',
          caption: 'Navigation visuelle à travers les 7 familles culinaires DeliciMobite.',
        },
        details: {
          label: '06. Produit',
          shortTitle: 'Détails du plat',
          caption: 'Photographie appétissante, ingrédients détaillés et ajout personnalisé.',
        },
        cart: {
          label: '07. Panier',
          shortTitle: 'Panier d’achat',
          caption: 'Synchronisé avec le catalogue web : modifiez vos quantités en direct.',
        },
        checkout: {
          label: '08. Validation',
          shortTitle: 'Checkout (Démo)',
          caption: 'Récapitulatif d’adresse et choix du mode de règlement de démonstration.',
        },
        tracking: {
          label: '09. Suivi',
          shortTitle: 'Suivi de commande',
          caption: 'Chronologie en temps réel de la cuisine jusqu’à la remise.',
        },
        profile: {
          label: '10. Profil',
          shortTitle: 'Profil utilisateur',
          caption: 'Adresses enregistrées, favoris et préférences de langue FR / EN.',
        },
      },
      phoneUi: {
        splashTagline: 'Saveurs artisanales, expérience mobile fluide.',
        splashCta: 'Commencer',
        authLoginTab: 'Connexion',
        authRegisterTab: 'Inscription',
        authNameLabel: 'Nom complet',
        authEmailLabel: 'Adresse e-mail',
        authPasswordLabel: 'Mot de passe',
        authSubmitLogin: 'Se connecter (Démo)',
        authSubmitRegister: 'Créer un compte (Démo)',
        authGuestHint: 'Continuer vers l’accueil',
        homeGreeting: 'Bonjour, gourmet',
        homeSearchPlaceholder: 'Rechercher un burger, pizza...',
        homePopular: 'Sélection du chef',
        menuTitle: 'Menu du restaurant',
        categoriesTitle: 'Toutes les catégories',
        detailsPrep: 'Prêt en',
        detailsIngredients: 'Ingrédients clés',
        detailsAddToCart: 'Ajouter au panier',
        cartTitle: 'Votre panier',
        cartEmpty: 'Votre panier démo est vide.',
        cartSubtotal: 'Sous-total',
        cartServiceFee: 'Frais de service (démo)',
        cartTotal: 'Total estimé',
        cartCheckoutBtn: 'Passer à la validation',
        checkoutTitle: 'Validation de commande',
        checkoutAddressLabel: 'Adresse de livraison (démo)',
        checkoutAddressValue: '123 Avenue Mohammed V, Casablanca',
        checkoutPaymentLabel: 'Mode de paiement (simulation)',
        checkoutPaymentCash: 'Espèces à la livraison',
        checkoutPaymentCard: 'Carte bancaire (aperçu UI)',
        checkoutDemoNotice: 'Flux de démonstration — aucun débit réel effectué.',
        checkoutConfirmBtn: 'Confirmer la commande',
        trackingTitle: 'Suivi de commande',
        trackingOrderCode: 'Commande #DM-2048',
        trackingEtaLabel: 'Temps estimé',
        trackingSteps: [
          'Commande confirmée',
          'Préparation en cuisine',
          'En cours de livraison',
          'Livrée avec soin',
        ],
        profileTitle: 'Mon Profil',
        profileRole: 'Membre DeliciMobite (Démo)',
        profileSavedAddresses: '2 adresses enregistrées',
        profileFavorites: '4 plats favoris',
        profileLanguageRow: 'Langue de l’app',
        profileDemoBadge: 'Profil aperçu',
      },
    },
    foodMenu: {
      kicker: 'Catalogue culinaire · Tarifs indicatifs modifiables',
      title: 'APERÇU DU MENU',
      subtitle:
        'Explorez nos 7 catégories de plats et testez l’ajout au panier synchronisé avec le simulateur mobile. Les montants en MAD sont des exemples modifiables.',
      allCategories: 'Tout voir',
      priceBadge: 'Tarif MAD modifiable',
      editPriceBtn: 'Modifier prix',
      savePriceBtn: 'Valider',
      addToCart: 'Ajouter au panier',
      addedToast: 'ajouté au panier démo',
      prepUnit: 'min',
      currency: 'MAD',
      demoNote:
        'Note : ces plats et prix en MAD constituent une base de démonstration modifiable et ne représentent pas une carte commerciale définitive.',
    },
    about: {
      kicker: 'À propos de DeliciMobite',
      title: 'BIENVENUE DANS UNE NOUVELLE EXPÉRIENCE CULINAIRE.',
      paragraph1:
        'DeliciMobite est né d’une conviction simple : commander un bon repas sur mobile devrait être aussi plaisant et soigné que de s’attabler au restaurant.',
      paragraph2:
        'En unissant photographie culinaire authentique, ergonomie tactile intuitive et clarté de suivi, notre application digitale rapproche les cuisines passionnées des amateurs de gastronomie connectés.',
      pillars: [
        {
          title: 'Savoir-faire culinaire',
          detail: 'Mise en valeur fidèle de chaque plat, texture et ingrédient frais.',
        },
        {
          title: 'Design mobile-first',
          detail: 'Navigation pensée pour le pouce et lisibilité immédiate en déplacement.',
        },
        {
          title: 'Transparence totale',
          detail: 'Délais indicatifs clairs, panier transparent et suivi étape par étape.',
        },
      ],
    },
    download: {
      kicker: 'Disponible bientôt sur iOS & Android',
      headline: 'VOTRE PROCHAIN REPAS EST À UN CLIC.',
      subtitle:
        'Préparez-vous à emporter toute la carte dans votre poche. Connectez vos liens App Store et Google Play officiels ou scannez le QR code de prévisualisation.',
      iosTitle: 'Version iOS (iPhone)',
      iosSubtitle: 'Configurer le lien App Store',
      androidTitle: 'Version Android',
      androidSubtitle: 'Configurer le lien Google Play',
      qrTitle: 'QR Code interactif DeliciMobite',
      qrCaption: 'Scannez ce QR Code officiel avec votre smartphone ou lancez notre scanner intégré.',
      qrPlaceholderNote: 'Destination autorisée · https://delicimobite.app/menu',
      qrLaunchBtn: 'Lancer le scanner QR',
      qrDownloadBtn: 'Enregistrer le QR',
      qrAuthorizedLabel: 'QR Code vérifié',
      badgeNotice:
        'Les boutons ci-dessus ouvrent les détails de configuration ; les badges officiels des stores seront activés dès publication des liens.',
    },
    qrScanner: {
      title: 'Scanner QR DeliciMobite',
      subtitle: 'Caméra en direct, import d’image ou test interactif',
      muteLabel: 'Couper le son',
      unmuteLabel: 'Activer le son',
      requestCameraBtn: 'Activer la caméra et scanner',
      stopCameraBtn: 'Arrêter la caméra',
      uploadImageBtn: 'Importer une image QR',
      testValidBtn: 'Tester un QR valide',
      testInvalidBtn: 'Tester un QR refusé',
      statusIdleTitle: 'Prêt pour le scan',
      statusIdleHint:
        'Autorisez l’accès à votre caméra ou importez une image contenant un QR Code DeliciMobite.',
      statusRequesting: 'Demande d’autorisation caméra en cours...',
      statusScanning: 'Alignez le QR Code DeliciMobite dans le cadre lumineux',
      statusDeniedTitle: 'Accès caméra refusé ou indisponible',
      statusDeniedHint:
        'Vérifiez les autorisations caméra de votre navigateur, ou utilisez l’import d’image QR et les tests ci-dessous.',
      statusCameraUnavailable:
        'Aucune caméra détectée sur cet appareil. Utilisez l’import d’image QR ou le mode test.',
      errorUnauthorizedTitle: 'QR Code non autorisé',
      errorUnauthorizedHint:
        'Seules les URL officielles DeliciMobite sont acceptées par ce scanner sécurisé.',
      errorUnreadableImage:
        'Aucun QR Code détecté dans cette image. Essayez une capture plus nette.',
      retryBtn: 'Scanner à nouveau',
      successTitle: 'SCAN RÉUSSI !',
      successMessage:
        'Bienvenue chez DeliciMobite. Votre expérience gourmande commence maintenant !',
      transitionNotice: 'Redirection fluide vers votre expérience culinaire...',
      goToMenuBtn: 'Découvrir le Menu',
      goToAppBtn: "Ouvrir l'Aperçu App",
      authorizedDomainPrefix: 'Lien vérifié :',
      hapticsSupportedNote: 'Son HTML Audio & retour haptique configurés',
    },
    testimonials: {
      kicker: 'Retours clients · Aperçu démo',
      title: 'ILS IMAGINENT DÉJÀ LEUR PROCHAINE COMMANDE',
      demoTag: 'Contenu de démonstration (exemples fictifs)',
      subtitle:
        'Ces témoignages servent de maquette illustrative pour présenter l’emplacement des futurs avis vérifiés.',
    },
    contact: {
      kicker: 'Parlons de votre projet culinaire',
      title: 'NOUS CONTACTER',
      subtitle:
        'Une question sur l’application DeliciMobite ou l’intégration de votre carte ? Envoyez-nous un message ou personnalisez les coordonnées de démonstration ci-contre.',
      formTitle: 'Envoyer un message',
      fullName: 'Nom complet',
      fullNamePlaceholder: 'Ex. Youssef El Amrani',
      email: 'Adresse e-mail',
      emailPlaceholder: 'vous@exemple.com',
      subject: 'Sujet',
      subjectPlaceholder: 'Information sur l’application DeliciMobite',
      message: 'Message',
      messagePlaceholder: 'Décrivez votre demande...',
      submitBtn: 'Envoyer le message',
      successTitle: 'Message enregistré (aperçu)',
      successBody:
        'Merci pour votre message. Ce formulaire de vitrine a validé votre saisie avec succès.',
      sendAnother: 'Envoyer un autre message',
      validationName: 'Veuillez renseigner votre nom complet.',
      validationEmail: 'Veuillez saisir une adresse e-mail valide.',
      validationSubject: 'Veuillez préciser un sujet.',
      validationMessage: 'Veuillez écrire un message (10 caractères minimum).',
      infoTitle: 'Coordonnées (modifiables)',
      editPlaceholdersBtn: 'Modifier les coordonnées',
      doneEditingBtn: 'Enregistrer',
      placeholderHint: 'Champs modifiables localement pour adapter votre vitrine.',
      emailLabel: 'E-mail de contact',
      phoneLabel: 'Téléphone',
      addressLabel: 'Adresse du restaurant',
      socialsLabel: 'Réseaux sociaux',
    },
    footer: {
      description:
        'Application mobile FoodTech iOS & Android dédiée à la découverte de menus et à la commande de repas en toute simplicité.',
      navigationTitle: 'Navigation',
      platformsTitle: 'Application mobile',
      socialsTitle: 'Réseaux sociaux',
      legalTitle: 'Informations légales',
      privacyLink: 'Politique de confidentialité',
      termsLink: 'Conditions d’utilisation',
      copyright: '© 2026 DeliciMobite. Tous droits réservés · Vitrine de démonstration.',
      backToTop: 'Haut de page',
    },
    modals: {
      cartTitle: 'Votre Panier Démo',
      cartSubtitle: 'Synchronisé avec le simulateur mobile DeliciMobite',
      cartEmpty: 'Aucun plat dans votre panier pour le moment.',
      cartBrowseBtn: 'Explorer le menu',
      cartTestInPhoneBtn: 'Voir dans le téléphone',
      cartClearBtn: 'Vider le panier',
      storeTitle: 'Configuration des liens App Store & Google Play',
      storeIosLabel: 'Plateforme Apple iOS',
      storeAndroidLabel: 'Plateforme Google Android',
      storeBody:
        'Les liens directs vers l’App Store et Google Play ne sont pas encore publiés sur cette démonstration. Dès que votre application est en ligne, associez vos identifiants de store et activez les badges officiels.',
      storeNextStep:
        'En attendant, explorez l’intégralité des 10 écrans mobiles directement dans la section Aperçu App.',
      closeBtn: 'Fermer',
      privacyTitle: 'Politique de confidentialité (Modèle)',
      privacyBody: [
        'Cette page vitrine DeliciMobite est une démonstration interactive côté navigateur : aucune donnée personnelle n’est transmise à des serveurs tiers ni utilisée à des fins commerciales.',
        'Les préférences de langue, modifications de tarifs indicatifs et éléments du panier démo restent stockés localement dans votre session navigateur.',
        'Avant le lancement public de l’application iOS et Android, remplacez ce texte modèle par votre politique conforme au RGPD et aux exigences locales.',
      ],
      termsTitle: 'Conditions générales d’utilisation (Modèle)',
      termsBody: [
        'Les visuels de plats, montants en dirhams marocains (MAD), avis clients et parcours de commande présentés sur ce site sont fournis à titre démonstratif.',
        'Aucune transaction financière réelle ni livraison physique n’est déclenchée depuis cette interface de présentation.',
        'Veuillez insérer vos conditions contractuelles définitives, mentions légales d’entreprise et modalités de livraison avant mise en production.',
      ],
      socialPlaceholderMsg: 'Lien social de démonstration configurable dans la section Contact.',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      features: 'Features',
      howItWorks: 'How It Works',
      appPreview: 'App Preview',
      contact: 'Contact',
      downloadCta: 'Download the App',
      scanQr: 'Scan QR',
      cartLabel: 'Demo Cart',
      menuToggle: 'Toggle navigation menu',
    },
    hero: {
      kicker: 'FoodTech Mobile App · iOS & Android',
      headline: 'YOUR CRAVINGS, AT YOUR FINGERTIPS.',
      subtitle:
        'Discover a fresher way to order your favorite meals with DeliciMobite. A simple, fast, and delicious mobile experience.',
      iosBtn: 'Download on iOS',
      androidBtn: 'Download on Android',
      discoverBtn: 'Discover the App',
      platformNote: 'Interactive prototype ready · App Store & Google Play links configurable',
      mockupTag: "Chef's Pick",
      mockupFeaturedTitle: 'Double Smash Brioche',
      mockupDeliveryEta: 'Ready in 14 min',
    },
    heroBanner: {
      kicker: 'Culinary Craft & Mobile Speed',
      headline: 'GREAT TASTE AT YOUR FINGERTIPS!',
      subtitle:
        'Discover DeliciMobite and enjoy a simple, fast, and modern gourmet dining experience.',
      orderNowBtn: 'ORDER NOW',
      discoverAppBtn: 'DISCOVER THE APP',
    },
    promoBanners: {
      banner1Title: 'CRAVING SOMETHING DELICIOUS?',
      banner1Subtitle: 'Explore our handcrafted dishes.',
      banner1Cta: 'Browse Menu',
      banner2Title: 'YOUR MEAL, YOUR MOMENT.',
      banner2Subtitle: 'Order effortlessly right from your smartphone.',
      banner2Cta: 'Try Mobile Preview',
      banner3Title: 'DELICIMOBITE, THE JOY OF GOOD FOOD.',
      banner3Subtitle: 'A culinary experience worth discovering.',
      banner3Cta: 'Get the App',
    },
    whatsapp: {
      tooltip: 'Contact us on WhatsApp',
      prefilledMessage:
        'Hello DeliciMobite! I would like to get more information or place an order.',
      modalTitle: 'WhatsApp Direct Support',
      modalSubtitle: 'Start a WhatsApp conversation with our team.',
      configNote:
        'WhatsApp number is configurable in project settings (.env / Contact) with no hardcoded fake number.',
      numberLabel: 'WhatsApp Number (international format)',
      numberPlaceholder: 'e.g. 2126XXXXXXXX',
      saveNumberBtn: 'Save Number',
      savedToast: 'WhatsApp number saved',
      messagePreviewLabel: 'Pre-filled message',
      openChatBtn: 'Open WhatsApp Chat',
      unconfiguredNotice:
        'No WhatsApp number is configured yet. Enter your restaurant WhatsApp number above to enable direct chat links.',
    },
    features: {
      kicker: 'Built for effortless cravings',
      title: 'WHY CHOOSE DELICIMOBITE?',
      subtitle:
        'A mobile architecture engineered to remove every friction point between discovering a dish and enjoying it at home.',
      disclaimer:
        'Functional product showcase: live external payment gateways and courier dispatch APIs are not connected in this preview.',
      items: [
        {
          id: 'fast-order',
          title: 'Fast Ordering',
          description:
            'Browse daily highlights, add dishes to your basket, and confirm your sample order in a few smooth taps.',
          tag: 'Streamlined flow',
        },
        {
          id: 'interactive-menu',
          title: 'Interactive Menu',
          description:
            'Explore every recipe with editorial photography, clear ingredient lists, and intuitive dish customization.',
          tag: 'Visual catalog',
        },
        {
          id: 'secure-payment',
          title: 'Secure Payment',
          description:
            'Checkout flow designed to support bank cards, mobile wallets, or cash on delivery (demonstration UI).',
          tag: 'Ready architecture',
        },
        {
          id: 'order-tracking',
          title: 'Order Tracking',
          description:
            'Follow every stage clearly—order confirmation, kitchen preparation, and handoff progress.',
          tag: 'Live milestones',
        },
        {
          id: 'home-delivery',
          title: 'Home Delivery',
          description:
            'Save favorite delivery addresses and pick preferred doorstep delivery or counter pickup windows.',
          tag: 'Saved addresses',
        },
        {
          id: 'personalized-ux',
          title: 'Personalized Experience',
          description:
            'Keep favorite dishes, dietary notes, and recent orders organized inside a clean personal profile.',
          tag: 'Tailored profile',
        },
      ],
    },
    howItWorks: {
      kicker: 'Four-step mobile flow',
      title: 'HOW IT WORKS',
      subtitle:
        'A seamless four-step journey crafted for effortless meal ordering on iOS and Android.',
      stepLabel: 'STEP',
      steps: [
        {
          number: '01',
          title: 'Download the app',
          description:
            'Install DeliciMobite on your iPhone or Android smartphone and set up your dining profile in seconds.',
          previewTitle: 'Welcome to DeliciMobite',
          previewCaption: 'Quick iOS & Android onboarding',
        },
        {
          number: '02',
          title: 'Explore our menu',
          description:
            'Browse 7 illustrated food categories: burgers, pizza, sandwiches, salads, main dishes, desserts, and drinks.',
          previewTitle: 'Browse food categories',
          previewCaption: '7 curated culinary collections',
        },
        {
          number: '03',
          title: 'Select your favorite dishes',
          description:
            'Inspect dish details, adjust quantities, and build your order basket in real time.',
          previewTitle: 'Dish details & cart',
          previewCaption: 'Instant customization',
        },
        {
          number: '04',
          title: 'Confirm your order',
          description:
            'Review your summary, submit the demo order, and watch preparation progress step by step.',
          previewTitle: 'Order status tracking',
          previewCaption: 'Clear milestone visibility',
        },
      ],
    },
    appPreview: {
      kicker: 'Interactive Simulator · 10 Screens',
      title: 'INSIDE THE MOBILE APPLICATION',
      subtitle:
        'Test all 10 core DeliciMobite mobile screens directly inside the interactive phone frame. Tap controls inside the screen or pick a screen below.',
      interactiveHint: 'Interactive screen — tap directly inside the phone',
      screens: {
        splash: {
          label: '01. Welcome',
          shortTitle: 'Welcome / Splash Screen',
          caption: 'Warm FoodTech brand introduction on iOS and Android launch.',
        },
        auth: {
          label: '02. Login',
          shortTitle: 'Login & Registration',
          caption: 'Fast sign-in or two-field account registration for diners.',
        },
        home: {
          label: '03. Home',
          shortTitle: 'Home Screen',
          caption: 'Instant search, category shortcuts, and chef highlights.',
        },
        menu: {
          label: '04. Menu',
          shortTitle: 'Restaurant Menu',
          caption: 'Full dish list with prep estimates and one-tap cart additions.',
        },
        categories: {
          label: '05. Categories',
          shortTitle: 'Food Categories',
          caption: 'Visual directory across all 7 DeliciMobite food categories.',
        },
        details: {
          label: '06. Product',
          shortTitle: 'Product Details',
          caption: 'High-contrast dish photography, ingredients, and cart customization.',
        },
        cart: {
          label: '07. Cart',
          shortTitle: 'Shopping Cart',
          caption: 'Synced live with the web menu: adjust quantities effortlessly.',
        },
        checkout: {
          label: '08. Checkout',
          shortTitle: 'Checkout (Demo)',
          caption: 'Delivery address confirmation and demo payment method selection.',
        },
        tracking: {
          label: '09. Tracking',
          shortTitle: 'Order Tracking',
          caption: 'Clear step-by-step timeline from kitchen prep to delivery.',
        },
        profile: {
          label: '10. Profile',
          shortTitle: 'User Profile',
          caption: 'Saved addresses, favorite dishes, and FR / EN language sync.',
        },
      },
      phoneUi: {
        splashTagline: 'Crafted flavors, seamless mobile ordering.',
        splashCta: 'Get Started',
        authLoginTab: 'Sign In',
        authRegisterTab: 'Register',
        authNameLabel: 'Full name',
        authEmailLabel: 'Email address',
        authPasswordLabel: 'Password',
        authSubmitLogin: 'Sign In (Demo)',
        authSubmitRegister: 'Create Account (Demo)',
        authGuestHint: 'Continue to Home',
        homeGreeting: 'Hello, foodie',
        homeSearchPlaceholder: 'Search burger, pizza...',
        homePopular: "Chef's Selection",
        menuTitle: 'Restaurant Menu',
        categoriesTitle: 'All Categories',
        detailsPrep: 'Ready in',
        detailsIngredients: 'Key Ingredients',
        detailsAddToCart: 'Add to Cart',
        cartTitle: 'Your Cart',
        cartEmpty: 'Your demo cart is empty.',
        cartSubtotal: 'Subtotal',
        cartServiceFee: 'Service fee (demo)',
        cartTotal: 'Estimated Total',
        cartCheckoutBtn: 'Proceed to Checkout',
        checkoutTitle: 'Order Checkout',
        checkoutAddressLabel: 'Delivery address (demo)',
        checkoutAddressValue: '123 Avenue Mohammed V, Casablanca',
        checkoutPaymentLabel: 'Payment method (simulation)',
        checkoutPaymentCash: 'Cash on delivery',
        checkoutPaymentCard: 'Card payment (UI preview)',
        checkoutDemoNotice: 'Demo flow — no real payment is processed.',
        checkoutConfirmBtn: 'Confirm Order',
        trackingTitle: 'Order Tracking',
        trackingOrderCode: 'Order #DM-2048',
        trackingEtaLabel: 'Estimated time',
        trackingSteps: [
          'Order confirmed',
          'Preparing in kitchen',
          'Out for delivery',
          'Delivered with care',
        ],
        profileTitle: 'My Profile',
        profileRole: 'DeliciMobite Member (Demo)',
        profileSavedAddresses: '2 saved addresses',
        profileFavorites: '4 favorite dishes',
        profileLanguageRow: 'App language',
        profileDemoBadge: 'Preview profile',
      },
    },
    foodMenu: {
      kicker: 'Culinary Catalog · Editable Placeholder Pricing',
      title: 'FOOD MENU PREVIEW',
      subtitle:
        'Browse all 7 food categories and test adding dishes to the demo cart synced with the mobile app preview. MAD prices are editable placeholders.',
      allCategories: 'All Dishes',
      priceBadge: 'Editable MAD price',
      editPriceBtn: 'Edit price',
      savePriceBtn: 'Save',
      addToCart: 'Add to Cart',
      addedToast: 'added to demo cart',
      prepUnit: 'min',
      currency: 'MAD',
      demoNote:
        'Note: These dishes and MAD prices are editable demonstration placeholders and do not represent live restaurant menu pricing.',
    },
    about: {
      kicker: 'About DeliciMobite',
      title: 'WELCOME TO A NEW CULINARY EXPERIENCE.',
      paragraph1:
        'DeliciMobite started with a clear vision: ordering great food on your phone should feel just as thoughtful and inviting as dining at your favorite table.',
      paragraph2:
        'By uniting appetizing editorial photography, thumb-friendly mobile ergonomics, and transparent order tracking, our digital platform connects passionate kitchens with mobile-first diners.',
      pillars: [
        {
          title: 'Culinary Craft',
          detail: 'Honest visual presentation of every dish, texture, and fresh ingredient.',
        },
        {
          title: 'Mobile-First Design',
          detail: 'Ergonomic thumb navigation and crisp readability on the go.',
        },
        {
          title: 'Clear Transparency',
          detail: 'Honest prep windows, clear pricing, and step-by-step tracking.',
        },
      ],
    },
    download: {
      kicker: 'Coming to iOS & Android',
      headline: 'YOUR NEXT MEAL IS ONE TAP AWAY.',
      subtitle:
        'Bring the entire kitchen experience to your pocket. Connect your live App Store and Google Play URLs or scan the preview QR code placeholder.',
      iosTitle: 'iOS Version (iPhone)',
      iosSubtitle: 'Configure App Store link',
      androidTitle: 'Android Version',
      androidSubtitle: 'Configure Google Play link',
      qrTitle: 'Interactive DeliciMobite QR Code',
      qrCaption: 'Scan this official QR code with your phone or open our built-in web scanner.',
      qrPlaceholderNote: 'Authorized destination · https://delicimobite.app/menu',
      qrLaunchBtn: 'Launch QR Scanner',
      qrDownloadBtn: 'Save QR Image',
      qrAuthorizedLabel: 'Verified QR Code',
      badgeNotice:
        'Buttons open store configuration details; official App Store and Google Play badges should be added once live store URLs are published.',
    },
    qrScanner: {
      title: 'DeliciMobite QR Scanner',
      subtitle: 'Live camera scan, image upload, or interactive verification test',
      muteLabel: 'Mute audio',
      unmuteLabel: 'Unmute audio',
      requestCameraBtn: 'Enable Camera & Scan',
      stopCameraBtn: 'Stop Camera',
      uploadImageBtn: 'Upload QR Image',
      testValidBtn: 'Test Valid QR',
      testInvalidBtn: 'Test Invalid QR',
      statusIdleTitle: 'Ready to Scan',
      statusIdleHint:
        'Grant camera permission or upload an image containing an authorized DeliciMobite QR code.',
      statusRequesting: 'Requesting camera permission...',
      statusScanning: 'Center the DeliciMobite QR code inside the glowing frame',
      statusDeniedTitle: 'Camera permission denied or unavailable',
      statusDeniedHint:
        'Allow camera access in browser settings, or use QR image upload and the demo buttons below.',
      statusCameraUnavailable:
        'No camera detected on this device. Use QR image upload or the interactive test mode.',
      errorUnauthorizedTitle: 'Unauthorized QR Code',
      errorUnauthorizedHint:
        'Only verified DeliciMobite URLs are accepted by this scanner.',
      errorUnreadableImage:
        'No readable QR code was found in that image. Please try a clearer image.',
      retryBtn: 'Scan Again',
      successTitle: 'SCAN RÉUSSI !',
      successMessage:
        'Bienvenue chez DeliciMobite. Votre expérience gourmande commence maintenant !',
      transitionNotice: 'Smoothly transitioning to your culinary experience...',
      goToMenuBtn: 'Explore Food Menu',
      goToAppBtn: 'Open App Preview',
      authorizedDomainPrefix: 'Verified URL:',
      hapticsSupportedNote: 'HTML Audio cues & Vibration API haptics ready',
    },
    testimonials: {
      kicker: 'Customer Feedback · Demo Preview',
      title: 'DESIGNED FOR DELIGHTFUL EVERYDAY ORDERS',
      demoTag: 'Demo Content (Illustrative Placeholders)',
      subtitle:
        'These placeholder cards demonstrate the layout reserved for verified customer reviews once the app launches.',
    },
    contact: {
      kicker: 'Get in Touch',
      title: 'CONTACT DELICIMOBITE',
      subtitle:
        'Have a question about the DeliciMobite mobile platform or onboarding your restaurant menu? Send a message or customize the contact placeholders alongside.',
      formTitle: 'Send a Message',
      fullName: 'Full Name',
      fullNamePlaceholder: 'e.g. Youssef El Amrani',
      email: 'Email Address',
      emailPlaceholder: 'you@example.com',
      subject: 'Subject',
      subjectPlaceholder: 'Inquiry about DeliciMobite app',
      message: 'Message',
      messagePlaceholder: 'Write your message here...',
      submitBtn: 'Send Message',
      successTitle: 'Message Recorded (Preview)',
      successBody:
        'Thank you for reaching out. Your inquiry was validated in this interactive demo form.',
      sendAnother: 'Send another message',
      validationName: 'Please enter your full name.',
      validationEmail: 'Please enter a valid email address.',
      validationSubject: 'Please enter a subject.',
      validationMessage: 'Please enter a message (at least 10 characters).',
      infoTitle: 'Contact Details (Editable Placeholders)',
      editPlaceholdersBtn: 'Edit Placeholders',
      doneEditingBtn: 'Save Changes',
      placeholderHint: 'Editable locally so you can preview your brand details.',
      emailLabel: 'Contact Email',
      phoneLabel: 'Phone Number',
      addressLabel: 'Restaurant Address',
      socialsLabel: 'Social Media Accounts',
    },
    footer: {
      description:
        'Modern iOS & Android FoodTech mobile application designed for effortless menu discovery and restaurant food ordering.',
      navigationTitle: 'Navigation',
      platformsTitle: 'Mobile App',
      socialsTitle: 'Social Media',
      legalTitle: 'Legal',
      privacyLink: 'Privacy Policy',
      termsLink: 'Terms and Conditions',
      copyright: '© 2026 DeliciMobite. All rights reserved · Interactive Demo Showcase.',
      backToTop: 'Back to top',
    },
    modals: {
      cartTitle: 'Your Demo Cart',
      cartSubtitle: 'Synced with the DeliciMobite mobile app preview',
      cartEmpty: 'Your demo cart is currently empty.',
      cartBrowseBtn: 'Browse Food Menu',
      cartTestInPhoneBtn: 'Open in Phone Preview',
      cartClearBtn: 'Clear Cart',
      storeTitle: 'App Store & Google Play Link Configuration',
      storeIosLabel: 'Apple iOS Platform',
      storeAndroidLabel: 'Google Android Platform',
      storeBody:
        'Live App Store and Google Play download URLs are not yet configured in this showcase. Connect your published store URLs and official badges before public release.',
      storeNextStep:
        'Meanwhile, test all 10 mobile screens interactively inside the App Preview section.',
      closeBtn: 'Close',
      privacyTitle: 'Privacy Policy (Template)',
      privacyBody: [
        'This DeliciMobite landing website operates as a client-side interactive showcase: no personal data is transmitted to external servers or sold to third parties.',
        'Language selection, edited placeholder MAD prices, and demo cart items remain strictly within your local browser session.',
        'Before publishing the iOS and Android applications, replace this template text with your compliant Privacy Policy.',
      ],
      termsTitle: 'Terms and Conditions (Template)',
      termsBody: [
        'Dish photos, Moroccan Dirham (MAD) placeholder prices, sample testimonials, and checkout flows shown here are for demonstration purposes only.',
        'No real payments are charged and no physical food deliveries are dispatched from this showcase.',
        'Insert your official company registration, delivery terms, and refund policies before launching commercially.',
      ],
      socialPlaceholderMsg: 'Demo social handle — editable in the Contact section.',
    },
  },
};
