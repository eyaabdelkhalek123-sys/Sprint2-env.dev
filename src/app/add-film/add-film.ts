import { Component , OnInit} from '@angular/core';
import {FormBuilder , FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Film } from '../model/film.model';
import { FilmService } from '../services/film.service';
import { Route, Router } from '@angular/router';
import { Genre } from '../model/genre.model';
import { Image } from '../model/image.model';

@Component({
  selector: 'app-add-film',
  imports: [ReactiveFormsModule , FormsModule],
  templateUrl: './add-film.html',
  styleUrl: './add-film.css'
})

export class AddFilm  implements OnInit
{
  //newFilm! : Film; 
  newFilm = new Film(); 

  genres! : Genre[];
  newIdgenre! :number;
  newGenre! : Genre;

  myForm!: FormGroup; 

  uploadedImage!: File; 
  imagePath: any; 

  constructor(private filmService : FilmService,
              private router : Router ,
              private formBuilder: FormBuilder) {}

  ngOnInit(): void { 
    this.filmService.listeGenres()
      .subscribe(gens => {console.log(gens);
        this.genres = gens._embedded.genres;}); 

    this.myForm = this.formBuilder.group({
      nomFilm : ['',[Validators.required]],
      genreId : [null,[Validators.required]],
      dateSortie : ['',[Validators.required]],
      rateFilm : ['',[Validators.max(10)]],
    });
  } 

  addFilm() {
  if (this.myForm.invalid) return;
  const formValues = this.myForm.value;

  this.newFilm.nomFilm = formValues.nomFilm;
  this.newFilm.dateSortie = new Date(formValues.dateSortie);
  this.newFilm.rateFilm = formValues.rateFilm;
  this.newFilm.genre = this.genres.find(gen => gen.idGen == formValues.genreId)!;

  // 1. Créer le film d'abord
  this.filmService.ajouterFilm(this.newFilm).subscribe((filmCree: Film) => {
    
    if (this.uploadedImage) {
      // 2. Uploader l'image liée au film créé
      this.filmService.uploadImageFilm(
        this.uploadedImage,
        this.uploadedImage.name,
        filmCree.idFilm
      ).subscribe(() => {
        this.router.navigate(['/films']);
      });
    } else {
      this.router.navigate(['/films']);
    }
  });
}
   onImageUpload(event: any) { 
      this.uploadedImage = event.target.files[0]; 
       
      var reader = new FileReader(); 
      reader.readAsDataURL(this.uploadedImage); 
      reader.onload = (_event) => {  this.imagePath = reader.result;    } 
   } 
}