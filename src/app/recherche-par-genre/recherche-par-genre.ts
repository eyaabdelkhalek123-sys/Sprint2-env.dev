import { Component, OnInit } from '@angular/core';
import { Film } from '../model/film.model';
import { FilmService } from '../services/film.service';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Genre } from '../model/genre.model';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-recherche-par-genre',
  imports: [CommonModule, DatePipe,FormsModule,RouterLink],
  templateUrl: './recherche-par-genre.html',
  styles: ``
})

export class RechercheParGenre implements OnInit{

  films! :Film[];
  genres! : Genre[];
  IdGenre! : number;

  constructor(private filmService : FilmService,
              public authService : Auth,
              private router : Router
  ){}

  ngOnInit(): void {
    this.filmService.listeGenres().subscribe(gens => {
      this.genres = gens._embedded.genres;});
        this.filmService.listeFilm().subscribe(f => {
          this.films = f;});
  }

  onChange() { 
    this.filmService.rechercherParGenre(this.IdGenre). 
      subscribe(fils =>{this.films=fils}); 
    } 

   supprimerFilm(f: Film) {
  const conf = confirm("Etes-vous sûr ?");

  if (conf) {
    this.filmService.supprimerFilm(f.idFilm).subscribe(() => {
      this.filmService.rechercherParGenre(this.IdGenre).subscribe(fils => {
        this.films = fils;
      });
    });
  }
}


   updateFilm( fil: Film) 
    { 
      const index = this.films.indexOf(fil, 0); //on cherche la position de film a modifier
      if (index > -1) 
      { 
        this.films.splice(index, 1); //on supprime le film 
        this.films.splice(index,0,fil); //on inserer le new film
      } 
      this.router.navigate(['films']);
    } 

}
