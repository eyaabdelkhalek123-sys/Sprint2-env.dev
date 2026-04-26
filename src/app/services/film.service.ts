import { Injectable } from '@angular/core';
import { Film } from '../model/film.model';
import { Genre } from '../model/genre.model';
import { Observable, of } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ListeGenres } from '../liste-genres/liste-genres';
import { GenreWrapper } from '../model/genreWrapped.model';
import { Image } from "../model/image.model";

const httpOptions = { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) }; //informer l'angular qu'on envoie du json

@Injectable({
  providedIn: 'root'
})

export class FilmService {
  apiURL: string = 'http://localhost:8090/films/api';
  apiURLGen: string = 'http://localhost:8090/films/gen';

  films!: Film[]; //un tableau de films
  genres!: Genre[];
  filmsRecherche!: Film[];

  constructor(private http: HttpClient) {
    console.log("création du serviec film!");

    /* this.genres = [
      {idgen : 1 , nomgen : "Rom-Com"},
      {idgen : 2 , nomgen : "Satire"},
      {idgen : 3 , nomgen : "Horreur"},
      {idgen : 4 , nomgen : "Docufiction"},
      {idgen : 5 , nomgen : "Thriller"},
      {idgen : 6 , nomgen : "Drame"},
      {idgen : 7 , nomgen : "Sci-fi"},
      {idgen : 8 , nomgen : "Survie"},
      {idgen : 9 , nomgen : "Action"},
      {idgen : 10 , nomgen : "Fantastique"},
      
    ]

    this.films=[
      {id: 33 , nom: "7. Koğuştaki Mucize" , genre: { idgen: 6, nomgen: "Drame" } , datesortie: new Date("11/10/2019") , rating: 8.0 , email: "info@o3turkeymedya.com"},
      {id:393 , nom:"Train to Busan", genre: {idgen: 8 , nomgen:"Survie"}, datesortie:new Date("07/20/2016"), rating:7.6, email:"contact@traintobusan.com"},
      {id: 1, nom: "Nanny McPhee", genre:{ idgen : 10, nomgen : "Fantastique"} , datesortie:new Date("12/09/2005"), rating: 7.3 , email:"contact@nannymcphee.com"},
      {id : 143 , nom : "Tuk-Tuk" , genre : { idgen: 6, nomgen: "Drame" } , datesortie : new Date("03/20/2019") , rating : 7 , email : "contact@yehiaelghareeb.com"},
      {id : 20 , nom : "20st Century Girl" , genre : {idgen : 1 , nomgen : "Rom-Com"} , datesortie : new Date("10/02/2022") , rating : 7.4 , email : "YONGFILM@gmail.com"},
      {id:2, nom:"Home Alone", genre:{idgen:2, nomgen:"Comedy/Family"}, datesortie:new Date("11/16/1990"), rating:7.6, email:"contact@homealone.com"},
      {id : 7 , nom : "The Voice of Hind Rajab" , genre : {idgen : 4 , nomgen : "Docufiction"} , datesortie : new Date("09/05/2025") , rating : 8.1 , email : "heydayFilms@gmail.com"},
      {id : 3 , nom : "The Conjuring" , genre : {idgen : 3 , nomgen : "Horreur"} , datesortie : new Date("07/19/2013") , rating : 6.8 , email : "thesafran_company@gmail.com"},
      {id : 212 , nom : "The Platform" , genre : {idgen : 5 , nomgen : "Thriller"} , datesortie : new Date("03/20/2019") , rating : 7 , email : "basqueFilms@gmail.com"},
      {id: 40 , nom: "Black Panther:Wakanda Forever" , genre: { idgen: 9, nomgen: "Action" } , datesortie: new Date("11/11/2022") , rating: 7.2 , email: "contact@marvel.com"},
      {id: 19 , nom: "Avatar 2:The Way of Water" , genre: { idgen: 7,nomgen: "Sci-fi"} , datesortie: new Date("12/16/2022") , rating: 7.8 , email: "20thcenturystudios.com"},  
    ]; */
  }
  listeFilm(): Observable<Film[]> {
    return this.http.get<Film[]>(this.apiURL + '/all');
  }

