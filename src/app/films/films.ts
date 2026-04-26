import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Film } from '../model/film.model';
import { Image } from '../model/image.model';
import { FilmService } from '../services/film.service';
import { RouterLink } from '@angular/router';
import { Auth } from '../services/auth';


@Component({
  selector: 'app-films',
  imports: [CommonModule, RouterLink],
  templateUrl: './films.html',
  styleUrl: './films.css'
})
export class Films implements OnInit {

  films: Film[] = [];
  

  constructor(private filmService: FilmService,
    public authService: Auth) {
  }
  ngOnInit(): void {
    this.chargerFilms();
  }

  /*chargerFilms() {
    this.filmService.listeFilm().subscribe(fils => {
      console.log(fils);
      this.films = fils;

      this.films.forEach((fils) => {
        this.filmService
          .loadImage(fils.image.idImage)
          .subscribe((img: Image) => {
            fils.imageStr = 'data:' + img.type + ';base64' + img.image;
          });
      });
    });
  }*/

  chargerFilms() {
    this.filmService.listeFilm().subscribe(fils => {
      console.log(fils);
      this.films = fils;

      this.films.forEach((film) => {
        if (film.images && film.images.length > 0) {
          film.imageStr = 'data:' + film.images[0].type + ';base64,' + film.images[0].image;
        }
      });
    });
  }

  supprimerFilm(f: Film) {
    let conf = confirm("Etes-vous sûr ?");
    if (conf)
      this.filmService.supprimerFilm(f.idFilm).subscribe(() => {
        console.log("Film supprimé");
        this.chargerFilms();
      });
  }
}

