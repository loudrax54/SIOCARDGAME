

/* =====================================================================
   1. RÉGLAGES DU JEU
   ===================================================================== */
const ARGENT_DEPART   = 100000;   // argent du joueur au tout premier lancement
const PRIX_PACK       = 150;   // coût d'un pack
const CARTES_PAR_PACK = 6;     // nombre de cartes dans un pack

/* Les 4 raretés. L'ordre compte : la position dans la liste est le numéro
   de rareté (0 = commune, 1 = rare, 2 = épique, 3 = légendaire).
   - chance : probabilité de tirer cette rareté (le total doit faire 1)
   - valeur : [minimum, maximum] d'argent rapporté par une carte de cette rareté */
const RARETES = [
  { nom: "Commune",    chance: 0.62, valeur: [5, 5]    },
  { nom: "Rare",       chance: 0.263, valeur: [10, 20]   },
  { nom: "Épique",     chance: 0.1049, valeur: [30, 45]  },
  { nom: "Légendaire", chance: 0.03, valeur: [55, 80] },
  { nom: "Secret", chance: 0.001, valeur: [200, 500] }
];


/* =====================================================================
   2. LES CARTES

   COMMENT AJOUTER UNE CARTE
   -------------------------
   Ajoute un bloc { ... } dans la liste CARTES ci-dessous, sans oublier
   la virgule entre deux cartes. Les champs :

     id      : identifiant UNIQUE, sans espace ni accent (ex: "dragon-feu").
               Ne le change plus après, c'est lui qui sert à retenir
               quelles cartes le joueur possède.
     nom     : nom affiché sous la carte.
     rarete  : 0 = commune, 1 = rare, 2 = épique, 3 = légendaire.
     image   : chemin vers TON image (ex: "images/cartes/dragon-feu.png").
               Conseil : format portrait 3:4, par exemple 300 x 400 px.
     emoji   : (facultatif) affiché si tu n'as pas mis d'image.
     valeur  : (facultatif) [min, max] pour cette carte précise.
               Si tu l'omets, c'est la valeur de sa rareté qui est utilisée.

   EXEMPLE (carte légendaire avec ton propre dessin) :

     {
       id: "dragon-feu",
       nom: "Dragon de feu",
       rarete: 3,
       image: "images/cartes/dragon-feu.png",
       valeur: [800, 1200]
     },

   Range tes images dans un dossier "images/cartes/" à côté de index.html.
   ===================================================================== */