  ajouterFilm(fil: Film): Observable<Film> {
    return this.http.post<Film>(this.apiURL, fil, httpOptions);
  }

  supprimerFilm(id: number): Observable<any> {
    return this.http.delete(`${this.apiURL}/delfil/${id}`, httpOptions);
  }


  consulterFilm(id: number): Observable<Film> {
    return this.http.get<Film>(`${this.apiURL}/getbyid/${id}`);
  }

  updateFilm(fil: Film): Observable<Film> {
    return this.http.put<Film>(`${this.apiURL}/updatefil/${fil.idFilm}`, fil, httpOptions);
  }

  listeGenres(): Observable<GenreWrapper> {
    return this.http.get<GenreWrapper>(this.apiURLGen);
  }

  consulterGenre(id: number): Genre {
    return this.genres.find((gen: Genre) => gen.idGen == id)!;
  }

  rechercherParGenre(idGen: number): Observable<Film[]> {
    const url = `${this.apiURL}/filsgen/${idGen}`;
    return this.http.get<Film[]>(url);
  }

  rechercherParNom(nom: string): Observable<Film[]> {
    const url = `${this.apiURL}/filsByName/${nom}`;
    return this.http.get<Film[]>(url);
  }

  /*ajouterGenre(genre: Genre): Observable<Genre[]> {
    const existe = this.genres.some(g => g.idGen === genre.idGen);
    if (!existe) {
      this.genres.push(genre);
    }
    return of(this.genres);
  }*/

  ajouterGenre(gen: Genre): Observable<Genre> {
    return this.http.post<Genre>(this.apiURLGen, gen, httpOptions);
  }

  uploadImage(file: File, filename: string): Observable<Image> {
    const imageFormData = new FormData();
    imageFormData.append('image', file, filename);

    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.post<Image>(
      this.apiURL + '/image/upload',
      imageFormData,
      { headers }
    );
  }

  loadImage(id: number): Observable<Image> {
    const url = `${this.apiURL + '/image/get/info'}/${id}`;
    return this.http.get<Image>(url);
  }

  uploadImageForFilm(image: File, filmId: number): Observable<any> {
    const formData = new FormData();
    formData.append('image', image);

    const token = localStorage.getItem('token'); // adapte selon où tu stockes le token
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
      // NE PAS mettre Content-Type, le navigateur le gère automatiquement pour FormData
    });

    return this.http.post(`${this.apiURL}/image/upload/${filmId}`, formData);
  }

  /*
  uploadImageFilm(file: File, filename: string, idFilm: number): Observable<any> { 
  const imageFormData = new FormData(); 
  imageFormData.append('image', file, filename); 

  const token = localStorage.getItem('token');
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`
  });

  const url = `${this.apiURL}/image/uplaodImageFilm/${idFilm}`; 
  return this.http.post(url, imageFormData, { headers }); 
}
  */

  uploadImageFilm(file: File, filename: string, idFilm: number): Observable<any> {
    const imageFormData = new FormData();
    imageFormData.append('image', file, filename);

    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    const url = `${this.apiURL + '/image/uplaodImageFilm'}/${idFilm}`;
    return this.http.post(url, imageFormData);
  }

  /*supprimerImage(id : number) { 
    const url = `${this.apiURL}/image/delete/${id}`; 
    return this.http.delete(url, httpOptions); 
    } 
  }*/

  supprimerImage(id: number) {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    const url = `${this.apiURL}/image/delete/${id}`;
    return this.http.delete(url, { headers });
  }

  uploadImageFS(file: File, filename: string, idFilm: number): Observable<any> {
    const imageFormData = new FormData();
    imageFormData.append('image', file, filename);
    const url = `${this.apiURL + '/image/uploadFS'}/${idFilm}`;
    return this.http.post(url, imageFormData);
  }
} 
