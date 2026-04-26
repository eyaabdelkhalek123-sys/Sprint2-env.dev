import { Component, OnInit } from '@angular/core';
import { FilmService } from '../services/film.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Film } from '../model/film.model';
import { CommonModule } from '@angular/common';
import { Genre } from '../model/genre.model';
import { Image } from '../model/image.model';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-update-film',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './update-film.html',
  styles: ``
})
export class UpdateFilm implements OnInit {

  currentFilm = new Film();

  genres!: Genre[];
  updateGenId!: number;

  myForm!: FormGroup;

  myImage!: String;

  uploadedImage!: File;
  isImageUpdated: Boolean = false;

  constructor(private activatedRoute: ActivatedRoute,
    private router: Router,
    private filmService: FilmService,
    private formBuilder: FormBuilder) { }

  ngOnInit(): void {

    this.myForm = this.formBuilder.group({
      idFilm: [''],
      nomFilm: ['', Validators.required],
      genreId: ['', Validators.required],
      dateSortie: ['', Validators.required],
      rateFilm: ['', Validators.max(10)],
    });

    this.filmService.listeGenres().subscribe(gens => {
      this.genres = gens._embedded.genres;
    });

    this.filmService.consulterFilm(this.activatedRoute.snapshot.params['idFilm'])
      .subscribe(fil => {
        this.currentFilm = fil;
        this.currentFilm.images = this.currentFilm.images ?? [];
        this.updateGenId = fil.genre.idGen!;

        const date = new Date(fil.dateSortie);
        const newDate = date.toISOString().split('T')[0];

        this.myForm = this.formBuilder.group({
          nomFilm: [fil.nomFilm, [Validators.required]],
          genreId: [fil.genre.idGen, [Validators.required]],
          dateSortie: [newDate, [Validators.required]],
          rateFilm: [fil.rateFilm, [Validators.max(10)]],
        });


        if (this.currentFilm.images && this.currentFilm.images.length > 0) {
          const firstImg = this.currentFilm.images[0];
          this.myImage = 'data:' + firstImg.type + ';base64,' + firstImg.image;
        }
      });
  }

  /*updateFilm() {
    const formValues = this.myForm.value;
    this.currentFilm.nomFilm = formValues.nomFilm;
    this.currentFilm.dateSortie = new Date(formValues.dateSortie);
    this.currentFilm.rateFilm = formValues.rateFilm;
    this.currentFilm.genre = this.genres.find(gen => gen.idGen === +formValues.genreId)!;

    if (this.isImageUpdated) {
      this.filmService
        .uploadImage(this.uploadedImage, this.uploadedImage.name)
        .subscribe((img: Image) => {
          this.currentFilm.image = img;
          this.filmService
            .updateFilm(this.currentFilm)
            .subscribe(() => {
              this.router.navigate(['films']);
            });
        });
    } else {
      this.filmService
        .updateFilm(this.currentFilm)
        .subscribe(() => {
          this.router.navigate(['films']);
        });
    }
  }*/

    updateFilm() {
  const formValues = this.myForm.value;
  this.currentFilm.nomFilm = formValues.nomFilm;
  this.currentFilm.dateSortie = new Date(formValues.dateSortie);
  this.currentFilm.rateFilm = formValues.rateFilm;
  this.currentFilm.genre = this.genres.find(gen => gen.idGen === +formValues.genreId)!;

  // Ne pas envoyer les images dans le PUT — garder seulement les infos du film
  const filmToUpdate = {
    idFilm: this.currentFilm.idFilm,
    nomFilm: this.currentFilm.nomFilm,
    dateSortie: this.currentFilm.dateSortie,
    rateFilm: this.currentFilm.rateFilm,
    genre: this.currentFilm.genre,
    images: this.currentFilm.images  // garder la liste existante intacte
  };

  this.filmService.updateFilm(filmToUpdate as Film).subscribe(() => {
    this.router.navigate(['films']);
  });
}

  onImageUpload(event: any) {
    if (event.target.files && event.target.files.length) {
      this.uploadedImage = event.target.files[0];
      this.isImageUpdated = true;
      const reader = new FileReader();
      reader.readAsDataURL(this.uploadedImage);
      reader.onload = () => { this.myImage = reader.result as string; };
    }
  }

  onAddImageFilm() {

    if (!this.uploadedImage) {
      alert("Veuillez d'abord sélectionner une image !");
      return;
    }

    this.filmService
      .uploadImageFilm(this.uploadedImage,
        this.uploadedImage.name, this.currentFilm.idFilm)
      .subscribe((img: Image) => {
        this.currentFilm.images.push(img);
      });
  }


 /* supprimerImage(img: Image) {
    let conf = confirm("Etes-vous sûr ?");
    if (conf)
      this.filmService.supprimerImage(img.idImage).subscribe(() => {

        const index = this.currentFilm.images.indexOf(img, 0);
        if (index > -1) {
          this.currentFilm.images.splice(index, 1);
        }
      });
  }*/

      supprimerImage(img: Image) {
  let conf = confirm("Etes-vous sûr ?");
  if (!conf) return;

  this.filmService.supprimerImage(img.idImage).subscribe({
    next: () => {
      // Supprimer de la liste locale SEULEMENT si le backend a réussi
      const index = this.currentFilm.images.indexOf(img);
      if (index > -1) {
        this.currentFilm.images.splice(index, 1);
      }
    },
    error: (err) => {
      console.error('Erreur suppression image:', err);
      alert('Erreur lors de la suppression: ' + err.status);
    }
  });
}

}