const CARTES = [
  // --- Communes ---
  { id: "Loukas",     nom: "Loukas",     rarete: 0, image: "images/cartes/loukas.jpg" },
  { id: "VirtualBox ",      nom: "Virtual Box ",      rarete: 0, image: "images/cartes/VirtualBox.png" },
  { id: "Simon", nom: "Simon", rarete: 0, image: "images/cartes/eleveG.png" },
  { id: "Eneko", nom: "Eneko", rarete: 0, image: "images/cartes/eleveG.png" },
  { id: "Lucas",     nom: "Lucas",     rarete: 0, image: "images/cartes/eleveG.png" },
  { id: "Mickaël",     nom: "Mickaël",     rarete: 0, image: "images/cartes/eleveG.png" },
  { id: "Chloé",    nom: "Chloé",    rarete: 0, image: "images/cartes/eleveF.png" },
  { id: "Charly", nom: "Charly", rarete: 0, image: "images/cartes/eleveG.png" },
  { id: "Gael",    nom: "Gael",    rarete: 0, image: "images/cartes/eleveG.png" },
  { id: "Shelly",    nom: "Shelly",    rarete: 0, image: "images/cartes/eleveF.png" },
  { id: "Nathan",    nom: "Nathan",    rarete: 0, image: "images/cartes/eleveG.png" },
  { id: "Morgann",    nom: "Morgann",    rarete: 0, image: "images/cartes/eleveG.png" },
  { id: "Ccrous",    nom: "Le cantine du Crous",    rarete: 0, image: "images/cartes/crous.png" },
  { id: "MariaDB",    nom: "Maria DB",    rarete: 0, image: "images/cartes/mariadb.png" },
  { id: "Amaury",    nom: "Amaury",    rarete: 0, image: "images/cartes/eleveG.png" },
  { id: "Mathis",    nom: "Mathis",    rarete: 0, image: "images/cartes/eleveG.png" },
  { id: "Esteban",    nom: "Esteban",    rarete: 0, image: "images/cartes/eleveG.png" },
  { id: "David",    nom: "David",    rarete: 0, image: "images/cartes/eleveG.png" },
  { id: "Blocus",    nom: "Blocus",    rarete: 0, image: "images/cartes/blocus.jpg" },
  { id: "bierre",    nom: "8.6",    rarete: 0, image: "images/cartes/8.6.png" },
  { id: "Petit",    nom: "Le petit",    rarete: 0, image: "images/cartes/petit.jpg" },
  { id: "William",    nom: "William",    rarete: 0, image: "images/cartes/eleveG.png" },
  { id: "Thomas",    nom: "Thomas",    rarete: 0, image: "images/cartes/eleveG.png" },
  { id: "PauseP",    nom: "Pause puff",    rarete: 0, image: "images/cartes/puff.jpg" },
  { id: "Éléa",    nom: "Éléa",    rarete: 0, image: "images/cartes/elea.png" },
  { id: "Yanis",    nom: "Yanis",    rarete: 0, image: "images/cartes/eleveG.png" },
  { id: "Casino",    nom: "Casino",    rarete: 0, image: "images/cartes/casino.jpg" },
  { id: "67",    nom: "67",    rarete: 0, image: "images/cartes/67.jpg" },
  { id: "allo",    nom: "Allo?",    rarete: 0, image: "images/cartes/allo.png" },
  { id: "gpt",    nom: "chatgpt",    rarete: 0, image: "images/cartes/gpt.png" },
  { id: "18",    nom: "j'ai eu 18 en physique",    rarete: 0, image: "images/cartes/18.jpg" },
  { id: "Kebabier",    nom: "Le Kebabier",    rarete: 0, image: "images/cartes/Kebabier.jpg" },
  
  

  // --- Rares ---
  { id: "LoukasD",     nom: "Loukas le faux délégué",     rarete: 1, image: "images/cartes/eleveG.png" },
  { id: "SimonK",       nom: "Simon la kippa",       rarete: 1, image: "images/cartes/eleveG.png" },
  { id: "LucasD",      nom: "Lucas le vrai délégué",      rarete: 1, image: "images/cartes/eleveG.png" },
  { id: "Pellicule",    nom: "Pellicule man",    rarete: 1, image: "images/cartes/pelicule.png" },
  { id: "Shrek",     nom: "Shrek",     rarete: 1, image: "images/cartes/shrek.jpg" },
  { id: "Manteau",     nom: "Manteau de Mickaël",     rarete: 1, image: "images/cartes/manteau.png" },
  { id: "Ekaitz",      nom: "Ekaitz, le seul alternant",      rarete: 1, image: "images/cartes/eleveG.png" },
  { id: "Gabriel",       nom: "Gabriel déchu du BUT",       rarete: 1, image: "images/cartes/BUT.png" },
  { id: "GaelA",       nom: "Gael sous audi",       rarete: 1, image: "images/cartes/eleveG.png" },
  { id: "NathanA",       nom: "Nathan All in",       rarete: 1, image: "images/cartes/eleveG.png" },
  { id: "Sac",    nom: "Le Sac de Thomas",    rarete: 1, image: "images/cartes/sac.png" },
  { id: "JambonB",       nom: "Jambon beurre",       rarete: 1, image: "images/cartes/jambonbeurre.jpg" },
  { id: "AmauryG",       nom: "Amaury, gendarme",       rarete: 1, image: "images/cartes/eleveG.png" },
  { id: "bierreP",       nom: "Pack de 8.6",       rarete: 1, image: "images/cartes/pack86.png" },
  { id: "ProB",       nom: "Pro de betclick",       rarete: 1, image: "images/cartes/betclic.jpg"},
  { id: "EcoD",       nom: "Eco-délégué",       rarete: 1, image: "images/cartes/absent.jpg" },
  { id: "CarreVIP",       nom: "Carré VIP",       rarete: 1, image: "images/cartes/VIP.jpg" },
  { id: "Fille",     nom: "La 3ième fille...",     rarete: 1, image: "images/cartes/secret.jpeg"},
  { id: "Espagne",     nom: "España",     rarete: 1, image: "images/cartes/Espagne.png"},
  { id: "Gemini",     nom: "Gemini",     rarete: 1, image: "images/cartes/gemini.jpg"},
  { id: "Mineur",     nom: "Mineur",     rarete: 1, image: "images/cartes/mineur.png"},
  
  // --- Épiques ---
  { id: "Alcoolique",       nom: "Alcoolique",       rarete: 2, image: "images/cartes/alcool.png" },
  { id: "Fuyeur",       nom: "Fuyeur",       rarete: 2, image: "images/cartes/fuyeur.png" },
  { id: "Mercredi",       nom: "conséquence du mercredi",       rarete: 2, image: "images/cartes/mercredi.png" },
  { id: "Milhau",      nom: "Monsieur Milhau",      rarete: 2, image: "images/cartes/Milhau.png" },
  { id: "Jacob",      nom: "Monsieur Jacob",      rarete: 2, image: "images/cartes/Milhau.png" },
  { id: "Vert",     nom: "Monsieur Vert",     rarete: 2, image: "images/cartes/Vert.png" },
  { id: "Claude",     nom: "Claude",     rarete: 2, image: "images/cartes/claude.png" },
  { id: "voitureM",   nom: "La voiture de Morgann",   rarete: 2, image: "images/cartes/png.png" },
  { id: "InspirationSite ",   nom: "L’inspiration du site",   rarete: 2, image: "images/cartes/chaos.png" },

  // --- Légendaires ---
  { id: "gedagedigada",   nom: "GEDAGEDI", rarete: 3, image: "images/cartes/gedagedi.jpg" },
  { id: "1v1",    nom: "1v1 Thomas Kebabier",    rarete: 3, image: "images/cartes/1v1.jpeg" },
  { id: "CharlyD",     nom: "Charly, délégué à mi-temps",     rarete: 3, image: "images/cartes/charly.jpg" },
  { id: "licorneU",    nom: "Licorne",    rarete: 3, image: "images/cartes/licorne.jpg" },
  { id: "Paul",     nom: "Paul, c ki ? ",     rarete: 3, image: "images/cartes/paul.png" },
  
  // --- Secret ---
   { id: "Secret",     nom: "M.Vert sous Abarth500",     rarete: 4, image: "images/cartes/secret.jpeg"}
];



