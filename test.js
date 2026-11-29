
/* =====================================
   1. MENU SUR TELEPHONE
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

    });

    navLinks.querySelectorAll("a").forEach(function (lien) {

        lien.addEventListener("click", function () {

            navLinks.classList.remove("is-open");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Ouvrir le menu");

        });

    });

}


/* =====================================
   2. CALCUL DES RESULTATS
===================================== */

const formulaire = document.getElementById("testForm");

if (formulaire) {

    formulaire.addEventListener("submit", function (event) {

        event.preventDefault();

        // Les domaines d'orientation
        const scoresDomaines = {
            sciences: 0,
            informatique: 0,
            sante: 0,
            commerce: 0,
            lettres: 0,
            sciences_humaines: 0,
            education: 0
        };

        // Récupérer les 15 réponses
        const questions = document.querySelectorAll(".reponse");
        const reponses = [];

        questions.forEach(function (question) {

            const domaine = question.value;

            if (Object.prototype.hasOwnProperty.call(scoresDomaines, domaine)) {
                scoresDomaines[domaine]++;
                reponses.push(domaine);
            }

        });

        // Vérifier les réponses
        if (questions.length !== 15 || reponses.length !== 15) {

            alert("Merci de répondre aux 15 questions avant de continuer.");

            return;

        }

        // Calculer le total
        const total = reponses.length;

        // Calculer les pourcentages
        const pourcentages = {};

        Object.keys(scoresDomaines).forEach(function (domaine) {

            pourcentages[domaine] =
                (scoresDomaines[domaine] / total) * 100;

        });

        // Arrondir les pourcentages pour obtenir 100 %
        const pourcentagesArrondis = {};
        const restes = [];

        Object.keys(pourcentages).forEach(function (domaine) {

            const valeur = pourcentages[domaine];

            pourcentagesArrondis[domaine] = Math.floor(valeur);

            restes.push({
                domaine: domaine,
                reste: valeur - Math.floor(valeur)
            });

        });

        let somme = Object.values(pourcentagesArrondis)
            .reduce(function (total, valeur) {
                return total + valeur;
            }, 0);

        restes.sort(function (a, b) {
            return b.reste - a.reste;
        });

        let index = 0;

        while (somme < 100) {

            const domaine = restes[index].domaine;

            pourcentagesArrondis[domaine]++;

            somme++;
            index++;

        }

        // Trouver le domaine dominant
        const maximum = Math.max(...Object.values(scoresDomaines));

        const domainesDominants = Object.keys(scoresDomaines)
            .filter(function (domaine) {
                return scoresDomaines[domaine] === maximum;
            });

        // Préparer les résultats
        const resultat = {

            domaines: scoresDomaines,
            pourcentages: pourcentagesArrondis,
            totalReponses: total,
            domainesDominants: domainesDominants,
            reponses: reponses

        };

        // Enregistrer les résultats
        localStorage.setItem(
            "resultatOrientation",
            JSON.stringify(resultat)
        );

        // Aller vers la page des résultats
        window.location.href = "resultat.html";

    });

}
