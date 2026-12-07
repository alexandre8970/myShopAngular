const API_URL = "http://localhost:3000/produits";

// // Fonction pour ajouter un produit avec fecth

// export async function ajouterProduitAPI(produitObj){

//     const reponse = await fetch(API_URL, {
//         // Action
//         method: "POST",

//         headers: {
//             "content-Type": "apllication/json"
//         },

//         body: JSON.stringify(produitObj)
//     });

//     if (!reponse.ok) {
//         throw new Error("Erreur lors de l'ajout du produit");
//     }

//     return await reponse.json();
// }

// Fonction pour ajouter des produits
export async function ajouterProduitAPI(produitObj) {
    const response = await axios.post(API_URL, produitObj);
    return response.data;
}


// Fonction pour récupérer les produits
export async function getAllProducts() {
    const response = await axios.get(API_URL);
    return response.data;
}

// Fonction pour récuperer les produits par id
export async function getproductByID(id) {
    const reponse = await axios.get(`${API_URL}/${id}`); //http://localhost:3000/produits/2qkRqqQGMPE
    return reponse.data;
}