/* =====================================
   1. MENU MOBILE
===================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const menuOuvert = navLinks.classList.toggle("is-open");

        menuToggle.setAttribute("aria-expanded", menuOuvert);

        menuToggle.setAttribute(
            "aria-label",
            menuOuvert ? "Fermer le menu" : "Ouvrir le menu"
        );

        menuToggle.innerHTML = menuOuvert
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

    });

}


/* =====================================
   2. RÉCUPÉRER LES ÉLÉMENTS HTML
===================================== */

const donnees = localStorage.getItem("resultatOrientation");

const graphique = document.getElementById("graphiqueCamembert");
const legende = document.getElementById("legendeDomaines");

const profilElement = document.getElementById("profil");
const domaineElement = document.getElementById("domaine");
const formationsElement = document.getElementById("formations");

const contenuResultats = document.getElementById("contenuResultats");
const messageVide = document.getElementById("messageVide");


/* =====================================
   3. INFORMATIONS DES DOMAINES
===================================== */

const domaines = {

    sciences: {
        nom: "Sciences",
        couleur: "#27834B",

        profil:
            "Vous aimez comprendre les phénomènes, analyser et découvrir le monde scientifique. Votre curiosité et votre esprit d'analyse peuvent vous aider à réussir dans les domaines scientifiques.",

        formations: [
            "Sciences physiques",
            "Sciences de la vie et de la terre",
            "Mathématiques",
            "Chimie"
        ]
    },


    informatique: {
        nom: "Informatique",
        couleur: "#438BC4",

        profil:
            "Vous avez un intérêt pour la technologie, la logique et la création de solutions numériques. Vous aimez probablement résoudre des problèmes et découvrir les nouvelles technologies.",

        formations: [
            "Développement informatique",
            "Réseaux informatiques",
            "Cybersécurité",
            "Intelligence artificielle"
        ]
    },


    sante: {
        nom: "Santé",
        couleur: "#E56B75",

        profil:
            "Vous êtes attiré par le domaine médical, le bien-être et l'aide aux autres. Vous semblez apprécier les métiers qui demandent de l'attention, de la responsabilité et un sens humain.",

        formations: [
            "Médecine",
            "Soins infirmiers",
            "Pharmacie",
            "Techniques de santé"
        ]
    },


    commerce: {
        nom: "Commerce",
        couleur: "#D9A441",

        profil:
            "Vous aimez communiquer, négocier, organiser et découvrir le monde des affaires. Vous pourriez apprécier les activités liées à la gestion, au marketing et à l'entrepreneuriat.",

        formations: [
            "Gestion des entreprises",
            "Commerce et marketing",
            "Comptabilité",
            "Management"
        ]
    },


    lettres: {
        nom: "Lettres",
        couleur: "#9673C6",

        profil:
            "Vous appréciez les langues, la lecture, l'écriture et l'expression des idées. Votre intérêt pour la communication et la culture peut vous ouvrir plusieurs possibilités.",

        formations: [
            "Études françaises",
            "Littérature",
            "Langues étrangères",
            "Traduction"
        ]
    },


    sciences_humaines: {
        nom: "Sciences humaines",
        couleur: "#D88950",

        profil:
            "Vous aimez comprendre les comportements humains, la société et les relations entre les personnes. Vous êtes probablement intéressé par les questions sociales et culturelles.",

        formations: [
            "Sociologie",
            "Psychologie",
            "Histoire",
            "Géographie"
        ]
    },


    education: {
        nom: "Éducation",
        couleur: "#75AFA0",

        profil:
            "Vous aimez transmettre vos connaissances, accompagner les autres et participer à leur apprentissage. Vous pourriez apprécier les métiers de l'enseignement et de la formation.",

        formations: [
            "Sciences de l'éducation",
            "Enseignement",
            "Pédagogie",
            "Formation et accompagnement"
        ]
    }

};


/* =====================================
   4. AFFICHER UN MESSAGE SI AUCUN RÉSULTAT
===================================== */

function afficherMessageVide() {

    if (contenuResultats) {
        contenuResultats.hidden = true;
    }

    if (messageVide) {
        messageVide.hidden = false;
    }

}


/* =====================================
   5. VÉRIFIER LES DONNÉES
===================================== */

