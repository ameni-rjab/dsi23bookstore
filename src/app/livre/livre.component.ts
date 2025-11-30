import { Component, OnInit } from '@angular/core';

interface Livre {
  id: number;
  titre: string;
  auteur: string;
  prix: number;
  image: string;
  categorie: string;
}

@Component({
  selector: 'app-livre',
  templateUrl: './livre.component.html',
  styleUrls: ['./livre.component.css']
})
export class LivreComponent implements OnInit {

  livres: Livre[] = [];

  constructor() { }

  ngOnInit(): void {
    // Exemple de livres
    this.livres = [
      {
        id: 1,
        titre: 'Atomic Habits',
        auteur: 'James Clear',
        prix: 23 ,
        image: 'assets/images/james.jpg',
        categorie: 'Développement humain'
      },
      {
        id: 2,
        titre: 'Rich Dad Poor Dad',
        auteur: 'Robert T.Kiyosaki',
        prix: 30,
        image: 'assets/images/2.jpg',
        categorie: 'Développement humain'
      },
      {
        id: 3,
        titre: ' The 48 Laws Of Power',
        auteur: 'Robert Greene',
        prix: 32,
        image: 'assets/images/3.jpg',
        categorie: 'Développement humain'
      },

       {
        id: 4,
        titre: ' The Subtle Art of Not Giving a F*ck',
        auteur: 'Mark Manson',
        prix: 23,
        image: 'assets/images/4.jpg',
        categorie: 'Développement humain'
      },
      {
        id: 5,
        titre: ' Dont Believe Everything You Think',
        auteur: 'Joseph Nguyen',
        prix: 23,
        image: 'assets/images/5.jpg',
        categorie: 'Développement humain'
      },
      {
        id: 6,
        titre: ' The American Revolution: An Intimate History',
        auteur: 'Geoffrey C. Ward',
        prix: 82,
        image: 'assets/images/6.jpg',
        categorie: 'Historique'
      },
        {
        id: 7,
        titre: 'The War',
        auteur: ' Geoffrey C. Ward',
        prix: 23,
        image: 'assets/images/7.jpg',
        categorie: 'Historique'
      },
      
    ];
  }

}
