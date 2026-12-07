class Utilisateur {
    constructor(nomUtilisateur, emailUtilisateur, mdpUtilisateur, genreUtilisateur, interetsUtilisateur, paysUtilisateur){
        this.nom = nomUtilisateur;
        this.email = emailUtilisateur;
        this.mdp = mdpUtilisateur;
        this.genre = genreUtilisateur;
        this.interets = interetsUtilisateur;
        this.pays = paysUtilisateur;
    }
}

function sInscrire() {
    const inscriptionForm = document.getElementById("inscriptionForm");
    console.log(inscriptionForm);
    if (!inscriptionForm) return; //Arreter l'execution de la fonction si il ne trouve pas le formulaire

    inscriptionForm.addEventListener("submit", function (event) {
        event.preventDefault();

        // 1.Récupérer les valeurs
        let nom = document.getElementById('nom').value;
        let email = document.getElementById('email').value;
        let mdp = document.getElementById('pwd').value;
        let genre = document.querySelector('input[name=genre]:checked').value;
        // Récupérer valeur checkbox
        let interets = [];
        let interetsChecked = document.querySelectorAll('input[name=interets]:checked');
        console.log(interetsChecked);
        for(let i = 0; i < interetsChecked.length; i++) {
            interets.push(interetsChecked[i].value);
        }

        console.log(interets);
        let pays = document.getElementById('pays').value;
        console.log(nom, email, mdp, genre, interets, pays);

        // 2. Regrouper le valeurs en un objet
        let utilisateur = new Utilisateur(nom, email, mdp, genre, interets, pays);

        // 3. Sauvgarder dans LS
        const utilisateurs = JSON.parse(localStorage.getItem("listeUtilisateur")) || [];
        utilisateurs.push(utilisateur);
        localStorage.setItem("listeUtilisateur", JSON.stringify(utilisateurs));

        inscriptionForm.reset();
        alert("compte crée avec succes!");
    });
}

function seConnecter() {
    const loginForm = document.getElementById("loginForm");
    console.log(loginForm);
    if (!loginForm) return;

    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        // 1.Récupérer les valeurs
        let emailCnx = document.getElementById('email').value;
        let mdpCnx = document.getElementById('pwd').value;
        
        // 2.Récupérer la liste des utilisateurs
        const utilisateurs = JSON.parse(localStorage.getItem("listeUtilisateur")) || [];


        // 3. Rechercher l'utilisateur dans LS
        for(let i = 0; i < utilisateurs.length; i++) {
            if(utilisateurs[i].email === emailCnx && utilisateurs[i].mdp === mdpCnx) {
                window.location.href = "../index.html";
                return;
            }
        }
        alert("email ou Mot de passe incorrect!");

        // Recherche avec find
        // const utilisateurConnecte = utilisateurs.find((utilisateur)=>{
        //     return utilisateur.email === emailCnx && utilisateur.mdp === mdpCnx
        // });

        // if(utilisateurConnecte) {
        //     //redirection
        //     window.location.href = "../index.html";
        // } else {
        //     // msg d'erreur
        //     alert("Email ou Mot de passe incorrect!");
        // }

    });
}

sInscrire();
seConnecter();