if (!donnees) {

    afficherMessageVide();

} else {

    try {

        const resultat = JSON.parse(donnees);

        if (
            !resultat ||
            !resultat.pourcentages ||
            typeof resultat.pourcentages !== "object"
        ) {
            throw new Error("Données de résultats invalides.");
        }


        /* =====================================
           6. CALCULER LES POURCENTAGES
        ===================================== */

        const pourcentages = resultat.pourcentages;

        const clesDomaines = Object.keys(domaines);

        const valeurs = {};

        let total = 0;

        clesDomaines.forEach(function (cle) {

            let valeur = Number(pourcentages[cle]);

            if (!Number.isFinite(valeur) || valeur < 0) {
                valeur = 0;
            }

            valeurs[cle] = valeur;

            total += valeur;

        });


        /* Aucun score valide */
        if (total <= 0) {

            afficherMessageVide();

        } else {

            if (contenuResultats) {
                contenuResultats.hidden = false;
            }

            if (messageVide) {
                messageVide.hidden = true;
            }


            /* =====================================
               7. CRÉER LE DIAGRAMME CIRCULAIRE
            ===================================== */

            const couleurs = [];

            let debut = 0;

            clesDomaines.forEach(function (cle) {

                const pourcentage = (valeurs[cle] / total) * 100;

                if (pourcentage > 0) {

                    const fin = debut + pourcentage;

                    couleurs.push(
                        `${domaines[cle].couleur} ${debut}% ${fin}%`
                    );

                    debut = fin;

                }

            });


            graphique.style.background =
                `conic-gradient(${couleurs.join(", ")})`;


            /* =====================================
               8. AFFICHER LA LÉGENDE
            ===================================== */

            legende.innerHTML = "";

            clesDomaines.forEach(function (cle) {

                const information = domaines[cle];

                const pourcentage = Math.round(
                    (valeurs[cle] / total) * 100
                );

                const ligne = document.createElement("div");
                ligne.className = "legende-item";


                const nom = document.createElement("div");
                nom.className = "legende-nom";


                const couleur = document.createElement("span");
                couleur.className = "legende-couleur";
                couleur.style.backgroundColor = information.couleur;


                const texte = document.createElement("span");
                texte.textContent = information.nom;


                const valeur = document.createElement("span");
                valeur.className = "legende-pourcentage";
                valeur.textContent = pourcentage + "%";


                nom.appendChild(couleur);
                nom.appendChild(texte);

                ligne.appendChild(nom);
                ligne.appendChild(valeur);

                legende.appendChild(ligne);

            });


            /* =====================================
               9. TROUVER LE DOMAINE RECOMMANDÉ
            ===================================== */

            let domainesDominants = resultat.domainesDominants;

            if (
                !Array.isArray(domainesDominants) ||
                domainesDominants.length === 0
            ) {

                const scoreMaximum = Math.max(
                    ...Object.values(valeurs)
                );

                domainesDominants = clesDomaines.filter(function (cle) {
                    return valeurs[cle] === scoreMaximum;
                });

            }


            const premierDomaine = domainesDominants.find(function (cle) {
                return domaines[cle] !== undefined;
            });


            /* =====================================
               10. AFFICHER LE PROFIL ET LES FORMATIONS
            ===================================== */

            if (premierDomaine) {

                const information = domaines[premierDomaine];

                profilElement.textContent = information.profil;

                domaineElement.textContent = information.nom;


                /* Afficher les formations */

                formationsElement.innerHTML = "";

                information.formations.forEach(function (formation) {

                    const element = document.createElement("div");

                    element.className = "formation-item";

                    const icone = document.createElement("i");
                    icone.className = "fa-solid fa-circle-check";

                    const texte = document.createElement("span");
                    texte.textContent = formation;

                    element.appendChild(icone);
                    element.appendChild(texte);

                    formationsElement.appendChild(element);

                });

            } else {

                profilElement.textContent =
                    "Vos résultats ne permettent pas encore de déterminer un profil.";

                domaineElement.textContent =
                    "Aucun domaine dominant.";

                formationsElement.textContent =
                    "Veuillez refaire le test.";

            }

        }

    } catch (erreur) {

        console.error("Erreur lors de l'affichage des résultats :", erreur);

        afficherMessageVide();

    }

}