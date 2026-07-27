import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class MovieService {


  private apiKey = 'f37e3eed0167ee50329d26bfe4010936';

  private apiUrl = 'https://api.themoviedb.org/3';


  constructor(private http: HttpClient) { }



  // Obtener películas mejor valoradas

  getTopMovies(): Observable<any> {

    return this.http.get(
      `${this.apiUrl}/movie/top_rated?api_key=${this.apiKey}&language=es-MX`
    );

  }



  // Obtener detalle de película

  getMovieDetail(id:number): Observable<any>{

    return this.http.get(
      `${this.apiUrl}/movie/${id}?api_key=${this.apiKey}&language=es-MX`
    );

  }


}