/* =====================================================================
   3. SAUVEGARDE ET ÉTAT DU JOUEUR
   ===================================================================== */

function etatParDefaut() {
  return {
    argent: ARGENT_DEPART,
    collection: {}
  };
}

// La partie démarre toujours neuve : plus rien n'est relu du navigateur
let etat = etatParDefaut();

// Plus aucune sauvegarde. On garde la fonction vide pour ne pas
// avoir à retirer tous les appels à sauvegarder() dans le reste du code.
function sauvegarder() {}


/* =====================================================================
   4. OUTILS
   ===================================================================== */

// Raccourci : $("#argent") équivaut à document.querySelector("#argent")
const $ = selecteur => document.querySelector(selecteur);

// Met à jour l'argent affiché, l'état du bouton "pack", puis sauvegarde
function mettreAJourAffichage() {
  $("#argent").textContent = etat.argent + " $";
  $("#boutonPack").disabled = etat.argent < PRIX_PACK;  // grisé si pas assez d'argent
  sauvegarder();
}

/* Fabrique le code HTML d'une carte.
   - carte      : un élément de la liste CARTES
   - texteBas   : petite ligne sous la carte (ex: "+50 $" ou "x2")
   - classeExtra: classe CSS en plus (ex: "nouvelle" pour l'animation) */
