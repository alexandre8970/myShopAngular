import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-users-table',
  styleUrl: './users-table.css',
  templateUrl: './users-table.html',
})
export class UsersTable {
  
  x: number = 10;
  isConnected:boolean=true;

  usersTab: any[] = [
    {
      id: 1, name: "utilisateur 1", email: "mail@utilisateur1", role: "client"
    },
    {
      id: 2, name: "utilisateur 2", email: "mail@utilisateur2", role: "client"
    },
    {
      id: 3, name: "utilisateur 3", email: "mail@utilisateur3", role: "client"
    },
    {
      id: 4, name: "utilisateur 4", email: "mail@utilisateur4", role: "client"
    }
  ];

  edit(x: any) {
    console.log("Here edit clicked ", this.x);
    console.log("Here edit clicked ", x);
  }
}
