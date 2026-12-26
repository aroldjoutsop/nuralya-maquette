/* ============================================================
   TOUT SE CHANGE ICI : marque, textes, couleurs, prix, contacts.
   Marque, adresses, textes et prix sont inventés pour la maquette.
   ============================================================ */
window.SITE = {

  marque: {
    nom: "Nuralya",
    sousNom: "Conciergerie",
    logoLettre: "N",
    ville: "Marrakech",
    titrePage: "Nuralya Conciergerie, votre séjour à Marrakech",
    description: "Tables, villas, chauffeurs, piscines et escapades : une seule personne organise tout votre séjour à Marrakech."
  },

  /* Tant que envoiActif vaut false, rien ne part :
     le site montre seulement le message qui serait envoyé. */
  contact: {
    envoiActif: false,
    whatsapp: "",                 // numéro international sans + ni espace, ex. 237600000000
    formulaireUrl: "",            // facultatif : adresse qui reçoit le formulaire (POST, JSON)
    email: "bonjour@exemple.com",
    instagram: { texte: "Instagram", lien: "" }
  },

  couleurs: {
    sable: "#ceb08e",     // boutons, compteur
    or: "#a98858",        // titres dorés, filets, boutons sur fond clair
    orFonce: "#8f7148",   // survol des boutons dorés
    encre: "#1e1b16",     // texte et sections sombres
    creme: "#f2eadf",
    ivoire: "#fbf6f0",
    peche: "#ecdccc",
    nuit: "#0d0b10",      // section réveillon
    brun: "#3d2a1c"       // section excursions
  },

  hero: {
    image: "img/hero.webp",
    imageTelephone: "img/hero-telephone.webp",
    alt: "Palmiers et transats au bord d'un bassin au crépuscule",
    titre: ["Posez vos valises,", "on tient l'agenda."],
    accroche: "Votre conciergerie privée à Marrakech.",
    bouton1: "Écrire sur WhatsApp",
    bouton2: "Composer mon carnet"
  },

  /* menu : liens de l'en-tête ; pastilles : raccourcis sur la photo d'accueil */
  menu: [
    { ancre: "adresses",  menu: "Nos adresses" },
    { ancre: "reveillon", menu: "Réveillon" },
    { ancre: "tables",    menu: "Tables" },
    { ancre: "piscines",  menu: "Piscines" },
    { ancre: "soins",     menu: "Bien-être" },
    { ancre: "sorties",   menu: "Escapades" },
    { ancre: "villas",    menu: "Villas" },
    { ancre: "voitures",  menu: "Chauffeur" }
  ],
  pastilles: [
    { ancre: "reveillon", texte: "Fêter le 31" },
    { ancre: "tables",    texte: "Bonnes tables" },
    { ancre: "villas",    texte: "Villas & riads" },
    { ancre: "voitures",  texte: "Voiture & chauffeur" },
    { ancre: "soins",     texte: "Bien-être" },
    { ancre: "sorties",   texte: "Escapades" },
    { ancre: "piscines",  texte: "Piscines" }
  ],

  intro: {
    gauche: "Un voyage réussi tient à peu de choses : la bonne table au bon moment, une voiture à l'heure, une villa qui ressemble à ses photos. C'est exactement ce dont nous nous chargeons.",
    droite: "Dites-nous ce que vous aimez et ce que vous fuyez. Une seule personne suit votre dossier, du premier message jusqu'au vol retour, et répond quand vous écrivez.",
    phrase: "Vous choisissez vos envies. Nous réglons les détails."
  },

  adresses: {
    titre: "Nos petites adresses",
    texte: "Trois endroits où passer sans prévenir, pour un café, un déjeuner rapide ou le pain du matin.",
    cartes: [
      { nom: "Café Bergamote", type: "Café & brunch", texte: "Terrasse au soleil dès 8 h, viennoiseries maison et cafés filtrés.", prix: "Sans réservation", photos: ["cafe-1", "cafe-3"] },
      { nom: "Le Grand Bun", type: "Burgers", texte: "Pain brioché du jour, viande hachée minute et légumes du marché.", prix: "Sans réservation", photos: ["cafe-2", "amb-table-2"] },
      { nom: "Fournil des Remparts", type: "Boulangerie", texte: "Levain, longue pousse et petits pains encore tièdes vers 7 h.", prix: "Sans réservation", photos: ["cafe-3", "cafe-1"] }
    ]
  },

  /* afficher : false retire la section et ses liens une fois la fête passée */
  reveillon: {
    afficher: true,
    titre: ["Cheers to", "midnight! 🥂"],
    texte: "Onze façons de passer minuit, du dîner assis à la nuit dans les dunes. Lisez les menus, choisissez l'ambiance, et nous retenons vos places.",
    dateLongue: "Réveillon du 31 décembre",
    soirees: [
      { nom: "Toit Indigo", texte: "Dîner au grand air et comptoir japonais, face aux toits de la médina.", prix: "1 450 ou 1 800 DH par personne",
        menus: [
          { nom: "Menu Crépuscule", prix: "1 450 DH", plats: [["Pour ouvrir","Infusion pétillante au yuzu",""],["Première assiette","Tartare de daurade","Concombre, sésame noir et citron vert."],["Deuxième assiette","Raviolis vapeur aux légumes","Bouillon clair au gingembre."],["Le plat","Bœuf laqué","Riz sauté, oignons nouveaux."],["Le dessert","Crème glacée au thé vert","Tuile au sésame."]] },
          { nom: "Menu Minuit", prix: "1 800 DH", plats: [["Pour ouvrir","Coupe et bouchées du chef",""],["Première assiette","Saint-Jacques snackées","Beurre au miso, pomme verte."],["Deuxième assiette","Tempura de gambas","Sel au piment doux."],["Le plat","Cabillaud confit","Asperges, sauce au soja et à l'orange."],["Le dessert","Chocolat noir et gingembre","Glace à la vanille."]] }
        ] },
      { nom: "Velours Rouge", texte: "Dîner-cabaret dès 20 h 30 : trois tableaux dansés, un trio de jazz, puis un DJ jusqu'à l'aube.", note: "Le choix des plats se fait à la réservation. Une version végétarienne existe au même prix.", prix: "2 700 DH en salle, 2 200 DH au balcon",
        menus: [{ nom: "Menu Grand Soir", prix: "2 700 DH", plats: [["Pour ouvrir","Trois bouchées à partager",""],["L'entrée, au choix","Velouté de potiron rôti","Noisettes et huile d'argan."],["","Saumon mariné à l'aneth","Crème citronnée."],["Le plat, au choix","Filet de bœuf","Gratin fondant, jus corsé."],["","Risotto aux champignons","Copeaux de parmesan."],["Le dessert","Dôme aux fruits rouges","Biscuit pistache."]] }] },
      { nom: "Maison Oriane", texte: "Un menu en cinq assiettes, chacune inspirée d'une saison.", note: "La première coupe est offerte.", prix: "2 900 DH par personne, hors boissons",
        menus: [{ nom: "Menu des saisons", prix: "2 900 DH", plats: [["L'hiver","Bouillon de volaille","Truffe noire et petits légumes."],["Le printemps","Œuf fondant","Petits pois et menthe."],["L'été","Homard tiède","Tomates confites, basilic."],["L'automne","Pintade rôtie","Châtaignes et coings."],["Le retour du froid","Soufflé à l'orange","Sorbet clémentine."]] }] },
      { nom: "Il Giardino", texte: "Grande tablée italienne, puis piste de danse. Tenue vert et or.", prix: "2 400 DH",
        menus: [{ nom: "Menu di festa", prix: "2 400 DH", plats: [["Antipasti","Burrata et légumes grillés","Pain à l'huile d'olive."],["Primo","Tagliatelles aux cèpes","Beurre à la sauge."],["Secondo","Bar en croûte de sel","Pommes de terre au romarin."],["Dolce","Tiramisu à partager",""]] }] },
      { nom: "La Braise", texte: "Viandes au feu de bois, orchestre live et feu de joie au jardin.", note: "Uniquement sur réservation.", prix: "À partir de 1 900 DH",
        menus: [{ nom: "Menu du feu", prix: "1 900 DH", plats: [["Pour ouvrir","Os à moelle grillé","Fleur de sel et pain toasté."],["L'entrée","Poireaux sous la cendre","Vinaigrette aux herbes."],["Le plat","Côte de bœuf à partager","Beurre maître d'hôtel, frites maison."],["Le dessert","Ananas rôti","Caramel au poivre."]] }] },
      { nom: "Sale e Limone", texte: "La mer dans l'assiette, une carte sicilienne servie au milieu de la table.", prix: "3 100 DH",
        menus: [{ nom: "Menu della notte", prix: "3 100 DH", plats: [["Crudo","Crevettes rouges et agrumes",""],["Antipasto","Poulpe grillé","Pommes de terre et câpres."],["Primo","Linguine aux palourdes","Persil et citron."],["Secondo","Turbot rôti","Fenouil confit."],["Dolce","Cannoli à la ricotta","Pistaches concassées."]] }] },
      { nom: "Chez Zia Rosa", texte: "Un Nouvel An en famille : pâtes fraîches, chansons et lentilles porte-bonheur.", note: "Un verre de bulles offert à l'arrivée.", prix: "1 300 DH par personne, hors boissons",
        menus: [{ nom: "Menu de famille", prix: "1 300 DH", plats: [["Pour commencer","Légumes marinés et focaccia",""],["Les pâtes","Lasagnes au four","Ragù mijoté sept heures."],["Le plat","Polpette et lentilles","Selon la tradition."],["Le dessert","Panna cotta","Coulis de fraise."]] }] },
      { nom: "Villa Mirador", texte: "Soirée disco dans une villa à facettes, avec trois ambiances.", note: "Le prix dépend de l'espace : jardin d'hiver 2 600 DH, mezzanine 2 950 DH, grand salon 3 300 DH.", prix: "De 2 600 à 3 300 DH par personne",
        menus: [{ nom: "Menu Studio", prix: "dès 2 600 DH", plats: [["Pour ouvrir","Gougères au fromage",""],["L'entrée","Carpaccio de betterave","Chèvre frais et noix."],["Le plat","Suprême de volaille","Purée de céleri, jus au thym."],["Le dessert","Boule à facettes au chocolat","Mousse légère, éclats de praliné."]] }] },
      { nom: "Camp Tamaris", suite: ", désert de pierres", texte: "Coucher de soleil, grand dîner sous la tente, musiciens gnaouas et réveil face aux dunes.", prix: "1 750 DH par personne",
        menus: [{ nom: "Menu du bivouac", prix: "1 750 DH", plats: [["Pour ouvrir","Thé à la menthe et amandes grillées",""],["Les salades","Six petites assiettes marocaines",""],["Le plat","Agneau de sept heures","Semoule fine, légumes du jardin."],["Le dessert","Pastilla au lait","Fleur d'oranger."]] }] },
      { nom: "Atelier Sept", texte: "Dîner assis puis bar ouvert jusqu'à 3 h.", prix: "2 100 DH" },
      { nom: "Pagode Noire", texte: "Bal masqué, percussions et cuisine d'Asie.", prix: "Tarif sur demande" }
    ]
  },

  tables: {
    titre: "Tables & Evenings",
    texte: "Une adresse feutrée pour deux, une grande tablée d'amis ou un plat dont vous parlerez encore en rentrant. Donnez-nous l'heure et le nombre de couverts : nous appelons, nous insistons s'il le faut, et vous n'avez plus qu'à vous asseoir.",
    bouton: "Réserver une table",
    cartes: [
      { nom: "Velours Rouge", type: "Dîner-spectacle", texte: "Rideaux lourds, lumière basse et scène au milieu de la salle.", prix: "Tarif sur place", photos: ["table-1", "amb-table-3", "amb-table-1"] },
      { nom: "Il Giardino", type: "Italien", texte: "Pâtes roulées chaque matin et une burrata qui se mérite.", prix: "Tarif sur place", photos: ["table-2", "table-9", "amb-table-2"] },
      { nom: "La Braise", type: "Grillades", texte: "Grande salle sombre, viandes maturées et cuisson au feu de bois.", prix: "Tarif sur place", photos: ["table-3", "amb-table-2", "amb-table-3"] },
      { nom: "Maison Oriane", type: "Gastronomique", texte: "Une cuisine de saison, précise, servie sans cérémonie inutile.", prix: "Tarif sur place", photos: ["table-4", "amb-table-4", "amb-table-1"] },
      { nom: "Dar Selma", type: "Cuisine marocaine · Médina", texte: "Tajines longuement mijotés, couscous du vendredi et pain chaud.", prix: "Tarif sur place", photos: ["table-5", "amb-sortie-2"] },
      { nom: "Toit Indigo", type: "Toit-terrasse", texte: "À réserver pour le coucher du soleil, avec une étole en hiver.", prix: "Tarif sur place", photos: ["table-6", "table-8", "amb-table-3"] },
      { nom: "Ambre & Sel", type: "Bistrot chic", texte: "Suspensions dorées, nappes blanches et carte courte.", prix: "Tarif sur place", photos: ["table-7", "amb-table-1", "amb-table-4"] },
      { nom: "Pagode Noire", type: "Asiatique", texte: "Sushis au comptoir, petites assiettes et platines le week-end.", prix: "Tarif sur place", photos: ["table-8", "amb-table-3"] },
      { nom: "Chez Zia Rosa", type: "Trattoria", texte: "Pizzas à pâte fine, plats du dimanche et portions sincères.", prix: "Tarif sur place", photos: ["table-9", "table-2"] },
      { nom: "Sale e Limone", type: "Poissons & pâtes", texte: "Coquillages, crevettes et citron, sur une nappe bien repassée.", prix: "Tarif sur place", photos: ["table-10", "amb-table-1", "amb-table-2"] },
      { nom: "La Pergola", type: "Déjeuner · Sur la côte", texte: "Une table face à l'eau, à prévoir lors d'une journée à la mer.", prix: "Tarif sur place", photos: ["table-11", "table-10"] },
      { nom: "Atelier Sept", type: "Cuisine crue", texte: "Carpaccios et marinades, à la lueur de quelques bougies.", prix: "Tarif sur place", photos: ["table-12", "amb-table-4", "amb-table-3"] },
      { nom: "Cardamome", type: "Indien", texte: "Currys doux ou relevés, et pains gonflés à la minute.", prix: "Tarif sur place", photos: ["table-13", "amb-table-2"] }
    ]
  },

  piscines: {
    titre: "Pool Days",
    texte: "Palmeraie tranquille, toit-terrasse ou patio de riad : une journée les pieds dans l'eau, avec le transat déjà réservé à votre nom.",
    bouton: "Noter dans mon carnet",
    motCarnet: "piscine",
    cartes: [
      { nom: "Les Trois Palmiers", type: "Entrée à la journée", texte: "Long bassin calme, parasols de paille et déjeuner léger.", prix: "Dès 350 DH", photos: ["pool-1", "amb-pool-2"] },
      { nom: "Bassin Bleu", type: "Piscine d'hôtel", texte: "Grands parasols, serviettes fournies et bar au bord de l'eau.", prix: "Dès 400 DH", photos: ["pool-2", "amb-pool-2"] },
      { nom: "Rosa Club", type: "Club piscine", texte: "Parasols roses, musique l'après-midi et cocktails sans alcool.", prix: "Tarif sur place", photos: ["pool-3", "pool-6"] },
      { nom: "Riad Zellige", type: "Patio · Médina", texte: "Un bassin à l'ombre des arcades, pour une pause entre deux souks.", prix: "Dès 250 DH", photos: ["pool-4", "amb-pool-1", "amb-villa-4"] },
      { nom: "Toit Indigo", type: "Toit-terrasse", texte: "Débordement face au couchant. Venez une heure avant.", prix: "Tarif sur place", photos: ["pool-5", "table-6"] },
      { nom: "Jardin Clair", type: "Entrée à la journée", texte: "Peu de transats, beaucoup de silence.", prix: "Sans réservation", photos: ["pool-6", "pool-7"] },
      { nom: "La Pinède", type: "Piscine au jardin", texte: "Pelouse, brique chaude et sieste à l'ombre des arbres.", prix: "Sans réservation", photos: ["pool-7", "amb-pool-1"] },
      { nom: "Cabane du Large", type: "Plage · Sur la côte", texte: "Une vraie journée de plage, chauffeur compris si vous le souhaitez.", prix: "Tarif sur place", photos: ["pool-8", "table-11"] }
    ]
  },

  soins: {
    titre: "Care & Calm",
    texte: "Barbier, hammam, massage ou soin du visage : nous choisissons l'heure qui tombe bien dans votre journée et nous prévenons de vos préférences.",
    bouton: "Noter dans mon carnet",
    motCarnet: "bien-être",
    cartes: [
      { nom: "Barbier Numéro 9", type: "Barbier", texte: "Coupe, serviette chaude et taille de barbe au rasoir.", prix: "Dès 80 DH", photos: ["soin-1"] },
      { nom: "Hammam Lalla Nour", type: "Hammam", texte: "Vapeur, savon noir et gommage, puis un thé au calme.", prix: "Dès 380 DH", photos: ["soin-2", "soin-5", "amb-soin-1"] },
      { nom: "Institut Pétale", type: "Soin du visage", texte: "Masques doux, mains, pieds et mise en beauté.", prix: "Tarif sur place", photos: ["soin-3", "amb-soin-2"] },
      { nom: "Les Mains d'Or", type: "Massage", texte: "Une heure aux huiles tièdes, seul ou à deux.", prix: "Dès 450 DH", photos: ["soin-4", "amb-soin-2", "amb-soin-1"] },
      { nom: "Spa Fleur d'Oranger", type: "Spa", texte: "Rituel complet, du bain au repos sous les voilages.", prix: "Tarif sur place", photos: ["soin-5", "soin-2", "amb-soin-1"] }
    ]
  },

  sorties: {
    titre: "Out & Away",
    texte: "À une heure de la ville, le décor change déjà. Dunes, sommets, ciel ou plage : choisissez votre journée, nous organisons le trajet, le guide et le déjeuner.",
    bouton: "Noter dans mon carnet",
    motCarnet: "escapade",
    cartes: [
      { nom: "Nuit sous la tente", type: "Désert", texte: "Dîner aux lanternes, musique et ciel plein d'étoiles.", prix: "Dès 1 200 DH par personne", photos: ["sortie-1", "amb-sortie-2", "amb-sortie-1"] },
      { nom: "Marche des dromadaires", type: "Désert", texte: "Une heure au pas lent, avec un guide qui connaît chaque dune.", prix: "Dès 300 DH par personne", photos: ["sortie-2", "amb-sortie-1"] },
      { nom: "Quad au couchant", type: "Quad & buggy", texte: "Casque, lunettes et pistes de sable, débutants bienvenus.", prix: "Dès 450 DH par personne", photos: ["sortie-3", "amb-sortie-1"] },
      { nom: "Vol en parapente", type: "Parapente · Montagne", texte: "Vol en duo avec un moniteur, puis atterrissage dans la vallée.", prix: "Dès 850 DH par personne", photos: ["sortie-4"] },
      { nom: "Lever en montgolfière", type: "Montgolfière · Plaine", texte: "Départ avant l'aube et petit-déjeuner berbère à l'arrivée.", prix: "Dès 1 900 DH par personne", photos: ["sortie-5"] },
      { nom: "Journée jet-ski", type: "Jet-ski · Sur la côte", texte: "Route panoramique, sortie en mer et poisson grillé à midi.", prix: "Tarif sur place", photos: ["sortie-6", "pool-8"] }
    ]
  },

  villas: {
    titre: "Homes & Villas",
    texte: "Pour un couple, une tribu ou un anniversaire qui compte. Nous visitons les maisons avant de vous les proposer, et la clé vous attend avec le réfrigérateur plein.",
    bouton: "Noter dans mon carnet",
    motCarnet: "villa",
    cartes: [
      { nom: "Résidence Azurine", type: "Villa · Route du golf · 4 chambres", texte: "Bassin en arc de cercle, terrasses à l'étage et jardin clos. Idéale pour deux familles qui veulent chacune leur coin.", prix: "Dès 380 € la nuit", photos: ["villa-1", "amb-villa-1", "amb-villa-3"] },
      { nom: "Villa Cèdre", type: "Villa · Quartier résidentiel · 5 chambres", texte: "Bois clair, grandes baies vitrées et pelouse au bord de l'eau. Salle de jeux, cuisine équipée et ménage chaque matin.", prix: "Dès 720 € la nuit", photos: ["villa-2", "amb-villa-2", "amb-villa-3"] },
      { nom: "Maison des Lianes", type: "Maison · Palmeraie · 3 chambres", texte: "Murs couverts de verdure et bassin éclairé la nuit. Chef à domicile sur demande.", prix: "Dès 540 € la nuit", photos: ["villa-3", "amb-villa-4", "amb-villa-1"] },
      { nom: "Villa Améthyste", type: "Villa · Collines · 6 chambres, 12 personnes", texte: "Salon d'extérieur face au couchant, piscine chauffée et salle de sport. Chauffeur et petit-déjeuner en option.", prix: "Tarif selon vos dates", photos: ["villa-4", "amb-villa-2", "amb-villa-3", "amb-villa-1"] }
    ],
    encart: { titre: "Une autre maison en tête ?", texte: "Ces quatre adresses ne sont qu'un début. Donnez-nous vos dates, votre budget et le nombre de lits : nous revenons vers vous avec une courte sélection.", bouton: "Demander un devis",
      message: "je cherche une villa ou un appartement.\n• Dates : \n• Nombre de personnes : \n• Budget : " }
  },

  voitures: {
    titre: "On the Road",
    texte: "Un chauffeur à l'aéroport, une voiture pour la semaine ou un cabriolet pour une seule soirée. Le véhicule arrive propre, le plein fait, à l'adresse que vous indiquez.",
    bouton: "Noter dans mon carnet",
    motCarnet: "voiture",
    cartes: [
      { nom: "Grande berline", type: "Berline · avec ou sans chauffeur", prix: "Tarif sur demande", photos: ["auto-1", "amb-auto-1"] },
      { nom: "Grand SUV", type: "SUV · avec ou sans chauffeur", prix: "Tarif sur demande", photos: ["auto-2"] },
      { nom: "SUV coupé", type: "SUV coupé · avec ou sans chauffeur", prix: "Tarif sur demande", photos: ["auto-3", "amb-auto-1"] },
      { nom: "SUV sport", type: "SUV · avec ou sans chauffeur", prix: "Tarif sur demande", photos: ["auto-4"] },
      { nom: "Cabriolet blanc", type: "Cabriolet · avec ou sans chauffeur", prix: "Tarif sur demande", photos: ["auto-5", "amb-auto-2"] },
      { nom: "Cabriolet gris", type: "Cabriolet · sans chauffeur", prix: "Tarif sur demande", photos: ["auto-6", "amb-auto-2"] },
      { nom: "SUV blanc", type: "SUV · avec ou sans chauffeur", prix: "Tarif sur demande", photos: ["auto-7"] },
      { nom: "SUV compact", type: "SUV · sans chauffeur", prix: "Tarif sur demande", photos: ["auto-8"] },
      { nom: "Petite citadine", type: "Citadine · sans chauffeur", prix: "Tarif sur demande", photos: ["auto-9"] },
      { nom: "Van familial", type: "Van · avec chauffeur", prix: "Tarif sur demande", photos: ["auto-10"] }
    ],
    autre: { question: "Besoin d'un transfert ou d'un modèle précis ?", nom: "Autre véhicule ou transfert" }
  },

  etapes: {
    titre: "En trois temps",
    liste: [
      { titre: "Vous racontez", texte: "Quelques lignes sur WhatsApp ou le carnet rempli ici : vos dates, vos envies, vos impératifs." },
      { titre: "Nous organisons", texte: "Nous appelons chaque adresse, bloquons les horaires et vous envoyons un programme clair." },
      { titre: "Vous savourez", texte: "Un retard, une envie de dernière minute ? Un message suffit, nous réajustons." }
    ]
  },

  demande: {
    titre: "Votre séjour, à votre façon",
    texte: "Pas encore d'idée précise ? Indiquez vos dates et deux ou trois envies, nous vous proposons un premier programme.",
    note: "Nous répondons dans la journée. Vos coordonnées servent uniquement à préparer ce séjour.",
    exempleEnvies: "Un riad pour quatre, un massage à l'arrivée, une nuit dans le désert…"
  },

  pied: {
    phrase: "Vous voyagez, nous veillons.",
    liste: "Bonnes tables · Villas & riads · Voiture & chauffeur · Bien-être · Escapades"
  },

  /* Cadrage d'une photo quand le centre ne convient pas : "nom": "horizontal vertical" */
  cadrage: { "auto-10": "72% 50%", "auto-2": "38% 50%", "cafe-3": "55% 50%", "villa-2": "40% 50%", "table-8": "40% 50%", "sortie-4": "50% 60%" }
};
