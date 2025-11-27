import { CommonModule } from '@angular/common';
import { Component , OnInit } from '@angular/core';
import { Film } from '../model/film.model';
import { FilmService } from '../services/film.service';
import { RouterLink } from '@angular/router';
import { Auth } from '../services/auth';


@Component({
  selector: 'app-films',
  imports: [CommonModule,RouterLink],
  templateUrl: './films.html',
  styleUrl: './films.css'
})
export class Films implements OnInit {

  films: Film[] = [];

  constructor(private filmService : FilmService,
              public authService: Auth)
  {
      this.filmService.listeFilm().subscribe(f => {
      this.films = f;
      });
  }
   ngOnInit(): void { 
    this.chargerFilms(); 
  } 
 
  chargerFilms(){ 
      this.filmService.listeFilm().subscribe(fils => { 
        console.log(fils); 
        this.films = fils; 
      });  
    } 
 
  supprimerFilm(f:Film) 
    { 
      let conf = confirm("Etes-vous sûr ?"); 
      if (conf) 
      this.filmService.supprimerFilm(f.idFilm).subscribe(() => { 
        console.log("Film supprimé"); 
        this.chargerFilms(); 
           }); 
    }
}