function htmlCarte(carte, texteBas, classeExtra = "") {
  // Image si la carte en a une, sinon emoji (sinon 🃏 par défaut)
  const visuel = carte.image
    ? `<img class="carte-image" src="${carte.image}" alt="${carte.nom}">`
    : `<div class="carte-emoji">${carte.emoji || "🃏"}</div>`;

  return `
    <div class="carte rarete-${carte.rarete} ${classeExtra}">
      ${visuel}
      <div class="carte-nom">${carte.nom}</div>
      <div class="carte-rarete">${RARETES[carte.rarete].nom}</div>
      <div class="carte-info">${texteBas}</div>
    </div>`;
}


/* =====================================================================
   5. NAVIGATION ENTRE LES ONGLETS
   ===================================================================== */
document.querySelectorAll("#menu button").forEach(bouton => {
  bouton.onclick = () => {
    const cible = bouton.dataset.onglet;   // ex: "packs", "collection"...

    // Met en surbrillance le bouton cliqué, retire la surbrillance des autres
    document.querySelectorAll("#menu button").forEach(b =>
      b.classList.toggle("actif", b === bouton));

    // Affiche la section correspondante, cache les autres
    document.querySelectorAll("section").forEach(s =>
      s.classList.toggle("actif", s.id === cible));

    // Rafraîchit le contenu des onglets qui en ont besoin
    if (cible === "collection") afficherCollection();
    if (cible === "classement") afficherClassement();
  };
});


/* =====================================================================
   6. PACKS
   ===================================================================== */

// Choisit une rareté au hasard en respectant les chances de RARETES
function tirerRarete() {
  let tirage = Math.random();              // nombre entre 0 et 1
  for (let i = 0; i < RARETES.length; i++) {
    if (tirage < RARETES[i].chance) return i;
    tirage -= RARETES[i].chance;           // on passe à la rareté suivante
  }
  return 0;                                // sécurité (si les chances ne font pas 1)
}

// Tire une carte au hasard et calcule l'argent qu'elle rapporte
function tirerCarte() {
  const rarete = tirerRarete();

  // Toutes les cartes de cette rareté (ou toutes les cartes s'il n'y en a aucune)
  let choix = CARTES.filter(c => c.rarete === rarete);
  if (choix.length === 0) choix = CARTES;

  const carte = choix[Math.floor(Math.random() * choix.length)];

  // Fourchette de valeur : celle de la carte si elle en a une, sinon celle de sa rareté
  const [min, max] = carte.valeur || RARETES[carte.rarete].valeur;

  // Valeur au hasard entre min et max, arrondie à 5 près
  const valeur = Math.round((min + Math.random() * (max - min)) / 5) * 5;

  return { carte, valeur };
}

// Clic sur "Ouvrir un pack"
const DUREE_SECOUSSE = 350;   // durée de la secousse du pack (ms)
const DELAI_CARTE = 210;      // délai entre deux cartes (ms)
let packEnCours = false;      // empêche de recliquer pendant l'ouverture

