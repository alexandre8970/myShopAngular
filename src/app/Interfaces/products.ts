export interface Product {
    id: number;
    name: string;
    price: number;
    description: string;
    imgURL: string;

    // Déclaration d'une méthode pour calculer le prix TTC
    getPriceWithTax(): number;
}