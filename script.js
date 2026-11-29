
// 1. Fonction pour normaliser les textes
function normaliser(texte = "") {
    return String(texte)
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

// 2. Base de données des 10 établissements publics
const baseEtablissements = [

    {
        id: "encg",
        nom: "Écoles Nationales de Commerce et de Gestion (ENCG)",
        image: "encg.jpeg",
        description: "Les ENCG sont des établissements publics universitaires spécialisés dans le commerce, la gestion et le management. La formation associe les matières économiques, financières et commerciales à des projets pratiques, des stages et des études de cas. Elles préparent les étudiants à travailler dans les entreprises, les banques, les cabinets de conseil ou à créer leur propre activité.",
        formations: "Le cursus commence par un tronc commun en économie, gestion, comptabilité, droit, statistiques et management. Selon l'école et les options ouvertes, les étudiants peuvent ensuite se spécialiser en Finance, Audit et contrôle de gestion, Marketing, Commerce international, Gestion des ressources humaines ou Management.",
        conditions: "L'accès en première année est ouvert aux bacheliers des séries admises par l'avis officiel du concours TAFEM. La sélection se fait sur la base des critères et du classement prévus pour l'année concernée. Les séries acceptées et les seuils peuvent varier selon la session : il faut consulter l'avis national et les informations de l'ENCG choisie. Réussir les conditions de candidature ne signifie pas être automatiquement admis.",
        duree: "5 années d'études, organisées généralement en deux années préparatoires intégrées suivies de trois années de formation approfondie et de spécialisation.",
        diplomes: "Diplôme des Écoles Nationales de Commerce et de Gestion (DENCG), selon le parcours et l'organisation pédagogique de l'établissement.",
        debouches: "Les diplômés peuvent travailler dans les domaines de la comptabilité, de l'audit, de la finance, du contrôle de gestion, du marketing, du commerce international, des ressources humaines, du conseil et du management. Ils peuvent aussi poursuivre leurs études ou créer une entreprise.",
        villes: "Les ENCG sont présentes dans plusieurs villes du Maroc, notamment Agadir, Béni Mellal, Casablanca, Dakhla, El Jadida, Fès, Kénitra, Marrakech, Meknès, Oujda, Settat et Tanger. Vérifier la liste des campus et les formations proposées sur le site du réseau ou de l'école choisie.",
        site: "https://www.encg.umi.ac.ma/"
    },

    {
        id: "fs",
        nom: "Facultés des Sciences (FS)",
        image: "fs.jpeg",
        description: "Les Facultés des Sciences sont des établissements publics universitaires consacrés à l'enseignement des sciences fondamentales et appliquées. Elles permettent d'acquérir des bases théoriques et pratiques en sciences, avec des cours magistraux, des travaux dirigés et des travaux pratiques en laboratoire. Elles constituent aussi une voie de poursuite d'études vers des Masters et des formations spécialisées.",
        formations: "Selon la faculté, les parcours peuvent comprendre les Sciences Mathématiques, l'Informatique, la Physique, la Chimie, les Sciences de la Vie, les Sciences de la Terre et de l'Univers, ainsi que certaines licences appliquées ou professionnelles. Les intitulés et les places disponibles changent d'une université à l'autre.",
        conditions: "L'accès en première année se fait après l'obtention du baccalauréat ou d'un diplôme équivalent. La série du bac doit correspondre aux prérequis du parcours choisi. Certaines formations peuvent appliquer une sélection ou des conditions particulières. Il faut consulter l'offre de formation et les modalités d'inscription de la faculté concernée.",
        duree: "La Licence se prépare généralement en 3 années, réparties en 6 semestres. La durée exacte dépend du diplôme et du parcours choisi.",
        diplomes: "Licence fondamentale ou diplôme de Licence correspondant au parcours proposé. Certaines facultés proposent également des licences à orientation appliquée ou professionnelle.",
        debouches: "Les diplômés peuvent poursuivre vers un Master ou se diriger, selon leur spécialité, vers l'informatique, les laboratoires, l'analyse, l'industrie, l'environnement, la recherche, l'enseignement après les formations et concours requis, ou les métiers scientifiques et techniques.",
        villes: "Les Facultés des Sciences existent dans plusieurs villes universitaires du Maroc. Le choix de la ville dépend de l'université et de la spécialité recherchée.",
        site: "https://www.enssup.gov.ma/"
    },

    {
        id: "fst",
        nom: "Facultés des Sciences et Techniques (FST)",
        image: "fst.jpeg",
        description: "Les FST sont des établissements publics universitaires qui associent les sciences fondamentales à leurs applications technologiques. La formation comprend des cours scientifiques, des travaux pratiques, des projets et parfois des stages. Elles s'adressent particulièrement aux étudiants intéressés par les sciences, l'informatique, l'industrie et les technologies.",
        formations: "Les parcours proposés peuvent inclure les Mathématiques, l'Informatique, la Physique, la Chimie, la Biologie, la Géologie, le Génie électrique, le Génie mécanique, le Génie civil et les sciences industrielles. L'offre varie selon la FST. En première année, l'accès post-bac concerne notamment les parcours de Licence en Sciences et Techniques (LST).",
        conditions: "L'accès en première année de Licence en Sciences et Techniques est ouvert aux titulaires d'un baccalauréat scientifique ou technique correspondant aux prérequis de la filière. La sélection se fait selon les critères de l'établissement et les résultats scolaires. Les conditions ne sont pas identiques pour toutes les spécialités : il faut vérifier l'avis d'admission de la FST choisie.",
        duree: "La Licence en Sciences et Techniques dure généralement 3 années, soit 6 semestres. Les formations d'ingénieur proposées dans certains établissements suivent un parcours distinct et ne sont pas toutes accessibles directement après le bac.",
        diplomes: "Diplôme de Licence en Sciences et Techniques (LST) pour le parcours correspondant. La poursuite vers un Master ou une autre formation dépend des conditions d'accès de l'établissement.",
        debouches: "Les diplômés peuvent poursuivre en Master ou s'orienter vers les métiers de l'informatique, des laboratoires, de la qualité, de la production industrielle, de l'environnement, de la maintenance et des domaines scientifiques ou techniques liés à leur spécialité.",
        villes: "Les FST sont implantées dans plusieurs villes du Maroc, notamment Fès, Marrakech, Settat, Tanger, Béni Mellal et Errachidia. Les filières disponibles dépendent de chaque établissement.",
        site: "https://www.enssup.gov.ma/"
    },

    {
        id: "est",
        nom: "Écoles Supérieures de Technologie (EST)",
        image: "EST.jpeg",
        description: "Les EST sont des établissements publics universitaires qui proposent des formations technologiques et professionnalisantes. Leur enseignement combine les cours théoriques, les travaux pratiques, les projets et les stages en entreprise. Elles conviennent aux étudiants qui souhaitent acquérir des compétences techniques et professionnelles dans un domaine précis.",
        formations: "Selon l'école, les formations peuvent concerner le Génie informatique, le Génie électrique, le Génie industriel et maintenance, les Techniques de management, la Gestion des entreprises, les réseaux, la qualité, la sécurité et l'environnement. À l'EST de Safi, les filières DUT annoncées pour 2026-2027 comprennent notamment Génie informatique, Techniques de management, Génie industriel et maintenance, Génie électrique et systèmes automatisés, Énergie durable et hydrogène vert, QHSE et Instrumentation et mesures physico-chimiques.",
        conditions: "L'accès en première année des formations post-bac se fait après l'obtention du baccalauréat, par candidature sur la plateforme nationale Cursussup lorsque la filière y est concernée. La sélection se fait selon les critères, les séries du bac admises et le classement des candidats. Les conditions exactes dépendent de l'EST et de la filière choisie.",
        duree: "Le DUT se prépare généralement en 2 années, réparties en 4 semestres. Certaines EST proposent aussi d'autres parcours, dont la durée et les conditions peuvent être différentes.",
        diplomes: "Diplôme Universitaire de Technologie (DUT) pour les parcours concernés. L'intitulé du diplôme dépend de la formation suivie.",
        debouches: "Les diplômés peuvent intégrer des entreprises industrielles, informatiques, commerciales ou de services comme techniciens supérieurs, assistants de gestion, développeurs, techniciens de maintenance, techniciens qualité ou collaborateurs dans les domaines correspondant à leur spécialité. La poursuite d'études dépend des conditions d'admission des formations visées.",
        villes: "Les EST sont présentes dans plusieurs villes du Maroc, dont Safi, Essaouira, Casablanca, Salé, Meknès, Fès, Oujda, Agadir et autres villes universitaires. Les formations ne sont pas les mêmes dans toutes les écoles.",
        site: "https://www.ests.uca.ma/"
    },

    {
        id: "bts",
        nom: "Brevet de Technicien Supérieur (BTS)",
        image: "bts.jpeg",
        description: "Le BTS est une formation publique à caractère professionnel, dispensée dans des établissements et lycées qui proposent des sections de techniciens supérieurs. Elle vise à préparer les étudiants à exercer un métier précis grâce à un enseignement technique, des travaux pratiques, des projets et des périodes de stage. La formation est conçue pour rapprocher les apprentissages des besoins des entreprises.",
        formations: "Les spécialités varient selon les établissements. Elles peuvent comprendre le Développement des systèmes d'information, l'Électrotechnique, la Maintenance industrielle, la Comptabilité et gestion, le Commerce, la Gestion des PME, la Construction, les Systèmes électroniques, l'Hôtellerie et d'autres domaines techniques ou tertiaires.",
        conditions: "L'accès se fait après l'obtention du baccalauréat ou d'un diplôme équivalent, dans les séries admises pour la spécialité demandée. La sélection s'effectue selon les modalités officielles de la campagne d'admission, notamment l'étude du dossier et le classement des candidatures. Il faut vérifier les spécialités ouvertes et les conditions de chaque établissement.",
        duree: "La formation dure généralement 2 années, organisées en 4 semestres, avec des enseignements professionnels et des stages.",
        diplomes: "Brevet de Technicien Supérieur (BTS), dans la spécialité préparée.",
        debouches: "Les titulaires peuvent travailler comme techniciens supérieurs, assistants de gestion, techniciens de maintenance, collaborateurs en comptabilité, techniciens informatiques ou technico-commerciaux, selon leur spécialité. Ils peuvent également présenter des candidatures pour poursuivre leurs études, sous réserve des conditions de la formation visée.",
        villes: "Les sections BTS sont réparties dans plusieurs lycées et établissements publics au Maroc. La ville et les spécialités disponibles dépendent de la carte des formations publiée pour chaque année.",
        site: "https://www.men.gov.ma/"
    },

    {
        id: "ens",
        nom: "Écoles Normales Supérieures (ENS)",
        image: "ens.jpeg",
        description: "Les ENS sont des établissements publics universitaires spécialisés dans la formation aux métiers de l'éducation et de l'enseignement. Elles proposent notamment des Licences d'Éducation qui permettent d'acquérir des connaissances disciplinaires et des compétences pédagogiques. Les étudiants y découvrent les méthodes d'apprentissage, la didactique, la communication et les pratiques liées à l'enseignement.",
        formations: "Les parcours dépendent de l'établissement et peuvent comprendre la Licence d'Éducation – Enseignement primaire, ainsi que des parcours orientés vers l'enseignement secondaire dans des disciplines comme les Mathématiques, la Physique-Chimie, les Sciences de la Vie et de la Terre, le Français ou l'Arabe. Toutes les spécialités ne sont pas proposées dans chaque ENS.",
        conditions: "L'accès aux Licences d'Éducation se fait après le baccalauréat ou un diplôme équivalent. Selon la formation, la sélection peut comprendre une étude du dossier, des critères de notes, un concours ou d'autres conditions indiquées dans l'avis officiel. Certaines licences peuvent fixer une limite d'âge. Il faut vérifier les conditions de la spécialité choisie.",
        duree: "La Licence d'Éducation dure généralement 3 années, soit 6 semestres.",
        diplomes: "Licence d'Éducation dans la spécialité suivie.",
        debouches: "La formation prépare principalement aux métiers de l'enseignement et de l'éducation. Elle peut aussi permettre de poursuivre en Master dans les domaines de l'éducation, de la didactique ou des disciplines étudiées. L'accès à un poste dans l'enseignement public dépend des concours et des conditions de recrutement en vigueur.",
        villes: "Les ENS sont implantées dans plusieurs villes universitaires du Maroc, notamment Marrakech, Fès, Tétouan et autres villes selon le réseau des établissements.",
        site: "https://ens.uca.ma/"
    },

    {
        id: "esef",
        nom: "Écoles Supérieures de l'Éducation et de la Formation (ESEF)",
        image: "esef.jpeg",
        description: "Les ESEF sont des établissements publics universitaires consacrés à la formation dans les domaines de l'éducation, de l'enseignement et de la pédagogie. Elles proposent des parcours qui associent les connaissances dans une discipline à l'apprentissage des méthodes d'enseignement. Les étudiants développent des compétences en communication, en préparation des cours, en évaluation et en accompagnement des élèves.",
        formations: "Les formations peuvent comprendre des Licences d'Éducation destinées à l'enseignement primaire ou secondaire. Selon l'établissement, les spécialités peuvent porter sur les Mathématiques, les Sciences, les Langues, les Sciences humaines ou d'autres disciplines scolaires. L'offre exacte doit être vérifiée auprès de l'ESEF concernée.",
        conditions: "L'accès aux formations de première année se fait après le baccalauréat ou un diplôme équivalent. Les conditions dépendent de la spécialité : série du bac exigée, résultats scolaires, étude du dossier et éventuellement concours ou test de sélection. Il faut consulter l'avis d'admission de l'établissement pour connaître les critères applicables.",
        duree: "La Licence d'Éducation se déroule généralement sur 3 années, réparties en 6 semestres.",
        diplomes: "Licence d'Éducation dans la spécialité choisie, selon l'offre de formation de l'établissement.",
        debouches: "Les diplômés peuvent se préparer aux métiers de l'enseignement, de l'éducation et de l'accompagnement pédagogique. Ils peuvent aussi poursuivre leurs études en Master. L'accès à l'enseignement public nécessite de satisfaire aux conditions de recrutement et aux concours en vigueur.",
        villes: "Les ESEF sont présentes dans plusieurs villes universitaires du Maroc. Les spécialités et les places disponibles varient selon l'établissement.",
        site: "https://www.enssup.gov.ma/"
    },

    {
        id: "ofppt",
        nom: "Office de la Formation Professionnelle et de la Promotion du Travail (OFPPT)",
        image: "ofppt.jpeg",
        description: "L'OFPPT est un établissement public qui propose des formations professionnelles dans de nombreux secteurs. Son objectif est de préparer les jeunes à exercer un métier grâce à des cours pratiques, des ateliers, des projets et des stages en entreprise. Les formations couvrent notamment les domaines du numérique, de l'industrie, de la gestion, du commerce, du tourisme, du bâtiment et des services.",
        formations: "Après le baccalauréat, les candidats peuvent notamment postuler au niveau Technicien Spécialisé. Les spécialités proposées dépendent des instituts et peuvent inclure Développement digital, Infrastructure digitale, Gestion des entreprises, Génie civil, Électromécanique des systèmes automatisés, Génie climatique, Diagnostic automobile, Management hôtelier et Management touristique.",
        conditions: "Pour accéder au niveau Technicien Spécialisé, il faut être titulaire du baccalauréat ou d'un diplôme équivalent et avoir 30 ans au maximum à la date d'inscription. L'accès à chaque filière dépend de la série du baccalauréat et des conditions propres à la spécialité. La sélection peut tenir compte du dossier et des places disponibles.",
        duree: "La formation de Technicien Spécialisé dure 2 années en formation initiale de jour. Cette durée comprend les enseignements professionnels et les stages prévus dans le cursus.",
        diplomes: "Diplôme de Technicien Spécialisé (DTS) dans la spécialité suivie.",
        debouches: "Les diplômés peuvent exercer comme techniciens spécialisés, développeurs, techniciens réseaux, gestionnaires, techniciens de maintenance, collaborateurs dans le tourisme ou dans les métiers correspondant à leur formation. Les possibilités dépendent des compétences acquises et du secteur choisi.",
        villes: "L'OFPPT possède des instituts et centres dans de nombreuses villes du Maroc, notamment Safi, Marrakech, Casablanca, Rabat, Agadir, Fès, Tanger, Oujda et plusieurs autres villes. Les filières disponibles varient selon chaque institut.",
        site: "https://www.ofppt.ma/"
    },

    {
        id: "ensa",
        nom: "Écoles Nationales des Sciences Appliquées (ENSA)",
        image: "ensa.jpeg",
        description: "Les ENSA sont des écoles publiques d'ingénieurs qui forment des profils scientifiques et techniques capables de concevoir, développer et gérer des solutions technologiques. La formation combine les sciences fondamentales, les matières de spécialité, les projets, les travaux pratiques et les stages en entreprise. Les étudiants suivent un parcours progressif qui les prépare aux responsabilités d'ingénieur.",
        formations: "Après l'admission en première année, les étudiants suivent un cycle préparatoire intégré en sciences et techniques. Ils poursuivent ensuite dans un cycle ingénieur, avec des spécialités qui varient selon l'école : Génie informatique, Génie électrique, Génie industriel, Génie civil, Génie mécanique, Réseaux et télécommunications, Systèmes embarqués ou autres spécialités proposées localement.",
        conditions: "L'accès direct en première année est destiné aux titulaires d'un baccalauréat scientifique ou technique figurant dans la liste officielle des séries admises au concours national ENSA. La sélection se fait selon les modalités nationales, les résultats scolaires et le classement des candidats. Les séries admises et les critères doivent être vérifiés dans l'avis officiel de l'année de candidature.",
        duree: "Le parcours ingénieur dure généralement 5 années : 2 années de cycle préparatoire intégré, puis 3 années de cycle ingénieur.",
        diplomes: "Diplôme d'Ingénieur d'État dans la spécialité suivie, après validation de l'ensemble du cycle ingénieur.",
        debouches: "Les diplômés peuvent travailler dans les entreprises industrielles, les sociétés informatiques, les bureaux d'études, les télécommunications, le bâtiment, l'énergie, les réseaux, la production et la gestion de projets techniques. Les débouchés dépendent de la spécialité choisie.",
        villes: "Le réseau ENSA comprend plusieurs villes, notamment Agadir, Al Hoceima, Béni Mellal, Berrechid, El Jadida, Fès, Kénitra, Khouribga, Marrakech, Oujda, Safi, Tanger et Tétouan. Les spécialités disponibles diffèrent d'une école à l'autre.",
        site: "https://www.ensa-maroc.com/"
    },

    {
        id: "eniad",
        nom: "École Nationale de l'Intelligence Artificielle et du Digital (ENIAD)",
        image: "eniad.jpeg",
        description: "L'ENIAD est une école publique spécialisée dans les technologies numériques et l'intelligence artificielle. Elle vise à former des étudiants capables de comprendre, développer et appliquer des solutions informatiques dans différents secteurs. La formation associe les mathématiques, l'informatique, la programmation, les données et les technologies émergentes.",
        formations: "Le parcours est orienté vers les sciences du numérique et peut couvrir la programmation, les algorithmes, les bases de données, les réseaux, l'intelligence artificielle, la science des données, le développement logiciel et les systèmes informatiques. Les options et spécialisations dépendent de l'organisation pédagogique de l'école.",
        conditions: "L'accès en première année est destiné aux bacheliers des séries scientifiques et techniques admises par l'avis officiel de recrutement. La sélection se fait selon les conditions fixées pour la campagne d'admission, notamment les critères scolaires et le classement des candidats. Il faut consulter l'avis officiel pour confirmer les séries acceptées et les modalités de sélection.",
        duree: "Le parcours d'ingénieur est organisé sur 5 années dans le modèle intégré : 2 années de préparation scientifique et 3 années de cycle ingénieur, selon le programme de l'établissement.",
        diplomes: "Diplôme d'Ingénieur d'État dans le domaine du numérique ou de l'intelligence artificielle, après validation du cycle complet.",
        debouches: "Les diplômés peuvent viser les métiers du développement logiciel, de l'intelligence artificielle, de la science des données, des systèmes informatiques, des réseaux, de l'analyse de données et de la conception de solutions numériques. Les postes accessibles dépendent de la spécialisation et de l'expérience acquise.",
        villes: "L'ENIAD est située à Berkane. Il faut consulter le site de l'établissement pour les informations concernant les formations, les admissions et les contacts.",
        site: "https://www.ump.ma/"
    },
    
{
    id: "ispits",
    nom: "Instituts Supérieurs des Professions Infirmières et Techniques de Santé (ISPITS)",
    image: "ispits.jpeg",

    description: "Les ISPITS sont des établissements publics d'enseignement supérieur placés sous la tutelle du ministère de la Santé et de la Protection Sociale. Ils ont pour mission de former des professionnels qualifiés dans les domaines des soins infirmiers, des techniques de santé, de la rééducation et de la réhabilitation.",

    formations: "Le parcours est orienté vers les métiers de la santé et comprend plusieurs filières : Soins infirmiers (infirmier polyvalent, anesthésie et réanimation, bloc opératoire, santé mentale, urgences et soins intensifs, pédiatrie et gériatrie) ; Techniques de santé (laboratoire, radiologie, maintenance biomédicale, préparateur en pharmacie, diététique et nutrition, santé et environnement) ; Rééducation et réhabilitation (kinésithérapie, orthophonie, orthoptie, ergothérapie et psychomotricité) ; Sage-femme ; Assistance sociale. Les spécialités disponibles varient selon les instituts.",

    conditions: "L'accès en première année est ouvert aux titulaires du baccalauréat ou d'un diplôme équivalent, selon les séries admises pour chaque filière. La sélection s'effectue par concours selon les modalités fixées par le ministère de la Santé. Les séries du baccalauréat acceptées et les conditions de sélection dépendent de la filière et de l'avis officiel de chaque année.",

    duree: "La formation du cycle Licence dure généralement 3 années, organisées en 6 semestres, avec des enseignements théoriques, des travaux pratiques et des stages dans les structures de santé.",

    diplomes: "Licence professionnelle dans le domaine des professions infirmières et des techniques de santé. Les ISPITS proposent également des cycles de Master et de Doctorat selon les formations ouvertes.",

    debouches: "Les diplômés peuvent exercer dans les hôpitaux publics, les cliniques privées, les centres de santé, les laboratoires d'analyses médicales et les centres de rééducation. Les métiers accessibles comprennent infirmier, sage-femme, technicien de santé, kinésithérapeute et assistant social, selon la spécialité suivie.",

    villes: "Les ISPITS sont présents dans plusieurs villes du Maroc, notamment Rabat, Casablanca, Marrakech, Fès, Agadir, Tanger, Oujda, Tétouan, Meknès, Béni Mellal, Safi, Essaouira, Errachidia et Laâyoune, avec plusieurs annexes régionales.",

    site: "https://www.sante.gov.ma/Pages/Org%20sous-tutelle/ISPITS.aspx"
},
{
    id: "era",
    nom: "École Royale de l'Air (ERA)",
    image: "era.jpeg",

    description: "L'École Royale de l'Air est un établissement militaire public relevant des Forces Armées Royales. Située à Marrakech, elle assure la formation des futurs officiers des Forces Royales Air dans les domaines de l'aéronautique, du pilotage et de l'ingénierie. La formation associe les enseignements scientifiques et techniques à une formation militaire.",

    formations: "Le parcours est orienté vers les métiers de l'aéronautique militaire et comprend principalement deux cycles : Cycle Ingénieur : formation en ingénierie aéronautique destinée à préparer des officiers ingénieurs ; Cycle Licence, option Pilotage : formation destinée aux futurs officiers pilotes. Les enseignements portent notamment sur les sciences de l'ingénieur, les technologies aéronautiques, les connaissances techniques et la formation militaire.",

    conditions: "L'accès se fait par concours organisé par les Forces Armées Royales. Selon l'avis de concours 2026, les candidats doivent être de nationalité marocaine, célibataires, âgés de 18 à 20 ans au 31 décembre 2026, aptes physiquement et médicalement et satisfaire aux autres conditions de recrutement. Pour le Cycle Ingénieur, le concours 2026 était destiné aux bacheliers en Sciences Mathématiques orientés vers les classes préparatoires (Mathématiques et Physique). Pour le Cycle Licence, option Pilotage, il était ouvert aux bacheliers 2025 ou 2026 en Sciences Mathématiques ou Sciences Physiques. Les conditions peuvent changer selon l'année du concours.",

    duree: "Le Cycle Ingénieur dure 5 années : 2 années de classes préparatoires scientifiques (MPSI/MP), suivies de 3 années de formation en cycle ingénieur. La durée du Cycle Licence, option Pilotage, doit être vérifiée dans l'avis officiel de la promotion concernée.",

    diplomes: "Le Cycle Ingénieur conduit à un diplôme d'ingénieur d'État dans le domaine aéronautique. Le Cycle Licence, option Pilotage, conduit à une formation diplômante destinée aux officiers pilotes, selon les modalités du programme militaire.",

    debouches: "Les diplômés sont destinés à servir au sein des Forces Royales Air. Selon le cycle suivi, ils peuvent exercer des fonctions d'officier ingénieur dans le domaine aéronautique ou d'officier pilote. Les fonctions sont déterminées par la spécialisation et les besoins des Forces Armées Royales.",

    villes: "Marrakech.",

    site: "https://recrutement.far.ma/"
},
{
    id: "cmc",
    nom: "Cités des Métiers et des Compétences (CMC)",
    image: "cmc.jpeg",

    description: "Les Cités des Métiers et des Compétences sont des établissements de formation professionnelle nouvelle génération, créés par l'OFPPT au Maroc. Elles proposent des formations diversifiées adaptées aux besoins du marché du travail, avec des espaces pédagogiques modernes, des ateliers pratiques, des stages professionnels et un accompagnement des apprenants.",

    formations: "Le parcours est orienté vers plusieurs secteurs professionnels : Digital et Intelligence Artificielle ; Industrie ; Bâtiment et Travaux Publics (BTP) ; Santé ; Tourisme, Hôtellerie et Restauration ; Transport et Logistique ; Gestion et Commerce ; Agriculture et Agro-industrie ; Pêche ; Artisanat ; Arts et Industrie Graphique ; Services à la Personne. Les spécialités proposées varient selon la CMC et l'année de formation.",

    conditions: "L'accès dépend du niveau de formation choisi. Le niveau Technicien Spécialisé est généralement destiné aux titulaires du baccalauréat ; le niveau Technicien est accessible aux candidats ayant le niveau requis, notamment le niveau bac ; le niveau Qualification est accessible à partir du niveau scolaire requis, notamment la troisième année du collège. La sélection et les conditions précises dépendent de la filière et de l'avis d'admission de chaque année.",

    duree: "La durée dépend du niveau choisi : Technicien Spécialisé : 2 ans ; Technicien : 2 ans ; Qualification : 15 mois ; Spécialisation : 1 an. Les formations qualifiantes peuvent durer de 3 mois à un an. Des stages professionnels sont intégrés dans les parcours.",

    diplomes: "Diplôme de Technicien Spécialisé, Diplôme de Technicien, Diplôme de Qualification Professionnelle ou Diplôme de Spécialisation Professionnelle. Les formations qualifiantes sont sanctionnées par un certificat de formation.",

    debouches: "Les lauréats peuvent intégrer le marché du travail dans les secteurs de l'industrie, du numérique, de la santé, du commerce, de la gestion, du tourisme, de l'agriculture, du transport, du bâtiment et de l'artisanat. Ils peuvent également poursuivre leurs études grâce aux passerelles de formation, selon les conditions en vigueur.",

    villes: "Les CMC sont implantées dans plusieurs régions du Maroc, notamment Marrakech-Safi (Tamansourt), Casablanca-Settat, Rabat-Salé-Kénitra, Fès-Meknès, Tanger-Tétouan-Al Hoceïma, Souss-Massa, Béni Mellal-Khénifra, l'Oriental, Drâa-Tafilalet, Guelmim-Oued-Noun, Laâyoune-Sakia El Hamra et Dakhla-Oued Ed-Dahab.",

    site: "https://cmc.ac.ma/"
},
{
    id: "iav",
    nom: "Institut Agronomique et Vétérinaire Hassan II (IAV Hassan II)",
    image: "iav.jpeg",

    description: "L'Institut Agronomique et Vétérinaire Hassan II est un établissement public d'enseignement supérieur situé principalement à Rabat. Il est spécialisé dans la formation des ingénieurs, des vétérinaires et des cadres supérieurs dans les domaines de l'agriculture, de l'agroalimentaire, de l'environnement, des ressources naturelles et des sciences vétérinaires. Il dispose également d'un campus à Agadir.",

    formations: "Le parcours est orienté vers les sciences agronomiques, vétérinaires et les domaines liés au développement rural. Il comprend plusieurs formations : Agronomie (production végétale, production animale, ressources naturelles et développement économique et social) ; Médecine vétérinaire ; Industries agricoles et alimentaires ; Horticulture ; Génie rural (eau, environnement et infrastructures, énergie et agroéquipements) ; Sciences géomatiques et ingénierie topographique ; Ingénierie halieutique et aquaculture.",

    conditions: "L'accès après le baccalauréat se fait par le concours d'admission à l'Année Préparatoire aux Études Supérieures en Agriculture (APESA). Les candidats doivent satisfaire aux conditions de la campagne de recrutement, notamment concernant les séries du baccalauréat, les résultats scolaires et les épreuves de sélection. Les conditions peuvent changer selon l'année. Certaines admissions parallèles en cycle ingénieur sont également organisées pour les titulaires de diplômes universitaires ou techniques.",

    duree: "La formation en ingénierie dure 5 années après le baccalauréat : 2 années de cycle préparatoire intégré, puis 3 années de cycle ingénieur. La formation en médecine vétérinaire dure 6 années, organisées autour de l'APESA et des cycles préclinique et clinique.",

    diplomes: "Diplôme d'Ingénieur d'État dans les différentes spécialités agronomiques, agroalimentaires, topographiques et du génie rural. L'établissement délivre également le Doctorat en Médecine Vétérinaire. Des diplômes de Master et de Doctorat sont aussi proposés.",

    debouches: "Les diplômés peuvent travailler dans les secteurs de l'agriculture, de l'élevage, de la médecine vétérinaire, de l'industrie agroalimentaire, de l'environnement, de la gestion des ressources en eau, de l'aménagement rural, de la topographie et de l'aquaculture. Ils peuvent exercer dans les administrations publiques, les entreprises privées, les bureaux d'études, les laboratoires et les organismes de recherche.",

    villes: "Rabat et Agadir. Le campus principal se trouve à Madinat Al Irfane à Rabat. L'établissement dispose également d'un campus à Agadir.",

    site: "https://iav.ac.ma/"
},
{
    id: "ena",
    nom: "École Nationale d’Architecture (ENA)",
    image: "ena.jpeg",

    description: "L’École Nationale d’Architecture est un établissement public d’enseignement supérieur au Maroc. Elle forme des architectes capables de concevoir des bâtiments, d’aménager les villes et de participer au développement des espaces urbains et ruraux. Elle propose une formation axée sur la créativité, la conception architecturale, l’urbanisme et le développement durable.",

    formations: "La formation porte principalement sur l’architecture et comprend plusieurs domaines : conception architecturale, urbanisme et aménagement du territoire, histoire et théorie de l’architecture, dessin et expression graphique, construction et technologies du bâtiment, environnement et développement durable.",

    conditions: "L’accès se fait par concours après le baccalauréat. Les candidats doivent satisfaire aux conditions de la campagne de recrutement, notamment les séries de baccalauréat acceptées, les conditions d’âge et les notes demandées. La sélection comprend une présélection sur dossier, puis des épreuves écrites pouvant inclure un QCM et une épreuve de dessin et d’expression graphique. Les conditions exactes peuvent changer chaque année.",

    duree: "La formation dure 6 années, réparties en 12 semestres : 3 années de premier cycle, 2 années de deuxième cycle et 1 année consacrée à la préparation du diplôme d’architecte.",

    diplomes: "Diplôme National d’Architecte (DENA), après validation des cycles de formation et soutenance du Travail Personnel de Fin d’Études (TPFE).",

    debouches: "Les diplômés peuvent travailler comme architectes dans des agences d’architecture, des bureaux d’études, des entreprises de construction, des administrations publiques et des organismes d’urbanisme. Ils peuvent également participer à des projets d’aménagement urbain, de restauration du patrimoine et de développement territorial.",

    villes: "Rabat, Marrakech, Fès, Tétouan, Agadir et Oujda.",

    site: "https://www.concoursena.ma/"
},
{
    id: "cpge",
    nom: "Classes Préparatoires aux Grandes Écoles (CPGE)",
    image: "cpge.jpeg",

    description: "Les Classes Préparatoires aux Grandes Écoles (CPGE) sont des formations publiques sélectives qui préparent les étudiants aux concours d'entrée des grandes écoles d'ingénieurs et de commerce, au Maroc et à l'étranger. Elles permettent d'acquérir de solides connaissances scientifiques, technologiques, économiques et commerciales.",

    formations: "Les CPGE proposent deux grands domaines de formation : le pôle scientifique et technologique, avec les filières Mathématiques et Physique (MP), Physique et Sciences de l'Ingénieur (PSI) et Technologie et Sciences Industrielles (TSI) ; et le pôle économique et commercial, avec les filières Économique et Commerciale (ECS) et Économique et Commerciale, option Technologique (ECT).",

    conditions: "L'accès aux CPGE publiques est soumis à une sélection sur dossier. Pour les titulaires d'un baccalauréat marocain, les conditions générales comprennent notamment un âge de 21 ans au plus au 31 décembre de l'année de candidature et l'obtention du baccalauréat de l'année en cours avec la mention assez bien au minimum. Les bacheliers en Sciences Mathématiques et dans les séries techniques industrielles bénéficient d'une exception concernant la mention. Les conditions et les modalités exactes sont fixées chaque année par le Ministère.",

    duree: "La formation dure 2 années scolaires : une première année de préparation, suivie d'une deuxième année de spécialisation et de préparation intensive aux concours.",

    diplomes: "Les CPGE ne délivrent pas directement un diplôme d'ingénieur ou de commerce. Elles préparent principalement aux concours d'accès aux grandes écoles. Après réussite aux concours, les étudiants poursuivent leur formation dans les établissements concernés.",

    debouches: "Les étudiants peuvent intégrer des grandes écoles d'ingénieurs, des écoles de commerce et de gestion, ainsi que certains établissements supérieurs au Maroc ou à l'étranger. Les débouchés dépendent de la filière suivie et des résultats obtenus aux concours.",

    villes: "Agadir, Béni Mellal, Casablanca, Dakhla, Fès, Guelmim, Kénitra, Khouribga, Laâyoune, Marrakech, Meknès, Mohammedia, Ouarzazate, Oujda, Rabat, Safi, Salé, Settat, Tanger, Taza et Tétouan, entre autres.",

    site: "https://www.cpge.ac.ma/"
},
{
        id: "flsh",
        nom: "Faculté des Lettres et des Sciences Humaines (FLSH)",
        image: "flsh.jpeg",
        description: "Établissement d'enseignement supérieur universitaire offrant des formations dans les domaines des langues, de la littérature, des sciences humaines et sociales, de la communication et de l'histoire.",
        formations: "Départements variés : Études Arabes, Études Françaises, Études Anglaises, Histoire et Civilisation, Géographie, Sociologie, Philosophie, Psychologie, Éducation et Communication.",
        conditions: "Accès ouvert ou régulé selon la filière, destiné aux titulaires d'un baccalauréat (Lettres, Sciences Humaines, Scientifique ou Économique selon le département).",
        duree: "Organisé selon le système LMD : 3 ans (Licence), 2 ans supplémentaires (Master) et 3 ans (Doctorat).",
        diplomes: "Licence Fondamentale ou Professionnelle, Master, Master Spécialisé, Doctorat.",
        debouches: "Enseignement et éducation, traduction, journalisme, communication, gestion de patrimoine culturel, ressources humaines, médiation sociale, recherche scientifique.",
        villes: "Rabat, Casablanca, Fès, Marrakech, Agadir, Oujda, Tétouan, El Jadida, Mohammedia, Meknès, Kenitra.",
        site: "https://www.flshr.ac.ma/"
    },
    {
        id: "iscae",
        nom: "Institut Supérieur de Commerce et d'Administration des Entreprises (ISCAE)",
        image: "iscae.jpeg",
        description: "L'ISCAE est la première grande école de commerce publique au Maroc. Elle forme des managers et exécutifs de haut niveau dans les métiers de la gestion, de la finance, du marketing et du conseil.",
        formations: "Grande École : Finance, Comptabilité et Audit, Marketing, Management international, Supply Chain, Contrôle de gestion et Ressources Humaines.",
        conditions: "Accès en 1ère année de la Grande École sur concours très sélectif (épreuves écrites et orales) pour les étudiants sortants des Classes Préparatoires (CPGE Économiques ou Scientifiques) ou titulaires d'un Bac+2/Bac+3 universitaire (Licence/DUT).",
        duree: "3 ans après un Bac+2 (Classes Préparatoires ou Licence 2). Cursus complet post-bac réorganisé selon les programmes de l'Institut.",
        diplomes: "Diplôme de la Grande École de l'ISCAE (Grade Master en Management).",
        debouches: "Auditeur financier, consultant en stratégie, directeur financier (CFO), chef de produit, manager marketing, banquier d'affaires, analyste financier, entrepreneur.",
        villes: "Casablanca, Rabat.",
        site: "https://www.groupeiscae.ma/"
    },
    {
        id: "fmp",
        nom: "Faculté de Médecine et de Pharmacie (FMP)",
        image: "medcin.jpeg",
        description: "Les Facultés de Médecine et de Pharmacie sont des établissements publics d'enseignement supérieur chargés de la formation des médecins généralistes, des pharmaciens et des spécialistes de santé publique au Maroc.",
        formations: "Cursus scientifique et clinique rigoureux comprenant les sciences fondamentales (anatomie, physiologie, pharmacologie), la médecine clinique, les stages hospitaliers, la pathologie et la pratique médicale ou pharmaceutique.",
        conditions: "Accès sur concours national (Concours Commun des Facultés de Médecine, de Pharmacie et de Médecine Dentaire - CNEM) réservé aux bacheliers des séries scientifiques (Sciences Maths, Sciences Expérimentales).",
        duree: "6 ans pour le diplôme de Docteur en Médecine ou Docteur en Pharmacie (extensible en cas de spécialisation via l'internat/résidanat).",
        diplomes: "Diplôme de Docteur en Médecine / Diplôme de Docteur en Pharmacie.",
        debouches: "Médecin généraliste ou spécialiste (après résidanat), pharmacien d'officine, pharmacien industriel, chercheur, praticien en CHU, hôpitaux publics ou cliniques privées.",
        villes: "Rabat, Casablanca, Fès, Marrakech, Oujda, Agadir, Tanger, Laâyoune.",
        site: "https://www.enssup.gov.ma/"
    },
    {
        id: "fmd",
        nom: "Faculté de Médecine Dentaire (FMD)",
        image: "medcine dent.jpeg",
        description: "Établissement universitaire public spécialisé dans la formation des chirurgiens-dentistes. La formation combine théorie scientifique, travaux pratiques sur mannequins et stages cliniques auprès des patients.",
        formations: "Sujets étudiés : odontologie, chirurgie buccale, orthodontie, prothèse dentaire, parodontologie, anatomie cranio-faciale, pharmacologie et prévention bucco-dentaire.",
        conditions: "Admission sur concours commun national réservé aux titulaires d'un baccalauréat scientifique (Sciences Mathématiques ou Sciences Expérimentales) avec une sélection basée sur les notes obtenues au Bac.",
        duree: "6 années d'études théoriques, pratiques et cliniques après le baccalauréat.",
        diplomes: "Diplôme de Docteur en Médecine Dentaire.",
        debouches: "Chirurgien-dentiste en cabinet privé, praticien hospitalier en CHU ou centres de santé publics, enseignant-chercheur, spécialiste en orthodontie ou chirurgie buccale.",
        villes: "Rabat, Casablanca.",
        site: "http://fmd.um5.ac.ma/"
    },
    {
        id: "ena_iavdh",
        nom: "Écoles d'Agriculture (ENA Meknès / IAV Hassan II)",
        image: "agriculture.jpeg",
        description: "Grandes écoles d'ingénieurs spécialisées dans les sciences agronomes, l'agroalimentaire, l'environnement, l'élevage et le développement rural. Elles forment les cadres majeurs du secteur agricole.",
        formations: "Agronomie générale, production végétale, ingénierie agroalimentaire, génie rural, protection des plantes, économie agricole, sciences du sol et des ressources en eau.",
        conditions: "Accès sur concours national réservé aux bacheliers scientifiques (Sciences Maths, Sciences SVT, Sciences Physiques, Agronomie) pour l'Année Préparatoire (APESA à l'IAV ou Année Préparatoire à l'ENA Meknès).",
        duree: "5 ans (1 an d'année préparatoire + 4 ans de cycle d'ingénieur agronome).",
        diplomes: "Diplôme d'Ingénieur d'État en Agronomie / Génie Rural / Agroalimentaire.",
        debouches: "Ingénieur agronome, responsable d'exploitation agricole, expert en environnement, chef de projet agroalimentaire, cadre dans les ministères et organismes de développement rural, conseil agricole.",
        villes: "Rabat (IAV Hassan II), Meknès (ENA Meknès).",
        site: "https://www.iav.ac.ma/"
    },
    {
   
   

    
    id: "ista",
    nom: "Institut Spécialisé de Formation Professionnelle",
    image: "institut spécialisé.jpeg",
    description: "L'Institut Spécialisé est un établissement de formation professionnelle qui permet aux étudiants d'acquérir des compétences pratiques et théoriques dans différents domaines afin de faciliter leur insertion dans le monde du travail.",
    formations: "Développement Digital, Gestion des Entreprises, Commerce, Comptabilité, Réseaux Informatiques, Électromécanique, Génie Électrique, Maintenance et Logistique.",
    conditions: "Les conditions d'admission dépendent du niveau de formation choisi. Elles peuvent inclure un niveau scolaire minimum, un diplôme ou une sélection sur dossier et/ou test d'admission.",
    duree: "La durée de formation varie généralement entre 1 et 2 années selon la spécialité et le niveau de formation.",
    diplomes: "Diplôme de Technicien Spécialisé, Diplôme de Technicien ou Diplôme de Qualification, selon la filière choisie.",
    debouches: "Technicien spécialisé, développeur informatique, assistant de gestion, comptable, technicien en maintenance, commercial, gestionnaire et technicien en réseaux informatiques.",
    villes: "Selon l'établissement.",
    site: "https://www.ofppt.ma/"
},

   



];
// 3. Filières acceptées par établissement

  
const filieresParEtablissement = {
    encg: [
        "Sciences Mathématiques A",
        "Sciences Mathématiques B",
        "Sciences Physiques (PC)",
        "Sciences de la Vie et de la Terre (SVT)",
        "Économie et Comptabilité"
    ],

    fs: [
        "Sciences Mathématiques A",
        "Sciences Mathématiques B",
        "Sciences Physiques (PC)",
        "Sciences de la Vie et de la Terre (SVT)",
        "Sciences et Technologies"
    ],

    fst: [
        "Sciences Mathématiques A",
        "Sciences Mathématiques B",
        "Sciences Physiques (PC)",
        "Sciences de la Vie et de la Terre (SVT)",
        "Sciences et Technologies"
    ],

    est: [
        "Sciences Mathématiques A",
        "Sciences Mathématiques B",
        "Sciences Physiques (PC)",
        "Sciences de la Vie et de la Terre (SVT)",
        "Économie et Comptabilité",
        "Sciences et Technologies"
    ],

    bts: [
        "Sciences Mathématiques A",
        "Sciences Mathématiques B",
        "Sciences Physiques (PC)",
        "Sciences de la Vie et de la Terre (SVT)",
        "Économie et Comptabilité",
        "Sciences et Technologies",
        "Baccalauréat professionnel"
    ],

    ens: [
        "Sciences Mathématiques A",
        "Sciences Mathématiques B",
        "Sciences Physiques (PC)",
        "Sciences de la Vie et de la Terre (SVT)",
        "lettres",
        "Sciences Humaines"
    ],

    esef: [
        "Sciences Mathématiques A",
        "Sciences Mathématiques B",
        "Sciences Physiques (PC)",
        "Sciences de la Vie et de la Terre (SVT)",
        "lettres",
        "Sciences Humaines"
    ],

    ofppt: [
        "Sciences Mathématiques A",
        "Sciences Mathématiques B",
        "Sciences Physiques (PC)",
        "Sciences de la Vie et de la Terre (SVT)",
        "lettres",
        "Sciences Humaines",
        "Économie et Comptabilité",
        "Sciences et Technologies",
        "Enseignement originel",
        "Baccalauréat professionnel"
    ],

    ensa: [
        "Sciences Mathématiques A",
        "Sciences Mathématiques B",
        "Sciences Physiques (PC)",
        "Sciences de la Vie et de la Terre (SVT)",
        "Sciences et Technologies"
    ],

    eniad: [
        "Sciences Mathématiques A",
        "Sciences Mathématiques B",
        "Sciences Physiques (PC)",
        "Sciences de la Vie et de la Terre (SVT)",
        "Sciences et Technologies"
    ],

    ispits: [
        "Sciences Mathématiques A",
        "Sciences Physiques (PC)",
        "Sciences de la Vie et de la Terre (SVT)"
    ],

    era: [
        "Sciences Mathématiques A",
        "Sciences Mathématiques B",
        "Sciences Physiques (PC)"
    ],

    cmc: [
        "Sciences Mathématiques A",
        "Sciences Mathématiques B",
        "Sciences Physiques (PC)",
        "Sciences de la Vie et de la Terre (SVT)",
        "lettres",
        "Sciences Humaines",
        "Économie et Comptabilité",
        "Sciences et Technologies",
        "Enseignement originel",
        "Baccalauréat professionnel"
    ],

    iav: [
        "Sciences Mathématiques A",
        "Sciences Mathématiques B",
        "Sciences Physiques (PC)",
        "Sciences de la Vie et de la Terre (SVT)"
    ],

    ena: [
        "Sciences Mathématiques A",
        "Sciences Mathématiques B",
        "Sciences Physiques (PC)",
        "Sciences de la Vie et de la Terre (SVT)"
    ],

    ena_iavdh: [
        "Sciences Mathématiques A",
        "Sciences Mathématiques B",
        "Sciences Physiques (PC)",
        "Sciences de la Vie et de la Terre (SVT)"
    ],

    cpge: [
        "Sciences Mathématiques A",
        "Sciences Mathématiques B",
        "Sciences Physiques (PC)",
        "Sciences de la Vie et de la Terre (SVT)",
        "Économie et Comptabilité",
        "Sciences et Technologies"
    ],

    flsh: [
        "Sciences Mathématiques A",
        "Sciences Mathématiques B",
        "Sciences Physiques (PC)",
        "Sciences de la Vie et de la Terre (SVT)",
        "Économie et Comptabilité",
        "lettres",
        "Sciences Humaines"
    ],


    fmp: [
        "Sciences Mathématiques A",
        "Sciences Mathématiques B",
        "Sciences Physiques (PC)",
        "Sciences de la Vie et de la Terre (SVT)"
    ],

    fmd: [
        "Sciences Mathématiques A",
        "Sciences Mathématiques B",
        "Sciences Physiques (PC)",
        "Sciences de la Vie et de la Terre (SVT)"
    ],

  

    ista: [
        "Sciences Mathématiques A",
        "Sciences Mathématiques B",
        "Sciences Physiques (PC)",
        "Sciences de la Vie et de la Terre (SVT)",
        "Économie et Comptabilité",
        "lettres",
        "Sciences Humaines",
        "Baccalauréat professionnel"
    ]
};




// 4. Navigation depuis la page des filières

const boutons = document.querySelectorAll(".choisir-btn");

boutons.forEach(function(bouton) {
    bouton.addEventListener("click", function() {

        const filiereChoisie = bouton.dataset.filiere.trim();

        window.location.href =
            "etablissements.html?filiere=" +
            encodeURIComponent(filiereChoisie);

    });
});


// 5. Affichage des établissements selon la filière choisie

const titreFiliere = document.getElementById("filiere-selectionnee");
const listeEtablissements = document.getElementById("liste-etablissements");

if (listeEtablissements) {

    const params = new URLSearchParams(window.location.search);
    const filiere = (params.get("filiere") || "").trim();

    if (titreFiliere) {
        titreFiliere.textContent =
            "Votre filière : " + (filiere || "Non précisée");
    }

    listeEtablissements.innerHTML = "";

    // Filtrer les établissements
    const etablissementsFiltres = baseEtablissements.filter(function(etablissement) {

        const filieresAcceptees =
            filieresParEtablissement[etablissement.id] || [];

        return filieresAcceptees.some(function(filiereAcceptee) {
            return normaliser(filiereAcceptee) === normaliser(filiere);
        });

    });

    
// Afficher les établissements correspondants
etablissementsFiltres.forEach(function(etablissement) {

    const carte = document.createElement("div");
    carte.className = "etablissement-card";

    // Ajouter l'image comme arrière-plan
    carte.style.backgroundImage =
        `linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.05)),
         url("${etablissement.image}")`;

    const titre = document.createElement("h2");
    titre.textContent = etablissement.nom;

    const boutonDetails = document.createElement("button");
    boutonDetails.className = "btn-details";
    boutonDetails.textContent = "Découvrir";

    boutonDetails.addEventListener("click", function() {

        window.location.href =
            "details.html?id=" +
            encodeURIComponent(etablissement.id) +
            "&filiere=" +
            encodeURIComponent(filiere);

    });

    carte.appendChild(titre);
    carte.appendChild(boutonDetails);

    listeEtablissements.appendChild(carte);

});

    // Message si aucun établissement ne correspond
    if (etablissementsFiltres.length === 0) {

        listeEtablissements.textContent =
            "Aucun établissement trouvé pour cette filière.";

    }

}


// 6. Affichage de la page détails

const nomEtablissement = document.getElementById("nom-etablissement");

if (nomEtablissement) {

    const params = new URLSearchParams(window.location.search);

    const id = params.get("id");
    const filiere = params.get("filiere") || "";

    const etablissement = baseEtablissements.find(function(item) {
        return item.id === id;
    });

    if (etablissement) {

        nomEtablissement.textContent = etablissement.nom;

        // Afficher l'image
        const image = document.getElementById("image-etablissement");

        if (image) {
            image.src = etablissement.image;
            image.alt = etablissement.nom;
        }

        // Afficher la filière choisie
        const filiereDetails = document.getElementById("filiere-details");

        if (filiereDetails) {
            filiereDetails.textContent =
                "Filière choisie : " + (filiere || "Non précisée");
        }

        // Afficher les informations de l'établissement
        const champs = {
            "description-etablissement": etablissement.description,
            "formations": etablissement.formations,
            "conditions": etablissement.conditions,
            "duree": etablissement.duree,
            "diplomes": etablissement.diplomes,
            "debouches": etablissement.debouches,
            "ville": etablissement.villes
        };

        Object.keys(champs).forEach(function(idChamp) {

            const element = document.getElementById(idChamp);

            if (element) {
                element.textContent = champs[idChamp] || "Information non disponible.";
            }

        });

        // Afficher le lien officiel
        const lien = document.getElementById("lien-officiel");

        if (lien) {

            if (etablissement.site) {
                lien.href = etablissement.site;
                lien.target = "_blank";
                lien.rel = "noopener noreferrer";
                lien.textContent = "Visiter le site officiel";
                lien.style.display = "inline";
            } else {
                lien.style.display = "none";
            }

        }

    } else {

        nomEtablissement.textContent = "Établissement non trouvé";

    }

}


/* =====================================
   MENU MOBILE - MON PARCOURS
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks && !menuToggle.dataset.menuInit) {

        menuToggle.dataset.menuInit = "true";

        menuToggle.addEventListener("click", function () {

            const ouvert = navLinks.classList.toggle("ouvert");

            menuToggle.setAttribute(
                "aria-expanded",
                ouvert ? "true" : "false"
            );

            menuToggle.setAttribute(
                "aria-label",
                ouvert ? "Fermer le menu" : "Ouvrir le menu"
            );

            menuToggle.innerHTML = ouvert
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';

        });

        navLinks.querySelectorAll("a").forEach(function (lien) {

            lien.addEventListener("click", function () {

                navLinks.classList.remove("ouvert");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Ouvrir le menu");

                menuToggle.innerHTML =
                    '<i class="fa-solid fa-bars"></i>';

            });

        });

    }

});
