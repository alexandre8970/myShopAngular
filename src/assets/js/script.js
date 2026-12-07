// // // Déclaration des  variables
// // let nom ="Alexandre";
// // let age = 37;
// // console.log(nom);
// // console.log(age);

// import { log } from "console";


// // let score = 10;
// // score=15;
// // console.log(score);

// // const PI = 3.14;
// // // PI = 3.14159; // INTERDIT de modifier la valeur d'une constante

// // console.log(PI);

// // // La concaténation de chaînes de caractères
// // let prenom = "Alexandre";
// // let nomFamille = "Vincent";

// // let nomComplet = prenom + " " + nomFamille;
// // console.log(nomComplet);

// // // let test = "Je suis " + prenom + " " + nomFamille + " et j'ai " + age + " ans.";
// // // let test = "Je suis " + prenom + " " + nomFamille + " et j'ai " + age + " ans.";
// // let test = `Je suis ${prenom} ${nomFamille} et j'ai ${age} ans.`;
// // // test = "j'ai ", age, " ans.";
// // // const test = ["je suis ", age , " ans"];
// // // console.log(test.join(""))
// // console.log(test);

// // console.log("Je suis ",prenom, );

// // TP 1 ex 1 :
// let prenom = "Alexandre";
// let age = 37;
// let ville = "Valdahon";
// let phrase = `je m'appelle ${prenom}; j'ai ${age} ans et j'habite à ${ville}.`;
// console.log(phrase);

// // TP 1 ex 2 :
// let a = 5;
// let b = 7;
// console.log(a+b);

// // TP 1 ex 3 :
// // let prenomUtilisateur = prompt("Quel est ton prénom ?");
// // console.log(prenomUtilisateur);
// // alert("Bonjour " + prenomUtilisateur + " !");alexandre

// // TP 1 ex 4 :
// let nombre = prompt("Saisir un nombre :");
// if (nombre % 2 === 0) {
//     console.log("Le nombre est pair");
// } else {
//     console.log("Le nombre est impair");
// }


// // TP 1 ex 5 :
// // let choix = confirm("Voulez-vous continuer ?");
// // console.log(choix); // True si l'utilisateur clique sur "OK", False si l'utilisateur clique sur "Annuler"alexandre

// // Si ....Alors .... Sinon
// // let ageUtilisateur = prompt("Quel âge as-tu ?");

// // if (ageUtilisateur >= 18) {
// //     console.log("Majeur");
// // } else {
// //     console.log("Mineur");
// // }

// //i=1 => i=2 ....... i=6
// for (let i = 1; i <= 5; i++) {  //i++ == (i=i+1)
//     console.log("Bonjour");
// }

// //Afficher les nombres de 1 à 10
// for (let i = 1; i <= 10; i++) {
//     console.log(i);
// }       

// //Afficher les nombres pairs de 2 à 10
// for (let i = 2; i <= 10; i += 2) { //1+=2 == (i=i+2)
//     console.log(i);
// }

// //Compter à rebours de 10 à 1
// for (let i = 10; i >= 1; i--) { //i-- == (i=i-1)
//     console.log(i);
// }   

// // TP 3 ex 1 :
// let somme = 0;
// for (let i = 1; i <= 100; i++) {
//     somme += i;
// }
// console.log(`La somme est ${somme}`);

// //TP 3 ex 2 :
// let nombreUtilisateur = parseInt(prompt("Saisir un nombre pour calculer sa factorielle :"));
// let factorielle = 1;
// for (let i = 1; i <= nombreUtilisateur; i++) {
//     factorielle *= i;
// }
// console.log(`La factorielle de ${nombreUtilisateur} est ${factorielle}`);

// // TP 3 ex 3 :
// for (let i = 1; i <= 30; i++) {
//     if (i % 3 === 0 && i % 5 === 0) {
//         console.log("FizzBuzz");
//     } else if (i % 3 === 0) {
//         console.log("Fizz");
//     } else if (i % 5 === 0) {
//         console.log("Buzz");
//     } else {
//         console.log(i);
//     }
// }

// // TP 3 while :
// let i =1;
// while (i <= 10) {
//     console.log(i);
//     i++;
// }

// // TP 3 ex 4 :
// let nombreSecret = 4;
// let compteur = 0;
// let devine;
// do {
//     devine = Number(prompt("Devine le nombre secret entre 1 et 5 :"));
//     compteur++;
//     if (devine !== nombreSecret) {  
//         alert("Faux ! Essaie encore !");
//     }
// } while (devine !== nombreSecret); 

// alert(`Bravo ! Tu as trouvé le nombre secret ${nombreSecret} en ${compteur} essais.`);

// // TP 3 ex 5 :
// let nombre;
// let somme = 0;
// do {
//     nombre = Number(prompt("Saisir un nombre positif :"));
//         somme += nombre;
//        alert(`La somme des nombres positifs est ${somme}`);
// } while (nombre > 0);

