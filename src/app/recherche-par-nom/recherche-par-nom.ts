import { CommonModule, DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Film } from '../model/film.model';
import { FilmService } from '../services/film.service';
import { FormsModule } from '@angular/forms';
import { SearchFilterPipe } from '../search-filter-pipe';
import { Genre } from '../model/genre.model';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-recherche-par-nom',
  imports: [CommonModule, FormsModule, DatePipe, SearchFilterPipe,RouterLink],
  templateUrl: './recherche-par-nom.html',
  styles: ``
})
export class RechercheParNom implements OnInit
{
  genres! : Genre[];
  IdGenre! : number;

  nomFilm! : string; 
  films!: Film[]; 

  allFilms! : Film[]; 
  searchTerm!: string; 

   
  constructor(private filmService : FilmService,
              public authService : Auth,
              private router : Router
  ) {} 
 

  ngOnInit(): void {
      this.filmService.listeFilm().subscribe(f => {
      this.allFilms = f;
      this.films = [...this.allFilms];
      });
  }
 

   rechercherFils(){ 
    this.filmService.rechercherParNom(this.nomFilm). 
    subscribe(fils => { 
      console.log(fils); 
      this.films=fils;}); 
  }

  onKeyUp(filterText : string)
  { 
    this.films = this.allFilms.filter(item => item.nomFilm.toLowerCase().includes(filterText)); 
  } 

  supprimerFilm(f: Film) { 
  console.log(f); 
  let conf = confirm("Etes-vous sûr ?"); 
  if (conf) {
    this.filmService.supprimerFilm(f.idFilm).subscribe(() => {
      if (this.IdGenre) {
        // on récupère les films par genre après suppression
        this.filmService.rechercherParGenre(this.IdGenre).subscribe(fils => {
          this.films = fils;
        });
      } else {
        // si pas de genre sélectionné, on supprime juste du tableau local
        this.films = this.allFilms.filter(film => film.idFilm !== f.idFilm);
      }
    });
  }
  this.router.navigate(['films']); // pour retourner à la page films après suppression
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