$("#boutonPack").onclick = () => {
  if (packEnCours || etat.argent < PRIX_PACK) return;
  packEnCours = true;

  // 1. On tire toutes les cartes tout de suite
  const tirages = [];
  for (let i = 0; i < CARTES_PAR_PACK; i++) tirages.push(tirerCarte());


  let argentAffiche = etat.argent - PRIX_PACK;     // ce qui s'affiche en haut pendant l'animation
  let gainTotal = 0;
  tirages.forEach(({ carte, valeur }) => {
    etat.collection[carte.id] = (etat.collection[carte.id] || 0) + 1;
    gainTotal += valeur;
  });
  etat.argent = argentAffiche + gainTotal;
  sauvegarder();
  $("#argent").textContent = argentAffiche + " $";

  // 3. Animation : le pack secoue, puis les cartes arrivent une par une
  const bouton = $("#boutonPack");
  const zone = $("#resultatPack");
  zone.innerHTML = "";
  bouton.classList.add("secoue");
  setTimeout(() => bouton.classList.remove("secoue"), DUREE_SECOUSSE);

  tirages.forEach(({ carte, valeur }, i) => {
    setTimeout(() => {
      zone.insertAdjacentHTML("beforeend", htmlCarte(carte, "+" + valeur + " $", "nouvelle"));
      argentAffiche += valeur;                      // l'argent monte carte après carte
      $("#argent").textContent = argentAffiche + " $";

      if (i === tirages.length - 1) {               // dernière carte : on rend la main
        packEnCours = false;
        mettreAJourAffichage();
      }
    }, DUREE_SECOUSSE + i * DELAI_CARTE);
  });
};


/* =====================================================================
   7. COLLECTION
   ===================================================================== */
function afficherCollection() {
  const decouvertes = CARTES.filter(c => etat.collection[c.id]).length;
  $("#infoCollection").textContent =
    `${decouvertes} / ${CARTES.length} cartes découvertes `;

  $("#grilleCollection").innerHTML = CARTES.map(carte =>
    etat.collection[carte.id]
      ? htmlCarte(carte, "x" + etat.collection[carte.id])   // possédée : on l'affiche + nombre d'exemplaires
      : `<div class="carte verrouillee"><div class="carte-emoji">❓</div><div class="carte-nom">???</div></div>`
  ).join("");
}


/* =====================================================================
   8. ROULETTE
   ===================================================================== */

// Numéros rouges de la roulette européenne (les autres sont noirs, 0 est vert)
const NUMEROS_ROUGES = [1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36];

let pariChoisi = null;     // "rouge", "noir", "pair", "impair" ou null (pari sur numéro)
let rouletteEnCours = false; // empêche de relancer pendant l'animation

// Couleur de fond de la roue selon le numéro
function couleurNumero(n) {
  if (n === 0) return "#14803c";                              // vert
  return NUMEROS_ROUGES.includes(n) ? "#c0281c" : "#222222";  // rouge ou noir
}

// Clic sur un pari simple : on le retient et on le met en surbrillance
document.querySelectorAll(".pari").forEach(bouton => {
  bouton.onclick = () => {
    pariChoisi = bouton.dataset.pari;
    $("#numeroPari").value = "";           // un seul type de pari à la fois
    document.querySelectorAll(".pari").forEach(b =>
      b.classList.toggle("actif", b === bouton));
  };
});

// Si on tape un numéro, on annule le pari simple
$("#numeroPari").oninput = () => {
  pariChoisi = null;
  document.querySelectorAll(".pari").forEach(b => b.classList.remove("actif"));
};