// // TP 3 ex 6 :
// let nombreProduits = Number(prompt("Combien de produits souhaitez-vous acheter ?"));
// let prix;
// let montantTotal = 0;
// for (let i = 1; i <= nombreProduits; i++) {
//     prix = Number(prompt(`Saisir le prix du produit ${i} :`));
//     montantTotal += prix;
// }
// let reduction = 0;
// if (montantTotal >= 200) {
//     reduction = montantTotal * 0.1;
// }
// let montantFinal = montantTotal - reduction;
// alert(`Le total avant réduction est de ${montantTotal}€.`);
// alert(`La réduction est de ${reduction}€.`);
// alert(`Le total après réduction est de ${montantFinal}€.`); 

// Functions
// function bonjourUtilisateur(nom) {
//     console.log("Bonjour", nom);
// }

// bonjourUtilisateur("Alexandre");

// function calculerSomme(a, b) {
//         return a + b;
// }

// let resultat = calculerSomme(5, 7);
// console.log("La somme est :", resultat);

// let tab = ["Alex", "Elisabeth", "Flynn"];
// console.log(tab);
// console.log("Le premier élément du tableau est :", tab[0]);
// console.log("Le deuxième élément du tableau est :", tab[1]);
// console.log(tab [3]); 

// // Modifier un élément du tableau
// tab[0] = "Randy";
// console.log("Tableau après modification :", tab);
// // Connaitre la taille du tableau
// console.log("La taille du tableau est :", tab.length);

// // TP 4 ex 1 :
// function bonjourUltilisateur(nom) {
//     console.log("Bonjour", nom);
// }let nom = prompt("Quel est ton prénom ?");
// bonjourUltilisateur(nom);

// // TP 4 ex 2 et 3 :
// function calculerCarré(a) {
//     return a**2;
// }
// let resultat = calculerCarré(5);
// console.log("Le résultat du carré est :", resultat);

// // TP 4 ex 4 :
// let tab = [10, 20, 30, 40];
// console.log(tab); 
// console.log("Le premier élément du tableau est :", tab[0]);
// console.log("Le dernier élément du tableau est :", tab[tab.length - 1]);
// console.log(tab[2]);

// // TP 4 ex 5 :
// courses = ["pain", "lait", "oeufs"];
// console.log(courses);
// courses.push("fromage");
// courses.unshift("beurre");

// // supprimer "lait" 
// let indexlait = courses.indexOf("lait");
// console.log("index de lait :", indexlait);
// if (indexlait !== -1) {
//     courses.splice(indexlait, 1); // courses.splice(2, 1);
// }
// // Remplacer "oeufs" par "yaourt"
// let indexOeufs = courses.indexOf("oeufs");
// console.log("index de oeufs :", indexOeufs);
// if (indexOeufs !== -1) {
//     courses[indexOeufs] = "yaourt";  // courses[2] = "yaourt";
// }
// console.log("liste de course finale :", courses);

// courses.splice(0, 1, "chocolat"); // Remplacer le premier élément par "chocolat"
// console.log("liste de course :", courses);

// courses.splice(1, 0, "jus d'orange"); // Ajouter "jus d'orange" à l'index 1
// console.log("liste de course :", courses);

// // TP 5 ex 1 :
// let utilisateurs = [];

// utilisateurs = ["Alexandre", "Elisabeth", "Julien", "Randy", "Léa"]

// // fonction pour ajouter un nom à la liste des utilisateurs
// function ajouterUtilisateur(element, tab) {
//     tab.push(element);
//     console.log("Utilisateur ajouté :", utilisateurs);
// }

// ajouterUtilisateur("Dominique", utilisateurs); //utilisateur.pusjh("Dominique");
// ajouterUtilisateur("Sophie", utilisateurs);
// console.log("Liste des utilisateurs :", utilisateurs);

// for (let i = 0; i < utilisateurs.length; i++) {
//     console.log(utilisateurs [i]);
// }

// console.log(utilisateurs.indexOf("Julien")); // 2
// console.log(utilisateurs.indexOf("Stépane")); // -1

// function verifierUtilisateur(nom) {
//     if (utilisateurs.indexOf(nom) !== -1) {
//         console.log("L'utilisateur existe dans la liste.");
//     } else {
//         console.log("L'utilisateur n'existe pas dans la liste.");
//     }
// }
// verifierUtilisateur("Julien");
// verifierUtilisateur("Stéphane");

// // console.log (utilisateurs[1].toLowerCase().includes("a")); // true

// for (let i = 0; i < utilisateurs.length; i++) {
//     if (utilisateurs[i].toLowerCase().includes("a")) {
//         console.log(utilisateurs[i]);
//     }
// }

// console.log("Find : ", utilisateurs.find(utilisateur => utilisateur.toLowerCase().includes("a"))); // Affiche le premier utilisateur contenant "a"
// console.log("Filter : ", utilisateurs.filter(utilisateur => utilisateur.toLowerCase().includes("a"))); // Affiche tous les utilisateurs contenant "a"


