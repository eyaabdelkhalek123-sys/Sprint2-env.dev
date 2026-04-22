import { Component, OnInit } from '@angular/core';
import { FilmService } from '../services/film.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Film } from '../model/film.model';
import { CommonModule } from '@angular/common';
import { Genre } from '../model/genre.model';
import {FormBuilder , FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-update-film',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl:'./update-film.html',
  styles: ``
})
export class UpdateFilm implements OnInit{

  currentFilm = new Film();

  genres! : Genre[];
  updateGenId! : number;

  myForm!: FormGroup; 

  constructor(private activatedRoute: ActivatedRoute, 
              private router : Router, 
              private filmService: FilmService,
            private formBuilder: FormBuilder) {}

  ngOnInit(): void {

    this.myForm = this.formBuilder.group({
    idFilm: [''],
    nomFilm: ['', Validators.required],
    genreId: ['', Validators.required],
    dateSortie: ['', Validators.required],
    rateFilm: ['', Validators.max(10)],
  });
    
    this.filmService.listeGenres().subscribe(gens => {
    this.genres = gens._embedded.genres;});

    this.filmService.consulterFilm(this.activatedRoute.snapshot.params['idFilm'])
      .subscribe(fil => {
        this.currentFilm = fil;  

    this.updateGenId = this.currentFilm.genre.idGen!; 

    const date = new Date(this.currentFilm.dateSortie);
    const newDate = date.toISOString().split('T')[0]; 

    this.myForm = this.formBuilder.group({
      nomFilm : [this.currentFilm.nomFilm, [Validators.required]],
      genreId : [this.currentFilm.genre.idGen, [Validators.required]],
      dateSortie : [newDate, [Validators.required]],
      rateFilm : [this.currentFilm.rateFilm, [Validators.max(10)]],});});

  }

  updateFilm() { 
    const formValues = this.myForm.value;
    this.currentFilm.nomFilm = formValues.nomFilm;
    this.currentFilm.dateSortie = new Date(formValues.dateSortie);
    this.currentFilm.rateFilm = formValues.rateFilm;
    this.currentFilm.genre = this.genres.find(gen => gen.idGen === +formValues.genreId)!;

    this.filmService.updateFilm(this.currentFilm).subscribe(() => { 
      this.router.navigate(['films']); 
    });
  }

} 

