import { Genre } from "./genre.model";

export class Film 
{ //export interface Film
    idFilm! : number;
    nomFilm! : string;
    genre! : Genre ;
    dateSortie! : Date;
    rateFilm! : number;
} 