// if (utilisateurs.length === 0) {
//     console.log("Aucun utilisateur");
// } else {
//     console.log("Nombre d'utilisateurs :", utilisateurs.length);
// }

// function afficherNombreUtilisateurs(tab) {
//     if (tab.length === 0) {
//         console.log("Aucun utilisateur");
//     } else {
//         console.log("Nombre d'utilisateurs :", tab.length);
//     }
// }

// afficherNombreUtilisateurs(utilisateurs);

// // Manipulation du DOM
// const titreSectrionProduit = document.getElementById("products");
// console.log(titreSectrionProduit);
// const titreH2 = document.querySelector("#products h2");
// console.log(titreH2);

// const productCards = document.getElementsByClassName("product-card");
// console.log(productCards);
// console.log("1er Article :", productCards[0]);

// const articles = document.getElementsByTagName('article');
// console.log("Exemple avec Tag name : " ,articles);

// const articlesSelector = document.querySelector('article');
// console.log("Exemple avec Query Selector : ", articlesSelector);

// const allArticles = document.querySelectorAll('article')
// console.log("Exemple avec Query Selector All : ", allArticles);


// //Modifier text à partir du fichier js 
// const titreSectrionProduit = document.getElementById('products');
// titreSectrionProduit.textContent = "La liste de nos produits";

// const testH2 = document.getElementsByClassName('testH2');
// // Retourner une collection HTMl qui contient  un élement
// console.log(testH2);
// testH2[0].textContent ="<strong>aaaa</strong>"; //Afficher la balise strong comme un text

// const descriptionP1 = document.getElementById('descriptionP1');
// // Injecter du HTML à partir du JS
// descriptionP1.innerHTML = "<strong>Veste Femme Marron</strong>";
// // Changer le style css d'un text
// descriptionP1.style.color = "red";
// descriptionP1.style.fontSize = "20px"

// // TP6 ex2
// const titres = document.getElementsByClassName('titreH3');
// const titres2 = document.querySelectorAll('.titreH3');
// const titres3 = document.querySelectorAll('.product-card h3');
// console.log(titres);
// console.log(titres2);
// console.log(titres3);
// // titres[0].style.color = "red";
// // titres[1].style.color = "red";
// // titres[3].style.color = "red";

// // Parcourir HTML COLLECTION
// // for (let i = 0; i < titres.length; i++) {
//     // titres[i].style.color = "red";
// // }

// // Parcourir NodeList/Tableau
// titres3.forEach((titre) => {
//     titre.style.color = "green";
//     // titre.textContent = titre.textContent.toUpperCase();
//     titre.style.textTransform = "uppercase";
// });

// // TP6 EX3
// // const btns = document.querySelectorAll('button');

// // btns.forEach((btn) => {
// //     btn.textContent = "Ajouter au panier";
// //     btn.style.backgroundColor ="green";
// // })

// // TP6 EX4
// const btnScroll = document.querySelector(".scroll-top");
// console.log(btnScroll);

// // Ajouter un évenement clic
// // btnScroll.addEventListener("click", function() {
//     // btnScroll.style.backgroundColor = "grey";
//     // btnScroll.textContent = "cliqué!";
// //     alert("Cliqué!");
// // });

// function afficherAlert() {
//     alert("Here from fucntion afficherAlert!");
// }

// // TP6 EX5
// // Récupérer tous les prix
// let prixProduits = document.querySelectorAll('.prix');
// console.log(prixProduits);

// // Parcourir tous les prix
// prixProduits.forEach((prix)=>{
//     // Répupérer le text de l'élément prix
//     let textPrix = prix.innerText
//     console.log(textPrix);

//     // Extraire uniquement le montant
//     // let montant = Number(textPrix.replace("Prix :","").replace("€","").trim())
//     let montant = Number(textPrix.replace(/[^\d.]/g,""));
//     console.log(montant);

//     if (montant < 25) {
//         prix.style.color ="green"
//     } else if (montant <= 50) {
//         prix.style.color ="orange"
//     } else {
//         prix.style.color ="red"
//     }
// })

// // TP6 EX6
// prix.forEach((elt) => {
//     let txtPrix = elt.innerText
//     let nbrPrix = Number(txtPrix.match(/\d+/));

//     const carte = elt.closest('article')

//     console.log(nbrPrix)

//     if (nbrPrix < 25) {
//         elt.style.color = "green";
//         carte.insertAdjacentHTML("afterbegin", `<span class="badge">Bonne affaire</span>`)
//     } else if (nbrPrix <= 50) {
//         elt.style.color = "orange";
//     } else if (nbrPrix > 50) {
//         elt.style.color = "red";
//         carte.insertAdjacentHTML("afterbegin", `<span class="badge">Top produit</span>`)
//     }
// })

