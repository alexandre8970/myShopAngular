// TP 1 sur Programmation orienté objet
// classe = Utilisateur
// attributs = Nom, email, mdp, adresse
// méthodes = consulter produit, acheter produit, afficher informations

class Utilisateur {
    constructor(nom, email, mdp, adresse) {
        this.nom = nom;
        this.email = email;
        this.#mdp = mdp;
        this.adresse = adresse;
    }

    // rendre un attribut privé en JS :
    #mdp;
    
    consulterProduit() {
        console.log("Consultations de produits disponible");
    }
    acheterProduit(produit) {
        console.log(this.nom + " a acheté " + produit);
    }
    afficherInformations() {
        console.log("nom :" + this.nom);
        console.log("email :" + this.email);
        console.log("mdp :" + this.mdp);
        console.log("adresse :" + this.adresse);
    }
}

const utilisateur1 = new Utilisateur(
    "Alexandre",
    "alexandre-email",
    "mdp25",
    "Valdahon",
);

utilisateur1.afficherInformations();
utilisateur1.consulterProduit();
utilisateur1.acheterProduit();

// Héritage 
class Admin extends Utilisateur {
    afficherDashboard(){
        console.log("Dashboard Affiché !");
        
    }
}

const admin1 = new Admin("admin", "test", )
admin1.afficherInformations();