import { Genre } from "./genre.model";
import { Image } from "./image.model";

export class Film 
{ //export interface Film
    idFilm! : number;
    nomFilm! : string;
    genre! : Genre ;
    dateSortie! : Date;
    rateFilm! : number;
    image! : Image ;
    images: Image[] = [];
    imageStr!:string ;
} 