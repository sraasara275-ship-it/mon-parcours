
/* =====================================
   1. RÉCUPÉRER LES RÉSULTATS
===================================== */

const donnees = localStorage.getItem("resultatOrientation");

const graphique = document.getElementById("graphiqueCamembert");
const legende = document.getElementById("legendeDomaines");
const profilElement = document.getElementById("profil");
const domaineElement = document.getElementById("domaine");
const formationsElement = document.getElementById("formations");

if (!donnees) {

    profilElement.textContent = "Aucun résultat disponible.";
    domaineElement.textContent = "Veuillez passer le test d'orientation.";
    formationsElement.textContent = "";

    graphique.style.background = "#e5e7eb";
    legende.textContent = "";

} else {

    const resultat = JSON.parse(donnees);

    /* =====================================
       2. LES DOMAINES ET LEURS COULEURS
    ===================================== */

    const domaines = {

        sciences: {
            nom: "Sciences",
            couleur: "#27834B",
            profil: "Vous aimez comprendre les phénomènes, analyser et découvrir le monde scientifique.",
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
            profil: "Vous avez un intérêt pour la technologie, la logique et la création de solutions numériques.",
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
            profil: "Vous êtes attiré par le domaine médical, le bien-être et l'aide aux autres.",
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
            profil: "Vous aimez communiquer, négocier, organiser et découvrir le monde des affaires.",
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
            profil: "Vous appréciez les langues, la lecture, l'écriture et l'expression des idées.",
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
            profil: "Vous aimez comprendre les comportements humains, la société et les relations entre les personnes.",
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
            profil: "Vous aimez transmettre vos connaissances, accompagner les autres et participer à leur apprentissage.",
            formations: [
                "Sciences de l'éducation",
                "Enseignement",
                "Pédagogie",
                "Formation et accompagnement"
            ]
        }

    };

    /* =====================================
       3. CALCULER LES POURCENTAGES
    ===================================== */

    const pourcentages = resultat.pourcentages || {};

    const total = Object.keys(domaines).reduce(function (somme, cle) {
        return somme + (Number(pourcentages[cle]) || 0);
    }, 0);

    const couleurs = [];
    let debut = 0;

    Object.keys(domaines).forEach(function (cle) {

        const pourcentage = Number(pourcentages[cle]) || 0;

        if (pourcentage > 0) {

            const fin = debut + pourcentage;

            couleurs.push(
                `${domaines[cle].couleur} ${debut}% ${fin}%`
            );

            debut = fin;
        }

    });

    /* =====================================
       4. CRÉER LE DIAGRAMME CIRCULAIRE
    ===================================== */

    if (total > 0) {

        graphique.style.background =
            `conic-gradient(${couleurs.join(", ")})`;

    } else {

        graphique.style.background = "#e5e7eb";

    }

    /* =====================================
       5. AFFICHER LA LÉGENDE
    ===================================== */

    legende.innerHTML = "";

    Object.keys(domaines).forEach(function (cle) {

        const domaine = domaines[cle];
        const pourcentage = Number(pourcentages[cle]) || 0;

        const ligne = document.createElement("div");
        ligne.className = "legende-item";

        const nom = document.createElement("div");
        nom.className = "legende-nom";

        const couleur = document.createElement("span");
        couleur.className = "legende-couleur";
        couleur.style.backgroundColor = domaine.couleur;

        const texte = document.createElement("span");
        texte.textContent = domaine.nom;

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
       6. TROUVER LE DOMAINE RECOMMANDÉ
    ===================================== */

    const domainesDominants = resultat.domainesDominants || [];

    if (domainesDominants.length > 0) {

        const premierDomaine = domainesDominants[0];
        const information = domaines[premierDomaine];

        if (information) {

            domaineElement.textContent = information.nom;

            profilElement.textContent = information.profil;

            /* =====================================
               7. AFFICHER LES FORMATIONS
            ===================================== */

            formationsElement.innerHTML = "";

            information.formations.forEach(function (formation) {

                const element = document.createElement("p");

                element.textContent = "✓ " + formation;

                formationsElement.appendChild(element);

            });

        }

    } else {

        profilElement.textContent = "Vos résultats ne permettent pas encore de déterminer un profil.";

        domaineElement.textContent = "Aucun domaine dominant.";

        formationsElement.textContent = "Veuillez refaire le test.";

    }

}
