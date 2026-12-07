import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../Interfaces/products';

@Injectable({
    providedIn: 'root'
})
export class ProductService {

    // Destination / adresse
    productURL: string = "http://localhost:3000/products";

    // Livreur
    private httpClient = inject(HttpClient);

    // Méthode pour récupérer la liste des produits
    getAllProducts() {
        return this.httpClient.get<Product[]>(this.productURL);
    }

    // Réponse : string, boolean, produitObj + id (auto généré)
    addProduct(productObject: Product) {
        return this.httpClient.post(this.productURL, productObject);
    }

    // Réponse : productObj || null
    getProductById(id: string) {
        return this.httpClient.get(`${this.productURL}/${id}`);
    }

    // Méthode pour supprimer un produit, réponse : string || boolean
    deleteProduct(id: string) {
        return this.httpClient.delete(`${this.productURL}/${id}`);
    }

    // Méthode pour modifier un produit, réponse : string || boolean || productObj + id
    updateProduct(productObject: Product) {
        return this.httpClient.put(`${this.productURL}/${productObject.id}`, productObject);
    }
}