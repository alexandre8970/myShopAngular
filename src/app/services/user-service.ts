import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { User } from '../Interfaces/user';

@Injectable({
    providedIn: 'root'
})
export class UserService {

    // Destination / adresse
    userURL: string = "http://localhost:3000/users";

    // Livreur
    private httpClient = inject(HttpClient);

    // Méthode pour récupérer la liste des utilisateurs
    getAllUsers() {
        return this.httpClient.get<User[]>(this.userURL);
    }

    // Réponse : string, boolean, produitObj + id (auto généré)
    addUser(userObject: User) {
        return this.httpClient.post(this.userURL, userObject);
    }

    // Réponse : productObj || null
    getUserById(id: string) {
        return this.httpClient.get(`${this.userURL}/${id}`);
    }

    // Méthode pour supprimer un utilisateur, réponse : string || boolean
    deleteUser(id: string) {
        return this.httpClient.delete(`${this.userURL}/${id}`);
    }

    // Méthode pour modifier un utilisateur, réponse : string || boolean || userObj + id
    updateUser(userObject: User) {
        return this.httpClient.put(`${this.userURL}/${userObject.id}`, userObject);
    }

}
