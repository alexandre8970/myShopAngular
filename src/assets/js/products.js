// import axios from "axios"; 
import { ajouterProduitAPI } from "./services/productService.js";

class Produit {
    constructor(nom, prix, description, imgURL) {
        this.nom = nom;
        this.description = description;
        this.prix = prix;
        this.imgURL = imgURL;

    }
}

// const produit1 = {
//      nom: "prod1"
//      desc: "description..."
// }

// const produit1 = new Produit("veste femme", "une jolie veste femme", 20, "assets/images/enduraf1.webp"); 
// console.log(produit1);

// produit1 = {
//     nom: "Veste femme",
//     description: "Une jolie veste femme",
//     prix: 20,
//     imgURL: "assets/images/enduraf1.webp"
// }

// console.log(produit1)

// Fonction pour ajouter un produit
function ajouterProduit() {
    const form = document.getElementById('productForm');

    if (form) {
        form.addEventListener("submit", async function (event) {
            event.preventDefault(); //Annuler le rechargement automatique de la page

            // 1. Récupérer les valeurs du formulair
            let nom = document.getElementById('nom').value;
            let prix = document.getElementById('prix').value;
            let description = document.getElementById('description').value;
            let imgURL = document.getElementById('imgURL').value;
            console.log(nom, prix, description, imgURL);

            // 2. Regrouper les valeurs du formulaire dans un objet
            let produit = new Produit(nom, prix, description, imgURL);
            //     constructor("prod1", "20", "description du produit 1", imgURL){
            //     this.nom ="Prod1";
            //     this.description ="description du produit 1";
            //     this.prix ="20";
            //     this.imgURL = "imgURL";
            // }
            console.log(produit);

            // // 3. Sauvgarder dans le localstorage
            // const produits = JSON.parse (localStorage.getItem("listeProduits")) || [];
            // produits.push(produit);
            // localStorage.setItem("listeProduits", JSON.stringify(produits));

            // Appel du service
            try {
                const nouveauProduit = await ajouterProduitAPI(produit);
                console.log(nouveauProduit);

                form.reset();
                alert("Produit ajouté !");

            } catch (error) {
                console.log(error);
                alert("Erreur lors de l'ajout du produit !");
            }

        });
    }
}


ajouterProduit();