// Calcule le multiplicateur de gain (0 = perdu)
function calculerMultiplicateur(resultat, numeroParie) {
  if (numeroParie !== null) {
    return resultat === numeroParie ? 36 : 0;   // pari sur numéro : x36
  }
  if (resultat === 0) return 0;                 // le 0 fait perdre tous les paris simples

  const gagne =
    (pariChoisi === "rouge"  &&  NUMEROS_ROUGES.includes(resultat)) ||
    (pariChoisi === "noir"   && !NUMEROS_ROUGES.includes(resultat)) ||
    (pariChoisi === "pair"   &&  resultat % 2 === 0) ||
    (pariChoisi === "impair" &&  resultat % 2 === 1);

  return gagne ? 2 : 0;                         // paris simples : x2
  
}
// Ordre des numéros sur TA roue, en tournant dans le sens horaire depuis le 0 en haut.
// Si tu changes l'image de la roue, il faudra changer cette liste.
const ORDRE_ROUE = [0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
const ANGLE_CASE = 360 / ORDRE_ROUE.length;   // angle occupé par une case (≈ 9,73°)
const DUREE_ROULETTE = 5000;                  // durée de l'animation en millisecondes

let angleRoue = 0;   // angle actuel de la roue (on le cumule d'un lancer à l'autre)

function lancerAnimationRoue(resultat, duree) {
  const roue = $("#roueImage");
  const orbite = $("#billeOrbite");
  const bille = $("#bille");

  // --- La roue ---
  // Pour que la case gagnante finisse EN HAUT, la roue doit finir tournée
  // de -(position de la case × angle d'une case).
  const index = ORDRE_ROUE.indexOf(resultat);
  const angleCible = -index * ANGLE_CASE;
  // Combien il reste à tourner (toujours vers l'avant) pour atteindre cet angle
  const reste = ((angleCible - angleRoue) % 360 + 360) % 360;
  angleRoue += 5 * 360 + reste;            // 5 tours complets + le reste
  roue.style.transition = `transform ${duree}ms cubic-bezier(.12,.6,.15,1)`;
  roue.style.transform = `rotate(${angleRoue}deg)`;

  // --- La bille ---
  // On la remet à zéro sans animation...
  orbite.style.transition = "none";
  orbite.style.transform = "rotate(0deg)";
  bille.style.transition = "none";
  bille.style.top = "1%";
  void orbite.offsetWidth;   // force le navigateur à appliquer ce "reset" tout de suite
  // ...puis elle tourne dans l'autre sens (7 tours) et se rapproche du centre
  orbite.style.transition = `transform ${duree}ms cubic-bezier(.25,.5,.25,1)`;
  orbite.style.transform = "rotate(-2520deg)";
  bille.style.transition = `top ${duree}ms ease-in`;
  bille.style.top = "9.5%";
}

// Clic sur "Lancer"
$("#boutonRoulette").onclick = () => {
  if (rouletteEnCours) return;

  const mise = parseInt($("#mise").value);
  const texteNumero = $("#numeroPari").value;
  const parieSurNumero = texteNumero !== "" && !pariChoisi;
  const message = $("#messageRoulette");

  // --- Vérifications avant de lancer ---
  if (!pariChoisi && !parieSurNumero) return message.textContent = "Choisis un pari.";
  if (parieSurNumero && (texteNumero < 0 || texteNumero > 36))
    return message.textContent = "Numéro entre 0 et 36.";
  if (!(mise > 0) || mise > etat.argent) return message.textContent = "Mise invalide.";

  const numeroParie = parieSurNumero ? Number(texteNumero) : null;

  rouletteEnCours = true;
  etat.argent -= mise;                      // la mise est retirée tout de suite
  mettreAJourAffichage();
  message.textContent = "";

  // Animation : le numéro change toutes les 80 ms, 26 fois, puis résultat
  const resultat = Math.floor(Math.random() * 37);   // le résultat est décidé AVANT l'animation
  lancerAnimationRoue(resultat, DUREE_ROULETTE);
  setTimeout(() => terminerRoulette(resultat, mise, numeroParie), DUREE_ROULETTE);
  const minuteur = setInterval(() => {
    const n = Math.floor(Math.random() * 37);   // numéro de 0 à 36
    roue.textContent = n;
    roue.style.background = couleurNumero(n);

    compteur++;
    if (compteur > 25) {
      clearInterval(minuteur);
      terminerRoulette(n, mise, numeroParie);   // le dernier numéro affiché est le résultat
    }
  }, 80);
};

// Calcule le gain une fois la roue arrêtée
function terminerRoulette(resultat, mise, numeroParie) {
  const gain = mise * calculerMultiplicateur(resultat, numeroParie);
  etat.argent += gain;

  const couleur = resultat === 0 ? "vert" : NUMEROS_ROUGES.includes(resultat) ? "rouge" : "noir";
  $("#messageRoulette").textContent = `${resultat} ${couleur} — ` +
    (gain ? `Gagné ! +${gain - mise} $` : `Perdu, -${mise} $`);

  rouletteEnCours = false;
  mettreAJourAffichage();
}

